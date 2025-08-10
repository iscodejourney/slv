import { useEffect, useState } from 'react'
import Footer from './components/Footer.jsx'
import Home from './components/Home.jsx'
import Hunters from './components/Hunters.jsx'
import Load from './components/Load.jsx'
import Reviews from './components/Reviews.jsx'
import Trailer from './components/Trailer.jsx'

const App = () => {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const handleLoad = () => {
      setIsLoading(false)
    }

    const videos = document.querySelectorAll('video')
    let loadedCount = 0

    videos.forEach(video => {
      video.onloadeddata = () => {
        loadedCount++
        if (loadedCount === videos.length) {
          handleLoad()
        }
      }
    })

    // Fallback if video loading fails
    const timeout = setTimeout(() => {
      setIsLoading(false)
    }, 5000) // Max wait time

    return () => clearTimeout(timeout)
  }, [])

  return (
    <div className='min-h-[3000px] font-display overflow-x-hidden'>
      {isLoading ? (
        <Load /> // Your loading spinner or animation component
      ) : (
        <>
          <Home />
          <Trailer />
          <Hunters />
          <Reviews />
          <Footer />
        </>
      )} 
    </div>
  )
}

export default App
