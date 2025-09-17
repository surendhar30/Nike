import { useState } from "react";
import { hamburger } from "../assets/icons";
import { headerLogo } from "../assets/images";
import { navLinks } from "../constants";

// Assuming you have a close icon in your assets folder
// import { close } from "../assets/icons"; 

const Nav = () => {
  // 1. State to manage the mobile menu visibility
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className='padding-x py-8 absolute z-20 w-full'>
      <nav className='flex justify-between items-center max-container'>
        <a href='/'>
          <img
            src={headerLogo}
            alt='logo'
            width={129}
            height={29}
            className='m-0 w-[129px] h-[29px]'
          />
        </a>
        <ul className='flex-1 flex justify-center items-center gap-16 max-lg:hidden'>
          {navLinks.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className='font-montserrat leading-normal text-lg text-slate-gray hover:text-gray-900'
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className='flex gap-2 text-lg leading-normal font-medium font-montserrat max-lg:hidden wide:mr-24'>
          <a href='/' className="hover:text-slate-gray">Sign in</a>
          <span>/</span>
          <a href='/' className="hover:text-slate-gray">Explore now</a>
        </div>

        {/* 2. Hamburger Icon with onClick handler */}
        <div
          className='hidden max-lg:block cursor-pointer'
          onClick={() => setMobileMenuOpen(true)}
        >
          <img src={hamburger} alt='hamburger icon' width={25} height={25} />
        </div>
      </nav>

      {/* 3. Mobile Menu (conditionally rendered) */}
      {mobileMenuOpen && (
        <div className='fixed inset-0 bg-black bg-opacity-50 z-50'>
          <div className='fixed top-0 right-0 w-3/4 h-full bg-white shadow-xl p-8 transform transition-transform ease-in-out duration-300'>
            {/* Close Button */}
            <div className='flex justify-end'>
              <button onClick={() => setMobileMenuOpen(false)}>
                {/* Replace with your actual close icon if you have one */}
                <p className="text-2xl font-bold">X</p> 
              </button>
            </div>
            
            {/* Mobile Nav Links */}
            <ul className='flex flex-col items-start gap-8 mt-10'>
              {navLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className='font-montserrat leading-normal text-2xl text-slate-gray'
                    onClick={() => setMobileMenuOpen(false)} // Close menu on link click
                  >
                    {item.label}
                  </a>
                </li>
              ))}
               <li className='mt-4'>
                 <a href='/' className='font-montserrat text-2xl text-slate-gray'>Sign in</a>
               </li>
                <li>
                 <a href='/' className='font-montserrat text-2xl text-slate-gray'>Explore now</a>
               </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
};

export default Nav;