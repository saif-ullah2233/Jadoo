import React from 'react';
import womenimage from "../images/women.jpg";
import maskgroup from "../images/Mask Group.png";
import { MapPin, CreditCard, Plane, Leaf, Map, Send, Heart } from 'lucide-react';

export const TravelSection = () => {
  const steps = [
    {
      icon: MapPin,
      bg: 'bg-[#F0BB1F]',
      title: 'Choose Destination',
      desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.',
    },
    {
      icon: CreditCard,
      bg: 'bg-[#F15A2B]',
      title: 'Make Payment',
      desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.',
    },
    {
      icon: Plane,
      bg: 'bg-[#006380]',
      title: 'Reach Airport on Selected Date',
      desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.',
    },
  ];

  return (
    <section className="py-16 sm:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left: Steps */}
        <div>
          <p className="text-[#5E6282] font-semibold text-sm mb-2">Easy and Fast</p>
          <h2 className="text-[#14183E] font-bold text-3xl sm:text-4xl lg:text-[44px] leading-tight mb-10">
            Book Your Next Trip In 3 Easy Steps
          </h2>
          <div className="space-y-8">
            {steps.map((s) => (
              <div key={s.title} className="flex gap-5">
                <div className={`flex-shrink-0 w-12 h-12 rounded-xl ${s.bg} flex items-center justify-center`}>
                  <s.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-[#1E1D4C] font-semibold text-lg mb-1">{s.title}</h3>
                  <p className="text-[#5E6282] text-sm leading-relaxed max-w-sm">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Trip card + floating card */}
        <div className="relative flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[370px]">
            <div className="bg-white rounded-3xl overflow-hidden shadow-[0px_20px_60px_rgba(0,0,0,0.08)] p-5">
              <div
                className="w-full h-48 rounded-2xl bg-cover bg-center mb-5"
                style={{ backgroundImage: `url(${womenimage})` }}
              />
              <h3 className="text-[#1E1D4C] font-semibold text-lg mb-1">Trip To Greece</h3>
              <p className="text-[#84829A] text-sm mb-4">14-29 June | by Robbin joseph</p>
              <div className="flex gap-2 mb-4">
                <span className="p-2 rounded-lg bg-gray-100"><Leaf size={16} className="text-[#5E6282]" /></span>
                <span className="p-2 rounded-lg bg-gray-100"><Map size={16} className="text-[#5E6282]" /></span>
                <span className="p-2 rounded-lg bg-gray-100"><Send size={16} className="text-[#5E6282]" /></span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#84829A] text-sm flex items-center gap-2">
                  <span className="w-6 h-6 rounded bg-gray-200 inline-block" /> 24 people going
                </span>
                <Heart size={20} className="text-[#DF6951]" />
              </div>
            </div>

            {/* Floating "Ongoing" card */}
            <div className="absolute -right-4 lg:right-4 bottom-12 bg-white rounded-2xl p-4 shadow-xl border border-gray-100 flex gap-3 w-56">
              <div
                className="w-12 h-12 rounded-full flex-shrink-0 bg-cover bg-center ring-2 ring-orange-200"
                style={{ backgroundImage: `url(${maskgroup})` }}
              />
              <div className="flex-1 min-w-0">
                <p className="text-[#84829A] text-xs font-medium uppercase">Ongoing</p>
                <h4 className="text-[#1E1D4C] font-semibold text-sm">Trip to rome</h4>
                <p className="text-xs text-[#1E1D4C] mb-1.5"><span className="text-[#8B5CF6] font-semibold">40%</span> completed</p>
                <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full w-[40%] bg-[#8B5CF6] rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TravelSection;
