import React from 'react'
import gsap from 'gsap'
import { navLinks } from '../../constants'
import logo from '../../public/public/images/logo.png'
import { useGSAP } from '@gsap/react'
const Navbar = () => {
useGSAP(()=>{
    const navTween = gsap.timeline({
        scrollTrigger:{
            trigger:'nav',
            start:'bottom top'
        }
    })
    navTween.fromTo('nav', { backgroundColor: 'transparent' } ,
        {
            backgroundColor: "#000000050",
            backgroundFilter: 'blur(10px)',
            duration: 1,
          ease: 'power1.inOut'
        }
    )
})
  return (
    <nav>
        <div>
            <a href="#home" className="flex items-center gap-2">
                <img src={logo} alt="logo" />
                <p>Velvet Pour</p>
            </a>
            <ul>
                {navLinks.map((link)=>(
                    <li key={link.id}>
                        <a href={`#${link.id}`}>{link.title}</a>
                    </li>
                ))}
            </ul>
        </div>
    </nav>
  )
}

export default Navbar

