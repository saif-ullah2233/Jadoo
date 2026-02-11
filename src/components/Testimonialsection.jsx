import React from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import tastominalimage from "../images/testominalimage.png";

const TestimonialSection = () => {
  return (
    <section className="py-16 sm:py-20">
      {/* Added shadow-xl and rounded-3xl to this wrapper div for a soft outer glow */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start p-8 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.03)]">
        {/* Left: Heading + dots */}
        <div>
          <p className="uppercase tracking-widest text-[#5E6282] font-semibold text-sm mb-2">
            Testimonials
          </p>
          <h2 className="text-[#14183E] font-bold text-3xl sm:text-4xl lg:text-[44px] leading-tight mb-8">
            What People Say
            <br />
            About Us.
          </h2>
          <div className="flex gap-2">
            <span className="w-3 h-3 rounded-full bg-[#39425D]" aria-current="true" />
            <span className="w-3 h-3 rounded-full bg-[#E5E5E5]" />
            <span className="w-3 h-3 rounded-full bg-[#E5E5E5]" />
          </div>
        </div>

        {/* Right: Stacked cards + vertical arrows */}
        <div className="relative flex items-stretch gap-4">
          <div className="relative flex-1 min-h-[260px]">
            {/* Back card — behind and slightly lower, lighter grey; only bottom visible */}
            <div className="absolute left-0 right-0 top-10 rounded-2xl border border-gray-100 bg-gray-50 shadow-sm -z-10 translate-y-4 min-h-[200px] flex flex-col justify-end p-6 pb-8">
              <h5 className="font-bold text-[#181E4B]">Chris Thomas</h5>
              <p className="text-sm text-[#5E6282]">CEO of Red Button</p>
            </div>

            {/* Front card — rounded corners on all sides, profile circle overlapping top-left */}
            <div className="relative bg-white rounded-2xl p-8 pl-14 pt-14 shadow-[0_20px_50px_rgba(0,0,0,0.06)] border border-gray-100">
              {/* Profile picture: outside card, bottom-right quadrant overlaps top-left of card */}
              <div
                className="absolute w-16 h-16 -top-8 -left-8 rounded-full bg-gray-200 border-4 border-white overflow-hidden z-10"
              >
                <img 
                  src={tastominalimage} 
                  alt="Mike Taylor" 
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-[#5E6282] leading-relaxed text-sm sm:text-base">
                &ldquo;On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.&rdquo;
              </p>
              <div className="mt-6">
                <h5 className="font-bold text-[#181E4B]">Mike taylor</h5>
                <p className="text-sm text-[#5E6282] mt-0.5">Lahore, Pakistan</p>
              </div>
            </div>
          </div>

          {/* Vertical arrow buttons — square, bordered, stacked */}
          <div className="flex flex-col gap-3 justify-center shrink-0">
            <button
              type="button"
              className="w-12 h-12 flex items-center justify-center rounded-xl border border-gray-200 text-[#BCBDC0] hover:text-[#181E4B] hover:border-gray-300 hover:bg-gray-50 transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronUp size={20} />
            </button>
            <button
              type="button"
              className="w-12 h-12 flex items-center justify-center rounded-xl border border-gray-200 text-[#39425D] hover:text-[#181E4B] hover:border-gray-300 hover:bg-gray-50 transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronDown size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;