import React from 'react';
import firstlogo from '../images/logo1.png';
import secondlogo from '../images/logo2.png';
import Thirdlogo from '../images/Thirdlogo.png';
import Fourthlogo from '../images/fourthlogo.png';
import Fifthlogo from '../images/fifth.png';

const logos = [
  { src: firstlogo, alt: 'Axon Airlines' },
  { src: secondlogo, alt: 'Jetstar' },
  { src: Thirdlogo, alt: 'Expedia' },
  { src: Fourthlogo, alt: 'Qantas' },
  { src: Fifthlogo, alt: 'Alitalia' },
];

export const LogoSection = () => {
  return (
    <section className="py-12 sm:py-20 w-full">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap justify-between items-center gap-x-8 gap-y-12">
          {logos.map(({ src, alt }, index) => {
            // Check if the logo is one of the first three
            const isLarge = index < 3;

            return (
              <div 
                key={alt} 
                className={`flex items-center justify-center grayscale opacity-70 hover:opacity-100 transition-all duration-300 
                  ${isLarge ? 'h-20 sm:h-28' : 'h-14 sm:h-18'}`}
              >
                <img 
                  src={src} 
                  alt={alt} 
                  className={`h-full w-auto object-contain transition-all
                    ${isLarge ? 'max-w-[180px] sm:max-w-[260px]' : 'max-w-[130px] sm:max-w-[180px]'}`} 
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LogoSection;