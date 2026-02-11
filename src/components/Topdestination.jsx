import React, { useEffect, useRef, useState } from "react";
import romeimage from "../images/rome.png";
import Londonimage from "../images/London1.jpg";
import Europeimage from "../images/europeimage.png";

export const Topdestination = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const destinations = [
    { title: "Rome, Italy", price: "$5.42k", duration: "10 Days Trip", img: 'https://images.unsplash.com/photo-1770663629791-1fc3d14017dc?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzfHx8ZW58MHx8fHx8' },
    { title: "London, UK", price: "$4.2k", duration: "12 Days Trip", img: 'https://images.unsplash.com/photo-1769784496924-dd5a8e08e8f3?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMHx8fGVufDB8fHx8fA%3D%3D' },
    { title: "Full Europe", price: "$15k", duration: "28 Days Trip", img: 'https://media.istockphoto.com/id/1097789900/photo/aerial-view-of-dubai-palm-jumeirah-island-united-arab-emirates.webp?a=1&b=1&s=612x612&w=0&k=20&c=70vFlxzBUTddn3LQr1q6Od36asRHAMn--_ypaa_bFgY=' },
  ];

  return (
    <section 
      ref={sectionRef} 
      className={`py-16 sm:py-20 text-center relative overflow-hidden ${isVisible ? 'is-visible' : ''}`}
    >
      {/* Animation Styles */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-item { opacity: 0; }
        .is-visible .animate-item { 
          animation: fadeInUp 0.8s ease-out forwards; 
        }
      `}</style>

      <p className="animate-item [animation-delay:100ms] uppercase text-[#5E6282] font-semibold tracking-widest text-sm mb-2">
        Top Selling
      </p>
      <h2 className="animate-item [animation-delay:300ms] text-[#14183E] font-bold text-3xl sm:text-4xl lg:text-[44px] mb-12 lg:mb-14">
        Top Destinations
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 relative z-10 px-4 sm:px-10 md:px-14 lg:px-16 xl:px-20">
        {destinations.map((item, index) => (
          <article
            key={item.title}
            className="animate-item rounded-3xl bg-white overflow-hidden shadow-[0px_20px_60px_rgba(0,0,0,0.06)] hover:shadow-xl transition-all hover:-translate-y-1 flex flex-col text-left min-w-0"
            style={{ animationDelay: `${500 + (index * 200)}ms` }}
          >
            {/* Image section */}
            <div className="relative w-full min-w-0 h-[280px] sm:h-[320px] rounded-t-3xl overflow-hidden bg-gray-100 flex-shrink-0">
              <img
                src={item.img}
                alt={item.title}
                className="block w-full min-w-full h-full object-cover object-center"
              />
            </div>
            <div className="p-5 sm:p-6 flex flex-col flex-grow">
              <div className="flex justify-between items-start gap-3 mb-3">
                <span className="text-[#1E1D4C] font-semibold text-base sm:text-lg">{item.title}</span>
                <span className="text-[#1E1D4C] font-semibold text-base sm:text-lg shrink-0">{item.price}</span>
              </div>
              <div className="flex items-center gap-2 text-[#5E6282] text-sm">
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 11l19-9-9 19-2-8-8-2z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>{item.duration}</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Decorative wavy line */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-32 sm:w-48 h-40 opacity-30 pointer-events-none hidden lg:block" aria-hidden>
        <svg viewBox="0 0 120 160" fill="none" className="w-full h-full text-[#5E6282]">
          <path
            d="M80 20 Q100 60 70 100 Q40 140 90 160 M40 0 Q60 40 30 80 Q0 120 50 140"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </section>
  );
};