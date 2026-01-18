import React, { useEffect, useState } from 'react'
import logo from '../../assets/logo.jpg'
import './Navbar.css'
import { Link } from 'react-scroll'
const Navbar = ({navRef,mobileMennu,setMobileMenu}) => {
    const [sticky, setSticky] = useState(false);

    useEffect (()=>{
       
        window.addEventListener('scroll', () => {
             window.scrollY > 50? setSticky(true) : setSticky(false);
        })
    },[])
   
  return (

    <nav className={`container ${ sticky? 'dark-nav' : ''}`}ref={navRef} >
<img src={logo} alt="" />
<ul className={mobileMennu? '' : 'hide-mobile-menu'} >
    <li> <Link to='hero' smooth= {true} offset={0} duration={500}>Home</Link></li>
    <li> <Link to='program' smooth= {true} offset={-260} duration={500}>Program</Link></li>
        <li> <Link to='about' smooth= {true} offset={-150} duration={500}>About Us</Link> </li>

    <li> <Link to='campus' smooth= {true} offset={-260} duration={500}>Campus</Link></li>
    <li> <Link to='testimonials' smooth= {true} offset={-260} duration={500}>Testimonials</Link></li>
    <li><button className='btn'> <Link to='contact' smooth= {true} offset={-260} duration={500}>Contact Us</Link></button></li>
</ul>
<div className="material-symbols-outlined menu-icon" onClick={(prev)=>setMobileMenu(prev => !prev)}>menu</div>
    </nav>
  )
}

export default Navbar