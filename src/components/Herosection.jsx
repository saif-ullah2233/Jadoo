import React, { useEffect, useRef, useState } from 'react';
import womenimage from "../images/travelimage.png";
import aircraftimage from "../images/aircraft.png";
import Navbare from './Navbare';
import herobg from "../images/herobg.png";

export const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Set visibility to true when section enters, false when it leaves
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 } // Triggers when 10% of the section is visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative w-full min-h-screen flex flex-col overflow-hidden bg-transparent bg-no-repeat"
      style={{ 
        backgroundImage: `url(${herobg})`,
        backgroundPosition: 'top right',
        backgroundSize: 'contain',
      }}
    >
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInRight {
          from { opacity: 0; transform: translateX(40px); }
          to { opacity: 1; transform: translateX(0); }
        }
        /* Only apply animation when isVisible is true */
        .animate-on-visible { opacity: 0; }
        .is-visible .animate-on-visible { animation: fadeInUp 0.8s ease-out forwards; }
        .is-visible .animate-img-on-visible { animation: fadeInRight 1s ease-out forwards; opacity: 1; }
      `}</style>

      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#E879F9]/20 via-[#EC4899]/15 to-transparent z-0 pointer-events-none" aria-hidden />

      <header className="relative z-50 shrink-0">
        <Navbare />
      </header>

      {/* Content Layer - Added dynamic class 'is-visible' */}
      <div className={`relative z-10 flex-grow flex items-start pb-16 w-full ${isVisible ? 'is-visible' : ''}`}>
        <div className="w-full grid grid-cols-1 lg:grid-cols-[1fr_1fr] items-center">
          
          {/* Left: text block */}
          <div className="text-center lg:text-left pt-12 sm:pt-20 lg:pt-32 px-6
            sm:px-10 md:px-14 lg:pl-16 xl:pl-20 order-2 lg:order-1">
            <div className="max-w-[650px] mx-auto lg:mx-0 bg-transparent">
              <p className="animate-on-visible [animation-delay:100ms] uppercase tracking-[0.2em] text-[#DF6951] font-bold text-xs sm:text-sm lg:text-base mb-4">
                Best Destinations around the world
              </p>
              <h1 className="animate-on-visible [animation-delay:300ms] font-['Playfair_Display',serif] text-[#181E4B] text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[84px] font-bold leading-[1.1] tracking-tight">
                Travel,{' '}
                <span className="relative inline-block">
                  enjoy
                  <svg className="absolute -bottom-1 left-0 w-full h-2 sm:h-3" viewBox="0 0 200 12" fill="none">
                    <path d="M0 8 Q50 2 100 8 T200 8" stroke="#DF6951" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </span>
                <br className="hidden sm:block" />
                and live a new
                <br className="hidden sm:block" />
                and full life
              </h1>
              <p className="animate-on-visible [animation-delay:500ms] text-[#5E6282] text-sm sm:text-base lg:text-lg mt-6 leading-relaxed max-w-md mx-auto lg:mx-0">
                Built Wicket longer admire do barton vanity itself do in it. Preferred to sportsmen it engrossed listening.
              </p>
              
              <div className="animate-on-visible [animation-delay:700ms] flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 mt-8">
                <button
                  type="button"
                  className="px-6 py-3 sm:px-8 sm:py-4 rounded-xl font-semibold text-white text-sm sm:text-base shadow-lg transition-all hover:opacity-95 active:scale-[0.98]"
                  style={{ background: 'linear-gradient(180deg, #FFB800 0%, #F1A501 100%)' }}
                >
                  Find out more
                </button>
                <button type="button" className="flex items-center gap-3 group">
                  <span className="flex items-center justify-center w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-[#DF6951] text-white shadow-lg ring-2 ring-[#DF6951]/30 transition-transform group-hover:scale-105">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 ml-0.5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                  <span className="text-[#686D77] font-semibold text-sm sm:text-base">Play Demo</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right side */}
          <div className="relative order-1 lg:order-2 px-4 lg:pr-[20px] mt-8 lg:mt-20 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[500px] sm:max-w-[600px] lg:max-w-[900px] xl:max-w-[1000px]">
              <img 
                src={aircraftimage} 
                alt="Aircraft" 
                className="animate-on-visible [animation-delay:900ms] absolute top-[8%] left-[2%] w-[16%] h-auto z-10 pointer-events-none hidden md:block"
              />
              <img 
                src={aircraftimage} 
                alt="Aircraft" 
                className="animate-on-visible [animation-delay:1100ms] absolute top-[22%] right-[0%] w-[16%] h-auto z-10 pointer-events-none hidden md:block"
              />
              <img 
                src={womenimage} 
                alt="Traveler" 
                className="animate-img-on-visible [animation-delay:400ms] opacity-0 relative w-full h-auto object-contain transform lg:scale-90 xl:scale-95 origin-right z-20"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;