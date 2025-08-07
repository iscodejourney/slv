import React, { useState, useEffect, useRef } from "react";
import { Zap, ChevronLeft, ChevronRight } from "lucide-react";
import SJWImage from "../assets/caracters/img1.png";
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const Hunters = () => {

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [direction, setDirection] = useState("next");

  const huntersData = [
    {
      name: "Sung Jin-Woo",
      description:
        "The protagonist of Solo Leveling. Originally the weakest E-rank hunter, he gains the ability to level up infinitely after acquiring the System. He eventually becomes the strongest hunter and the Shadow Monarch.",
      powerLevel: "Beyond S-Rank (Monarch Level)",
      skills: ["Shadow Extraction", "Ruler's Authority", "Stealth", "Dagger Mastery"],
      color: "bg-indigo-500",
      textColor: "text-indigo-600",
      bgColor: "bg-indigo-50",
      accentColor: "border-indigo-200",
      image: SJWImage
    },
    {
      name: "Go Gun-Hee",
      description:
        "The Chairman of the Korean Hunters Association and one of the strongest S-Rank hunters. He is later revealed to be the human vessel of the previous War Monarch.",
      powerLevel: "S-Rank+",
      skills: ["Super Strength", "War Monarch's Blessing", "Tactical Leadership", "Energy Manipulation"],
      color: "bg-blue-500",
      textColor: "text-blue-600",
      bgColor: "bg-blue-50",
      accentColor: "border-blue-200",
      image: SJWImage
    },
    {
      name: "Thomas Andre",
      description:
        "An American S-Rank hunter and one of the world's five National Level Hunters. Known for his immense strength and the skill 'Indomitable Body.'",
      powerLevel: "National Level Hunter",
      skills: ["Indomitable Body", "Titan's Throw", "Berserk Mode", "Regeneration"],
      color: "bg-purple-500",
      textColor: "text-purple-600",
      bgColor: "bg-purple-50",
      accentColor: "border-purple-200",
      image: SJWImage
    },
  ];

  const handlePrev = () => {
    if (isTransitioning) return;
    setDirection("prev");
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex > 0 ? prevIndex - 1 : huntersData.length - 1
      );
    }, 300);
  };

  const handleNext = () => {
    if (isTransitioning) return;
    setDirection("next");
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex < huntersData.length - 1 ? prevIndex + 1 : 0
      );
    }, 300);
  };

  const handleDotClick = (index) => {
    if (isTransitioning) return;
    setDirection(index > currentIndex ? "next" : "prev");
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex(index);
    }, 300);
  };

  useEffect(() => {
    if (isTransitioning) {
      const timer = setTimeout(() => {
        setIsTransitioning(false);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [isTransitioning]);

  const hunter = huntersData[currentIndex];

  const contentClasses = `transition-all duration-500 ease-in-out ${
    isTransitioning 
      ? direction === "next" 
        ? "translate-x-full opacity-0" 
        : "-translate-x-full opacity-0"
      : "translate-x-0 opacity-100"
  }`;

  const door = useRef(null);
  
  useEffect(() => {
    const tl = gsap.timeline({
        scrollTrigger: {
          trigger: door.current,
          start: '-=600 center',
          end: 'bottom center',
          scrub: 1,
        }
      });
  
      tl.fromTo(
        door.current,
        { y:100 , opacity: 0 },
        { y:0,opacity:1,  duration: 0.01, ease: "power1.inOut" }
      )
  
      return () => tl.kill();
  }, []);

  return (
    <div className={`h-screen w-full relative bg-gradient-to-br from-gray-50 to-gray-100 ${hunter.bgColor} transition-colors duration-500`} ref={door}> 
      <button 
        onClick={handlePrev} 
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white shadow-lg border-2 border-gray-200 p-3 rounded-full hover:shadow-xl hover:border-gray-300 transition-all"
        aria-label="Previous hunter"
        disabled={isTransitioning}
      >
        <ChevronLeft className="text-gray-700 w-5 h-5" />
      </button>
      
      <button 
        onClick={handleNext} 
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white shadow-lg border-2 border-gray-200 p-3 rounded-full hover:shadow-xl hover:border-gray-300 transition-all"
        aria-label="Next hunter"
        disabled={isTransitioning}
      >
        <ChevronRight className="text-gray-700 w-5 h-5" />
      </button>

      <section className="flex justify-between items-center h-screen w-full relative text-gray-800">
        <div className="absolute left-0 top-0 h-screen flex">
          <div className={`h-screen w-4 ${hunter.color} mr-1 transition-colors duration-500 shadow-lg`}></div>
          <div className="h-screen w-2 bg-gray-300"></div>
        </div>

        <div className="h-screen flex flex-col justify-between items-start gap-4 px-10 w-full lg:w-1/3 py-10 ml-8 z-10">
          <div className={contentClasses}>
            <h1 className="text-xl sm:text-3xl lg:text-5xl font-bold tracking-wide uppercase text-gray-800">
              SOLO<br /> LEVELING
            </h1>
            <div className={`w-16 h-1 ${hunter.color} mt-4 transition-colors duration-500 shadow-sm`}></div>
          </div>
          <div className={contentClasses}>
            <p className="text-sm font-medium w-full lg:w-5/6 text-gray-600 leading-relaxed bg-white backdrop-blur-sm p-4 rounded-lg shadow-sm border border-gray-200">
              {hunter.description}
            </p>
          </div>
        </div>

        <div className="w-full lg:w-1/3 h-screen hidden md:flex items-center justify-center relative">
          <h1 className={`text-xl sm:text-3xl lg:text-8xl font-bold tracking-wide uppercase text-nowrap ${hunter.textColor} ${contentClasses} transition-colors duration-500 drop-shadow-sm`}>
            {hunter.name}
          </h1>
          <div className="absolute bottom-0 -z-10 w-full h-full flex items-end justify-center">
            <img 
              src={hunter.image} 
              alt={hunter.name} 
              className="h-5/6 object-contain drop-shadow-2xl" 
            />
          </div>
        </div>

        <div className="h-screen flex flex-col justify-between items-start gap-4 px-10 w-full lg:w-1/3 py-10 z-10">
          <div className={contentClasses}>
            <span className="text-sm uppercase tracking-wider text-gray-500 font-semibold">Power Level</span>
            <h1 className="text-xl sm:text-3xl lg:text-4xl font-bold tracking-wide uppercase text-gray-800 mt-2">
              {hunter.powerLevel}
            </h1>
            <div className={`w-16 h-1 ${hunter.color} mt-4 transition-colors duration-500 shadow-sm`}></div>
          </div>
          <div className={contentClasses}>
            <span className="text-sm uppercase tracking-wider text-gray-500 font-semibold">Special Skills</span>
            <div className="mt-4 bg-white backdrop-blur-sm p-4 rounded-lg shadow-sm border border-gray-200">
              <ul>
                {hunter.skills.map((skill, i) => (
                  <li key={i} className="text-sm font-medium flex items-center gap-3 mt-3 skill-item">
                    <div className={`p-1 rounded-full ${hunter.color}`}>
                      <Zap className="text-white w-3 h-3" />
                    </div>
                    <span className="text-gray-700">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

      </section>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20 bg-white backdrop-blur-sm px-4 py-2 rounded-full border border-gray-200 shadow-lg">
        {huntersData.map((_, index) => (
          <button 
            key={index}
            onClick={() => handleDotClick(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              currentIndex === index 
                ? `${hunter.color} shadow-lg` 
                : 'bg-gray-300 hover:bg-gray-400'
            }`}
            aria-label={`Go to hunter ${index + 1}`}
            disabled={isTransitioning}
          />
        ))}
      </div>
    </div>
  );
};

export default Hunters;