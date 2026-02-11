import React from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';

const footerLinks = {
  Company: ['About', 'Careers', 'Mobile'],
  Contact: ['Help/FAQ', 'Press', 'Affiliates'],
  More: ['Airlinefees', 'Airline', 'Low fare tips'],
};

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-12 lg:py-16 px-6 sm:px-10">
      <div className="max-w-[1170px] mx-auto">
        {/* Main Grid: 5 columns on laptop/desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-12">
          
          {/* Brand Section */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <h2 className="text-[#181E4B] text-3xl font-bold mb-5">Jadoo.</h2>
            <p className="text-[#5E6282] text-sm leading-relaxed max-w-[220px]">
              Book your trip in minute, get full Control for much longer.
            </p>
          </div>

          {/* Link Columns */}
          <div className="col-span-1 md:col-span-2 lg:col-span-3 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title} className="text-center sm:text-left">
                <h3 className="text-[#080809] font-bold text-lg mb-6">{title}</h3>
                <ul className="space-y-4">
                  {links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-[#5E6282] text-sm hover:text-[#181E4B] transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Right Section: Socials and Apps */}
          <div className="flex flex-col items-center">
            {/* Social Icons - Centered */}
            <div className="flex items-center gap-5 mb-7">
              <a href="#" className="w-10 h-10 rounded-full bg-[#1877F2] flex items-center justify-center text-white shadow-md hover:scale-110 transition-transform">
                <Facebook size={18} strokeWidth={2} />
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#F89E19] via-[#DA2E7D] to-[#5B51D8] flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform">
                <Instagram size={24} strokeWidth={2} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-black flex items-center justify-center text-white shadow-md hover:scale-110 transition-transform">
                <Twitter size={18} strokeWidth={2} />
              </a>
            </div>
            
            {/* Centered Heading */}
            <h4 className="text-[#5E6282] font-medium text-lg mb-4 text-center">Discover our app</h4>
            
            {/* Store Buttons - Forced horizontal row for laptop (lg:flex-row) */}
            <div className="flex flex-row items-center gap-3">
              <a href="#" className="transition-transform hover:scale-105">
                <div className="rounded-full bg-[#080809] h-[35px] flex items-center px-4">
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" 
                    alt="Get it on Google Play" 
                    className="h-[20px] w-auto"
                  />
                </div>
              </a>
              <a href="#" className="transition-transform hover:scale-105">
                <div className="rounded-full bg-[#080809] h-[35px] flex items-center px-4">
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" 
                    alt="Download on the App Store" 
                    className="h-[20px] w-auto"
                  />
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom Line */}
        <div className="pt-8 text-center border-t border-gray-100">
          <p className="text-[#5E6282] text-sm font-medium">All rights reserved@jadoo.co</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;