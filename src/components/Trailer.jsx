import React, { useEffect, useRef, useState } from 'react';
import video from "../assets/videos/videoTrailer.mp4";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Trailer = () => {
  const boxCon = useRef(null);
  const space = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: boxCon.current,
        start: 'center center',
        end: '+=400 center',
        scrub: 1,
      }
    });

    tl.fromTo(
      boxCon.current,
      { width: "50%", height: "50vh", opacity: 0.5 },
      { width: "100%", height: "110vh", borderRadius:"0px", opacity: 1, duration: 8, ease: "power1.inOut" }
    ).to(
      space.current,
      { height: "400px", duration: 6, ease: "power4.out" },
      "<" 
    )

    return () => tl.kill();
  }, []);

  return (
    <div>
      <div className='container mx-auto py-4 px-6 flex flex-col justify-between items-center relative'>
        <div className='text-center'>
          <br /><br />
          <h2 className='text-2xl font-title tracking-title title'>
            WELCOME TO AZELMAD DEV
          </h2>
          <br />
          <br />
          <h1 className='text-6xl lg:text-9xl font-display uppercase title'>
            WATCH ANIME-MANHWA SOLO LEVELING TRAILER
          </h1>
        </div>
      </div>
      <div className='space h-10' ref={space}></div>
      <div className='flex justify-center items-center ' >
        <div className='w-9/12 rounded-lg h-full overflow-hidden' ref={boxCon}>
        <video
            autoPlay
            loop
            muted
            className="w-full h-full object-cover "
          >
            <source src={video} type="video/mp4" />
          </video>
        </div> 
      </div>
    </div>
  );
};

export default Trailer;
