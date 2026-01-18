import React, { useEffect, useRef, useState } from 'react'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import Programs from './Components/Programs/Programs'
import Title from './Components/Title/Title'
import About from './Components/About/About'
import Campus from './Components/Campus/Campus'
import Testimonials from './Components/Testimonials/Testimonials'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'
import VideoPlayer from './Components/VideoPlayer/VideoPlayer'
const App = () => {
  const [playState, setPlayState] = useState(false)
  const [mobileMennu, setMobileMenu] = useState(false)
      const navRef = useRef(null);
      useEffect(()=>{
        const handleClick = (e) => {
          if(mobileMennu && navRef.current && !navRef.current.contains(e.target)){setMobileMenu(false)}
        }
        document.addEventListener('click', handleClick)
        return () => {
          document.removeEventListener('click', handleClick)
        }
      },[mobileMennu])
  return (
    
    <div>
      <Navbar navRef={navRef} mobileMennu={mobileMennu} setMobileMenu={setMobileMenu} />
      <Hero/>
      <div className="container">
        <Title subTitle = 'Our PROGRAM' title= 'What We Offer'/>
      <Programs/>
    
      <About setPlayState={setPlayState}/>
       <Title subTitle = 'Gallery' title= 'Campus Photos'/> 
       <Campus/>
               <Title subTitle = 'testimonials' title= 'What Student Says'/>
<Testimonials/>
               <Title subTitle = 'Contact Us' title= 'Get In Touch'/>
<Contact/>
<Footer/>
      </div>
      <VideoPlayer playState={playState} setPlayState={setPlayState}/>

    </div>
  )
}

export default App