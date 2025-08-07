import React, { useEffect } from 'react'
import gsap from 'gsap'
const NavBar = () => {
  const Link = ()=> {
    const links = ['Hero', 'Trailer', 'Hunters', 'Ratings']
    return (
      <nav>
          <ul className='flex items-center'>
            {links.map((link, index) => (<li key={index}><a href="" className=' btn block w-24 text-center py-2 px-3 hover:bg-sl-dark-100 border border-transparent hover:border-sl-violet-50 rounded-full'>{link}</a></li>))}
          </ul>
        </nav>
    )
  }
 
    useEffect(() => {
      gsap.fromTo('.title', {y: 200, opacity: 0, duration: 1},{y: 0, opacity: 1, duration: 1})
      gsap.fromTo('.btn', {x: -200, opacity: 0, duration: 1},{x: 0, opacity: 1, duration: 1})
    },[])
  return (
    <div id='NavBar'>
      <div className='container mx-auto py-4 px-6 flex justify-between items-center text-white z-50'>
        <div>
          <h1 className='text-2xl font-title tracking-title title'>Azelmad Dev</h1>
        </div>
        <h2 className='hidden md:block text-md font-title tracking-title title'>WELCOME TO THIS WEBSITE</h2>
      </div>
    </div>
  )
}

export default NavBar
