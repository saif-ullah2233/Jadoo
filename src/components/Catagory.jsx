import React from "react";
import watherimage from "../images/wather.png";
import flightimage from "../images/aircraft.png";
import microimage from "../images/micro.png";
import seetingimage from "../images/seeting.png";

export const Category = () => {
  const services = [
    {
      icon: watherimage,
      title: "Calculated Weather",
      desc: "Built Wicket longer admire do barton vanity itself do in it.",
    },
    {
      icon: flightimage,
      title: "Best Flights",
      desc: "Engrossed listening. Park gate sell they west hard for the.",
    },
    {
      icon: microimage,
      title: "Local Events",
      desc: "Barton vanity itself do in it. Preferd to men it engrossed listening.",
    },
    {
      icon: seetingimage,
      title: "Customization",
      desc: "We deliver outsourced aviation services for military customers.",
    },
  ];

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      {/* Plus pattern — top right */}
      <div className="absolute top-8 right-4 sm:right-8 flex flex-wrap gap-2 w-24 h-24 opacity-20 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <span key={i} className="text-[#5E6282] text-lg">+</span>
        ))}
      </div>

      <div className="relative z-10 text-center max-w-[100%] xl:max-w-screen-2xl mx-auto px-2 sm:px-4">
        <p className="uppercase tracking-[0.2em] text-[#DF6951] font-semibold text-sm mb-2">Category</p>
        <h2 className="text-[#14183E] font-bold text-3xl sm:text-4xl lg:text-[50px] leading-tight mb-16 lg:mb-28">
          We Offer Best Services
        </h2>

        {/* Wider grid with larger gaps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-10">
          {services.map((s) => (
            <div key={s.title} className="relative group w-full">
              {/* RED DECORATIVE DIV */}
              <div 
                className="absolute -bottom-6 -left-6 w-28 h-28 bg-[#DF6951] rounded-tl-[35px] rounded-br-[25px] -z-10 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1 group-hover:translate-y-1" 
                aria-hidden="true"
              />

              {/* CARD */}
              <div
                className="relative flex flex-col items-center text-center p-6 lg:p-8 min-h-[320px] w-full rounded-[40px] bg-transparent hover:bg-white transition-all duration-300 z-10 hover:shadow-[0px_25px_70px_rgba(0,0,0,0.08)] group-hover:-translate-y-3"
              >
                {/* Icon Container */}
                <div className="relative mb-6">
                  {/* Peach background - Original size kept (w-16 h-16) */}
                  <div className="w-16 h-16 bg-[#FFF1DA] rounded-tl-xl rounded-br-lg rounded-tr-lg rounded-bl-lg" />
                  
                  {/* Icon Image - Conditional size for ONLY the aircraft icon */}
                  <div
                    style={{ backgroundImage: `url('${s.icon}')` }}
                    className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-contain bg-center bg-no-repeat transition-all duration-300 ${
                      s.title === "Best Flights" ? "w-40 h-40" : "w-20 h-20"
                    }`}
                  />
                </div>

                {/* Heading */}
                <h3 className="text-[#1E1D4C] font-normal text-xl lg:text-[22px] mb-4 px-2">
                  {s.title}
                </h3>
                
                {/* Description */}
                <p className="text-[#5E6282] text-base lg:text-[17px] leading-relaxed px-4">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Category;