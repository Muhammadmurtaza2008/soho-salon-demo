import React from 'react';
import { MapPin, Phone, Clock, MessageSquare } from 'lucide-react';

export default function Contact() {
  return (
    <section className="bg-stone-950 py-24 px-4 sm:px-6 lg:px-8 border-b border-amber-900/10" id="contact-soho">
      <div className="max-w-4xl mx-auto space-y-16">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-amber-500 text-xs font-bold tracking-[0.2em] uppercase">Sovereign Embassy</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-stone-100 tracking-tight">
            Connect With Our Concierge
          </h2>
          <p className="text-stone-400 text-xs sm:text-sm leading-relaxed">
            Have a question regarding bridal trials, hair corrections, or spa facilities? Our warm, professional guest concierge is standing by to assist you.
          </p>
        </div>

        {/* Centered Coordinates and Map Layout */}
        <div className="space-y-12">
          <div className="space-y-4 text-center max-w-2xl mx-auto">
            <h3 className="font-serif text-2xl text-stone-100 font-semibold leading-tight">We Welcome Your Visit</h3>
            <p className="text-stone-400 text-xs sm:text-sm leading-relaxed tracking-wide">
              Located on Johar Hill Road in Gulistan-e-Johar, SOHO Salon & Spa – Johar provides a grand, highly hygienic environment with secure valet parking, fully private suites, and an exquisite welcome refreshment service.
            </p>
          </div>

          {/* Coordinates Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-5 rounded-md bg-stone-900/40 border border-stone-800/80 space-y-3">
              <div className="text-amber-500">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[9px] uppercase tracking-wider text-stone-400 font-semibold block">Physical Address:</span>
                <p className="text-stone-200 text-xs leading-relaxed font-semibold">
                  W4CJ+WXW, Johar Hill Rd, Block 3 Block 14 Gulistan-e-Johar, Karachi, Pakistan
                </p>
                <span className="text-[9px] text-stone-500 block font-light">(Conveniently located near Johar Hill)</span>
              </div>
            </div>

            <div className="p-5 rounded-md bg-stone-900/40 border border-stone-800/80 space-y-3">
              <div className="text-amber-500">
                <Phone className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[9px] uppercase tracking-wider text-stone-400 font-semibold block">Direct Call & Bookings:</span>
                <a href="tel:+922134689001" className="text-stone-200 text-xs font-semibold block hover:text-amber-400 transition-colors">
                  +92 (21) 34689001
                </a>
                <a href="tel:+922134689002" className="text-stone-200 text-xs font-semibold block hover:text-amber-400 transition-colors">
                  +92 (21) 34689002
                </a>
              </div>
            </div>

            <div className="p-5 rounded-md bg-stone-900/40 border border-stone-800/80 space-y-3">
              <div className="text-amber-500">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[9px] uppercase tracking-wider text-stone-400 font-semibold block">WhatsApp Concierge:</span>
                <a
                  href="https://wa.me/923337646764"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-stone-200 text-xs font-semibold block hover:text-amber-400 transition-colors"
                >
                  +92 (333) 7646764
                </a>
                <span className="text-[9px] text-stone-500 block font-light">Instant response within 10 minutes</span>
              </div>
            </div>

            <div className="p-5 rounded-md bg-stone-900/40 border border-stone-800/80 space-y-3">
              <div className="text-amber-500">
                <Clock className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[9px] uppercase tracking-wider text-stone-400 font-semibold block">Sovereign Hours:</span>
                <p className="text-stone-200 text-xs leading-normal font-light">
                  <strong className="text-amber-500 font-semibold">Mon - Sun:</strong> 11:00 AM - 9:00 PM
                </p>
                <span className="text-[9px] text-stone-500 font-light block">Open on all holidays and weekends</span>
              </div>
            </div>
          </div>

          {/* Map Container */}
          <div className="rounded-md border border-stone-800/80 overflow-hidden bg-stone-900/40 h-80 relative">
            <iframe
              title="SOHO Salon & Spa Johar Karachi location map"
              src="https://maps.google.com/maps?q=W4CJ%2BWXW%2C%20Johar%20Hill%20Rd%2C%20Block%203%20Block%2014%20Gulistan-e-Johar%2C%20Karachi%2C%20Pakistan&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0 grayscale filter opacity-90 hover:opacity-100 transition-opacity"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

      </div>
    </section>
  );
}
