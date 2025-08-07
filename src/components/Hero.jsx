import { ArrowBigDownDash, Play } from 'lucide-react';
import gsap from 'gsap';
import { useEffect } from 'react';


const Hero = () => {

  useEffect(() => {
    gsap.fromTo('.title', { y: 200, opacity: 0, duration: 1 }, { y: 0, opacity: 1, duration: 1 })
    gsap.fromTo('.btn', { x: -200, opacity: 0, duration: 1 }, { x: 0, opacity: 1, duration: 1 })
  }, [])
  return (
    <div>

      <div className='container min-h-screen mx-auto py-4 px-6 flex flex-col lg:flex-row justify-between items-center text-white relative'>
        {/* Left Section */}
        <div className='flex flex-col gap-4 w-full  justify-center items-start'>
          <h1 className='text-4xl sm:text-7xl lg:text-9xl font-display tracking-title uppercase title'>
            Solo Leveling
          </h1>
          <p className='text-sm text-slate-200  font-medium w-full lg:w-1/2 title'>
            Solo Leveling is a popular South Korean web novel written by Chugong. It follows Jinwoo Sung, a weak hunter in a world where gates to dungeons open, unleashing monsters. After a near-death experience, he gains a mysterious ability to level up like a game character, becoming the strongest hunter. The story blends action, fantasy, and adventure, making it a fan-favorite in web novels, manhwa, and anime adaptations.
          </p>

          <br /><br />
          <h1 className='text-6xl font-display self-end tracking-title uppercase opacity-75 title'>
            Anime - Manhwa
          </h1>
          <br />
          <br />
          <div className='flex justify-center items-center flex-col  animate-bounce'>
            <h1>Scroll down</h1>
            <ArrowBigDownDash />
          </div>
        </div>


      </div>
    </div>
  );
};

export default Hero;
