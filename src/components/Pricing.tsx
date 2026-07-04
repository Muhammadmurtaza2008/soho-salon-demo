import React from 'react';
import { Sparkles, Calendar, Check, Gift, ArrowRight } from 'lucide-react';
import { pricingPackages } from '../data';

interface PricingProps {
  onBookClick: (packageId?: string) => void;
}

export default function Pricing({ onBookClick }: PricingProps) {
  return (
    <section className="bg-stone-900 py-24 px-4 sm:px-6 lg:px-8 border-b border-amber-900/10" id="pricing-soho">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-amber-500 text-xs font-bold tracking-[0.2em] uppercase">Sovereign Values</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-stone-100 tracking-tight">
            Curated Luxury Packages
          </h2>
          <p className="text-stone-400 text-xs sm:text-sm leading-relaxed">
            Discover our premier bundled aesthetic rituals designed to give you maximum results and uncompromised pampering at a highly attractive value. Ready to book in Karachi today.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {pricingPackages.map((pkg, idx) => (
            <div
              key={pkg.id}
              className={`relative rounded-lg border p-8 flex flex-col justify-between space-y-8 bg-stone-950/55 hover:scale-[1.02] transition-all ${
                idx === 0
                  ? 'border-amber-500 shadow-xl shadow-amber-950/20'
                  : 'border-stone-800 hover:border-amber-500/15'
              }`}
            >
              {/* Popular Tag for index 0 (Bridal) */}
              {idx === 0 && (
                <div className="absolute top-0 right-8 transform -translate-y-1/2 bg-amber-500 text-stone-950 px-3.5 py-1 rounded-full text-[9px] uppercase tracking-widest font-extrabold flex items-center space-x-1 shadow-md">
                  <Sparkles className="w-3 h-3 fill-stone-950" />
                  <span>Sovereign Choice</span>
                </div>
              )}

              {/* Package Details */}
              <div className="space-y-6">
                <div className="space-y-1.5">
                  <h3 className="font-serif text-2xl text-stone-100 font-medium">{pkg.name}</h3>
                  <p className="text-stone-400 text-xs leading-relaxed">{pkg.description}</p>
                </div>

                {/* Price Display */}
                <div className="flex items-baseline space-x-2">
                  <span className="font-serif text-3xl text-amber-500 font-bold tracking-tight">{pkg.price}</span>
                  <span className="text-stone-500 text-xs uppercase tracking-wider font-semibold">Bespoke Bundle</span>
                </div>

                {/* Services Included */}
                <div className="space-y-3 pt-4 border-t border-stone-850">
                  <span className="text-[10px] uppercase tracking-wider text-amber-500 font-bold">Treatments Included:</span>
                  <div className="space-y-2.5">
                    {pkg.servicesIncluded.map((srv, sIdx) => (
                      <div key={sIdx} className="flex items-start space-x-2.5 text-stone-300 text-xs sm:text-sm">
                        <Check className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{srv}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Booking Prompt */}
              <div className="space-y-4 pt-6 border-t border-stone-850">
                <div className="text-[10px] text-stone-400">
                  <span className="font-bold text-stone-300">Ideal For:</span> {pkg.idealFor}
                </div>
                <button
                  onClick={() => onBookClick(pkg.id)}
                  className={`w-full py-3.5 rounded-sm text-xs tracking-widest font-bold uppercase transition-all flex items-center justify-center space-x-2 active:scale-95 ${
                    idx === 0
                      ? 'bg-gradient-to-r from-amber-500 to-amber-700 text-stone-950 shadow-md hover:from-amber-400 hover:to-amber-500'
                      : 'bg-stone-900 text-stone-300 border border-stone-800 hover:text-amber-500 hover:border-amber-500/20'
                  }`}
                >
                  <Calendar className="w-4 h-4" />
                  <span>Secure Package Booking</span>
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Dynamic Consultation Callout */}
        <div className="p-8 rounded-lg border border-amber-950/20 bg-amber-950/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h4 className="font-serif text-lg text-amber-500 font-medium">Looking for a Customized Spa or Styling Package?</h4>
            <p className="text-stone-300 text-xs sm:text-sm leading-relaxed max-w-xl">
              Our expert consultants are ready to tailor a specific treatment outline based entirely on your unique dermo-profile, wedding themes, or recovery needs. Visit SOHO Salon Johar opposite Millennium Mall for a free consultation.
            </p>
          </div>
          <button
            onClick={() => onBookClick()}
            className="px-6 py-3 bg-stone-900 border border-amber-500/30 text-amber-500 text-xs font-bold tracking-widest uppercase rounded-sm hover:bg-amber-600 hover:text-stone-950 transition-all shrink-0 active:scale-95 flex items-center space-x-2"
          >
            <span>Bespoke Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
