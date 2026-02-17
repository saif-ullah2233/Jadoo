import React, { useState, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import Logo from '../images/Logo.png';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Destinations', href: '#' },
    { name: 'Hotels', href: '#' },
    { name: 'Flights', href: '#' },
    { name: 'Bookings', href: '#' },
    { name: 'Login', href: '#' },
  ];

  return (
    <header
      className={`fixed w-full top-0 left-0 z-[999] transition-all duration-300 overflow-x-hidden ${
        scrolled || isOpen ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      {/* 1. Removed overflow-x-hidden from here and moved to header.
          2. Kept bg-red-500 as requested.
          3. Standardized px-4 for mobile to prevent 'outward' movement.
      */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-12 ">
        <div className="flex justify-between items-center">
          
          {/* Logo */}
          <a href="#" className="flex-shrink-0">
            <img
              src={Logo}
              alt="Jadoo Logo"
              className="w-[100px] md:w-[125px] h-auto object-contain" 
            />
          </a>

          {/* Right Side Container */}
          <div className="flex items-center">
            
            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center">
              <ul className="flex items-center">
                {navLinks.map((link) => (
                  <li key={link.name} className="relative group">
                    <a
                      href={link.href}
                      className="block capitalize text-[#212832] text-[18px] px-5 py-2 transition-all duration-500"
                    >
                      {link.name}
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-[#212832] transition-all duration-500 group-hover:w-[70%]" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Action Buttons */}
            <div className="flex items-center">
              <button
                type="button"
                className="hidden md:block text-[18px] text-[#212832] border-1 py-1 px-5 border-[#212832] rounded-[6px] transition-all duration-500 hover:bg-[#212832] hover:text-white ml-2 lg:ml-4"
              >
                Sign up
              </button>

              {/* Reduced ml-3 to ml-2 for tight mobile screens to prevent overflow */}
              <button className="flex items-center gap-1 text-[#212832] ml-2 md:ml-6 group">
                <span className="text-[17px] md:text-[18px]">EN</span>
                <ChevronDown size={16} className="transition-transform group-hover:rotate-180" />
              </button>

              {/* Mobile Menu Toggle */}
              <button
                className="lg:hidden text-[#212832] ml-2 md:ml-4"
                onClick={() => setIsOpen(!isOpen)}
              >
                {isOpen ? <X size={30} /> : <Menu size={30} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-white shadow-xl transition-all duration-500 ease-in-out overflow-hidden ${
          isOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <ul className="flex flex-col items-center py-8 space-y-6">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a 
                href={link.href} 
                className="text-[#212832] text-xl hover:text-[#DF6951] transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            </li>
          ))}
          <li className="pt-4">
            <button className="px-10 py-3 text-[#212832] text-lg font-semibold border-2 border-[#212832] rounded-lg">
               Sign up
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
};
