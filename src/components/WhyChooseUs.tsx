import React from 'react';
import { Award, Sparkles, ShieldCheck, HeartHandshake, Compass, Flame, Leaf, Smile } from 'lucide-react';
import { whyChooseUs } from '../data';

export default function WhyChooseUs() {
  // Map index to a specific luxury icon
  const icons = [
    Award,       // Experienced beauty professionals
    Sparkles,    // Premium products
    ShieldCheck, // Hygienic environment
    HeartHandshake, // Personalized consultations
    Compass,     // Latest beauty techniques
    Flame,       // Relaxing atmosphere
    Leaf,        // Affordable luxury
    Smile        // Customer satisfaction
  ];

  return (
    <section className="bg-stone-900 py-24 px-4 sm:px-6 lg:px-8 border-b border-amber-900/10" id="experience-soho">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-amber-500 text-xs font-bold tracking-[0.2em] uppercase">The SOHO Standard</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-stone-100 tracking-tight">
            Why Choose SOHO Salon & Spa – Johar
          </h2>
          <p className="text-stone-400 text-xs sm:text-sm leading-relaxed">
            We provide a world-class beauty standard in Gulistan-e-Johar, Karachi. Here is what defines our luxury sanctuary and makes us the most trusted brand.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {whyChooseUs.map((reason, index) => {
            const Icon = icons[index % icons.length];
            return (
              <div
                key={index}
                className="group relative p-8 rounded-lg bg-stone-950/40 border border-stone-800/80 hover:border-amber-500/20 hover:bg-stone-950/80 transition-all duration-300 flex flex-col space-y-4"
              >
                {/* Icon Circle */}
                <div className="w-12 h-12 rounded-sm bg-stone-900 border border-stone-800 group-hover:border-amber-500/40 group-hover:bg-amber-950/10 transition-colors flex items-center justify-center text-amber-500 shrink-0">
                  <Icon className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </div>

                <div className="space-y-2 flex-1">
                  <h3 className="font-serif text-lg text-stone-100 font-medium group-hover:text-amber-400 transition-colors">
                    {reason.title}
                  </h3>
                  <p className="text-stone-400 text-xs sm:text-sm leading-relaxed tracking-wide">
                    {reason.description}
                  </p>
                </div>

                {/* Subtle bottom line */}
                <div className="absolute bottom-0 left-8 right-8 h-0.5 bg-gradient-to-r from-transparent via-amber-500/0 to-transparent group-hover:via-amber-500/20 transition-all duration-500"></div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
