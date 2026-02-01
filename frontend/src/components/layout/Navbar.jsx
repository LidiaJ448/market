import React, { useState } from 'react'
import {Link} from 'react-scroll'
import {AiOutlineMenu} from 'react-icons/ai'

const Navbar = () => {
const [menu, setMenu]= useState(false);

const handleNav = () => {
    setMenu(!menu);
}

  return (
    <div>
        <div className='flex flex-row justify-between p-5 md:px-32 bg-white shadow-[0_4px_12px_rgba(0,0,0,0.2)]'>
            <div >
                <Link to="/" className="font-semibold text-2xl p-1 cursor-pointer">marketU</Link>
            </div>
            <nav className='hidden md:flex gap-5 font-medium p-1 cursor-pointer'>
            <Link to="home" spy={true} smooth={true} duration={500} className="hover:text-purple-700">Home</Link>
            <Link to="Sobre" spy={true} smooth={true} duration={500} className="hover:text-purple-700">Sobre</Link>
            <Link to="Produtos" spy={true} smooth={true} duration={500}className="hover:text-purple-700">Produtos</Link>
            <Link to="Contacto" spy={true} smooth={true} duration={500}className="hover:text-purple-700">Contacte-nos</Link>
            </nav>

            <div className="flex md:hidden" onClick={handleNav} >
            <div className="p-2">
                 <AiOutlineMenu size={22} className="md:hidden cursor-pointer"/>
            </div>
               
            </div>
        </div>

        <div className={`${
            menu ? "translate-x-0 " : "translate-x-full" } md:hidden flex flex-col absolute bg-white left-0 top-20 font medium text-2xl text-center pt-8 pb-4 gap-8 w-full h-fit transition-transform duration-300
        `} >
             <Link to="home" spy={true} smooth={true} duration={500} className="hover:text-purple-700">
             Home</Link>
            <Link to="Sobre" spy={true} smooth={true} duration={500} className="hover:text-purple-700">
            Sobre</Link>
            <Link to="Produtos" spy={true} smooth={true} duration={500}className="hover:text-purple-700">Produtos</Link>
            <Link to="Contacto" spy={true} smooth={true} duration={500}className="hover:text-purple-700">Contacte-nos</Link>
        </div>
    </div>
  )
}

export default Navbar