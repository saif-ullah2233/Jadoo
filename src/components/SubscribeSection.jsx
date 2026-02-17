import React from 'react';
import { Mail, Send } from 'lucide-react';
import mask1 from "../images/mask1.png";
import mask2 from "../images/mask2.png";

const Subscription = () => {
  return (
    // CHANGE 1: Changed w-[98%] to w-full and added px-4 to ensure it doesn't touch screen edges
    <div className="w-full min-h-[300px] bg-white flex items-center justify-center p-2 md:p-4 font-sans">
        
      {/* Main Banner Container */}
      {/* CHANGE 2: Updated max-w-[1400px] to max-w-[1600px] (or max-w-full) for more width */}
      {/* MOBILE FIX: Changed p-60 to responsive padding py-12 px-6 md:py-20 */}
      <div className="relative w-full max-w-[1550px] bg-[#F8F7FF] rounded-[20px] rounded-tl-[80px] md:rounded-tl-[100px] py-12 px-6 md:py-20 flex flex-col items-center justify-center overflow-hidden lg:overflow-visible">
        
        {/* Background Masks Container */}
        <div className="absolute inset-0 overflow-hidden rounded-[20px] rounded-tl-[80px] md:rounded-tl-[100px] pointer-events-none">
          <div className="absolute left-0 bottom-0 w-1/3 max-w-[300px] opacity-80 z-0">
            <img src={mask1} alt="" className="w-full h-auto object-contain object-bottom-left" />
          </div>

          <div className="absolute right-0 top-0 w-1/4 max-w-[250px] z-0 brightness-105 contrast-115 opacity-90">
            <img src={mask2} alt="" className="w-full h-auto object-contain object-top-right" />
          </div>
        </div>

        {/* Top-Right Overlapping Icon */}
        {/* MOBILE FIX: Adjusted positioning for very small screens */}
        <div className="absolute -top-3 -right-3 md:-top-5 md:-right-5 w-10 h-10 md:w-14 md:h-14 bg-blue-500 rounded-full flex items-center justify-center shadow-2xl z-50 border-4 border-white">
          <Send className="text-white w-4 h-4 md:w-6 md:h-6 rotate-[-10deg] translate-x-[-1px] translate-y-[1px]" />
        </div>

        {/* Content Section */}
        {/* CHANGE 3: Increased max-w-[1100px] to max-w-[1300px] to allow text and form to spread */}
        <div className="relative z-10 w-full max-w-[1000px] flex flex-col items-center">
          {/* MOBILE FIX: Changed px-30 to px-0 and added max-w-2xl to handle heading width */}
          <h2 className="text-[#5E6282] text-lg sm:text-xl md:text-[23px] leading-snug md:leading-[42px] mb-8 md:mb-10 text-center max-w-2xl mx-auto">
            Subscribe to get information, latest news and other <br className="hidden md:block" /> interesting offers about Cobham
          </h2>

          {/* Form Group */}
          {/* CHANGE 4: Increased max-w-[750px] to max-w-[850px] for a wider input field */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 w-full max-w-[850px] mx-auto">
            <div className="relative w-full flex-grow">
              <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-[#39425D] opacity-80" />
              </div>
              <input
                type="email"
                placeholder="Your email"
                className="w-full h-14 md:h-16 pl-14 pr-6 rounded-xl bg-white text-[#39425D] placeholder:text-[#39425D]/50 focus:outline-none shadow-sm border border-transparent focus:border-[#747DEF]/40 transition-all"
              />
            </div>
            
            <button className="w-full md:w-auto px-10 h-14 md:h-16 bg-[#FF9471] hover:bg-[#ff845d] text-white text-lg rounded-xl transition-all duration-300 shadow-md">
              Subscribe
            </button>
          </div>
        </div>

        {/* Bottom Right Dot Grid */}
        <div className="absolute bottom-4 right-4 md:right-10 grid grid-cols-4 gap-2 opacity-70 pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 bg-[#747DEF] rounded-full" />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Subscription;