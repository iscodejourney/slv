import React, { useEffect, useRef, useState } from "react";
import NavBar from "./NavBar";
import Hero from "./Hero";
import video1 from "../assets/videos/video1.mp4";
import video2 from "../assets/videos/video2.mp4";
import video3 from "../assets/videos/video3.mp4";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
    const boxRef = useRef(null);
    const videoRef = useRef(null);
    const videos = [video1, video2, video3];
    const [currentVideo, setCurrentVideo] = useState(0);

    // تأثير على شكل الصفحة باستخدام GSAP
    useEffect(() => {
        gsap.fromTo(
            boxRef.current,
            { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" ,borderRadius:"0px"},
            {
                clipPath: "polygon(40% 0, 60% 0, 100% 90%, 0 100%)",
                borderRadius:"30%",
                ease: "none",
                scrollTrigger: {
                    trigger: boxRef.current,
                    start: "center center",
                    end: "bottom bottom",
                    scrub: 0.5,
                    toggleActions: "play reverse play reverse",
                }
            }
        );
    }, []);


    const moveVideo = () => {
        setCurrentVideo((prev) => (prev + 1) % videos.length);
       
    };

    return (
        <div>
            <div ref={boxRef} className="relative overflow-hidden">
                {/* خلفية الفيديو */}
                <div className="flex justify-center items-center h-screen w-full absolute"  ref={videoRef}>
                    <video
                       
                        autoPlay
                        loop
                        muted
                        key={currentVideo}  // يجبر React على إعادة تحميل الفيديو
                        className="w-full h-full object-cover absolute -z-30 transition-opacity duration-500"
                    >
                        <source src={videos[currentVideo]} type="video/mp4" />
                    </video>
                </div>
                <div className="w-full h-screen bg-sl-dark-50 absolute top-0 left-0 -z-40">

                </div>

                <div className="w-full h-screen object-cover bg-gradient-to-b from-sl-dark-50/100 to-transparent/20 absolute left-0 -z-20"></div>

                <div>
                    <NavBar />
                    <div onClick={moveVideo}>
                        <Hero />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
