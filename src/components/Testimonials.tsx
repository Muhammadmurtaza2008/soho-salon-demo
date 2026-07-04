import React, { useState } from 'react';
import { Star, MessageSquare, Quote, Sparkles } from 'lucide-react';
import { testimonials } from '../data';

export default function Testimonials() {
  const [filterService, setFilterService] = useState<string>('all');

  // Gather unique services mentioned to let users filter reviews
  const servicesMentioned = ['all', 'Bridal', 'Keratin', 'Facial', 'Massage', 'Manicure & Pedicure'];

  const filteredTestimonials = filterService === 'all'
    ? testimonials
    : testimonials.filter(t => t.serviceReceived.toLowerCase().includes(filterService.toLowerCase()) || t.review.toLowerCase().includes(filterService.toLowerCase()));

  return (
    <section className="bg-stone-950 py-24 px-4 sm:px-6 lg:px-8 border-b border-amber-900/10" id="testimonials-soho">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-amber-500 text-xs font-bold tracking-[0.2em] uppercase">Sovereign Echoes</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-stone-100 tracking-tight">
            Client Stories & Reviews
          </h2>
          <p className="text-stone-400 text-xs sm:text-sm leading-relaxed">
            Read authentic reviews from our esteemed guests in Karachi. Hear about their outstanding transformations and calming spa therapies at SOHO Salon & Spa – Johar.
          </p>
        </div>

        {/* Filter bar */}
        <div className="flex flex-wrap justify-center gap-2 pb-4">
          <span className="text-xs text-stone-400 self-center uppercase tracking-widest mr-2">Filter Reviews:</span>
          {servicesMentioned.map((srv, idx) => (
            <button
              key={idx}
              onClick={() => setFilterService(srv)}
              className={`px-3 py-1.5 text-xs tracking-wider rounded-full border transition-all ${
                filterService === srv
                  ? 'bg-amber-950/40 text-amber-400 border-amber-500/40'
                  : 'bg-transparent text-stone-400 border-stone-800 hover:text-amber-300'
              }`}
            >
              {srv === 'all' ? 'Show All Reviews' : srv}
            </button>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTestimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="relative p-8 rounded-lg bg-stone-900/40 border border-stone-800/80 flex flex-col justify-between hover:border-amber-500/10 transition-all group"
            >
              {/* Quote Mark Icon */}
              <div className="absolute top-6 right-8 text-stone-800 group-hover:text-amber-500/10 transition-colors">
                <Quote className="w-12 h-12 rotate-180" />
              </div>

              <div className="space-y-4 relative z-10">
                {/* Rating Stars */}
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < testimonial.rating ? 'fill-amber-500 text-amber-500' : 'text-stone-700'
                      }`}
                    />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-stone-300 text-xs sm:text-sm leading-relaxed tracking-wide italic font-light">
                  "{testimonial.review}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-6 mt-6 border-t border-stone-850/80 flex flex-col space-y-2">
                <div>
                  <h4 className="font-serif text-stone-100 text-sm font-semibold tracking-wide">
                    {testimonial.name}
                  </h4>
                  <p className="text-amber-500 text-[10px] uppercase tracking-widest font-semibold">
                    {testimonial.role}
                  </p>
                </div>

                <div className="flex justify-between items-center text-[10px] text-stone-550 pt-1">
                  <span className="px-2 py-0.5 rounded-xs bg-stone-950 border border-stone-800 text-stone-400">
                    {testimonial.serviceReceived}
                  </span>
                  <span>{testimonial.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
