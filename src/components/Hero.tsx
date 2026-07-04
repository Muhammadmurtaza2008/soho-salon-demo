import React from 'react';
import { Calendar, Compass, PhoneCall, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onBookClick: () => void;
  onExploreClick: () => void;
  onContactClick: () => void;
}

export default function Hero({ onBookClick, onExploreClick, onContactClick }: HeroProps) {
  return (
    <section className="relative bg-stone-950 min-h-[85vh] flex items-center overflow-hidden py-16 px-4 sm:px-6 lg:px-8 border-b border-amber-900/10">
      {/* Visual Background Elements */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1920"
          alt="SOHO Salon & Spa Johar Karachi luxury interior"
          className="w-full h-full object-cover object-center opacity-20 filter saturate-50 blur-[2px]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/90 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-stone-950/50"></div>
      </div>

      <div className="relative max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Copy Column */}
        <div className="lg:col-span-7 space-y-8 z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full border border-amber-500/30 bg-amber-950/20 text-amber-500 text-xs tracking-widest uppercase font-semibold"
          >
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>The Best Salon in Gulistan-e-Johar</span>
          </motion.div>

          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl text-stone-100 tracking-tight leading-tight"
            >
              Experience the Sovereign Standard of <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500">Beauty & Wellness</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-amber-500 font-serif text-lg sm:text-xl tracking-wide font-light max-w-2xl"
            >
              Luxury Beauty Salon Karachi & Rejuvenating Spa Sanctuary
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-stone-300 text-sm sm:text-base leading-relaxed tracking-wide max-w-xl"
            >
              Welcome to SOHO Salon & Spa – Johar, an ultra-premium, safe sanctuary crafted for those who cherish world-class beauty craftsmanship, certified derm-skincare science, and blissful therapeutic body relaxation. Where classical royal bridal aesthetics blend seamlessly with modern Western coloring techniques in the heart of Gulistan-e-Johar, Karachi.
            </motion.p>
          </div>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <button
              onClick={onBookClick}
              className="px-8 py-4 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-stone-950 font-bold tracking-widest text-xs uppercase rounded-sm shadow-xl shadow-amber-950/50 hover:from-amber-400 hover:to-amber-500 hover:shadow-amber-500/20 active:scale-95 transition-all flex items-center justify-center space-x-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book an Appointment</span>
            </button>

            <button
              onClick={onExploreClick}
              className="px-8 py-4 bg-stone-900 border border-amber-500/40 text-amber-500 font-bold tracking-widest text-xs uppercase rounded-sm hover:bg-stone-800 hover:border-amber-500/70 transition-all flex items-center justify-center space-x-2"
            >
              <Compass className="w-4 h-4" />
              <span>Explore Services</span>
            </button>

            <button
              onClick={onContactClick}
              className="px-8 py-4 bg-transparent border border-stone-800 text-stone-300 font-bold tracking-widest text-xs uppercase rounded-sm hover:text-amber-400 hover:border-amber-500/20 hover:bg-stone-950/50 transition-all flex items-center justify-center space-x-2"
            >
              <PhoneCall className="w-4 h-4 text-amber-500" />
              <span>Contact Us</span>
            </button>
          </motion.div>

          {/* Quick trust metrics */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="grid grid-cols-3 gap-6 pt-8 border-t border-stone-900 max-w-lg"
          >
            <div>
              <p className="font-serif text-2xl text-amber-500 font-bold">15+</p>
              <p className="text-[10px] uppercase tracking-wider text-stone-400">Years Stylists Experience</p>
            </div>
            <div>
              <p className="font-serif text-2xl text-amber-500 font-bold">10k+</p>
              <p className="text-[10px] uppercase tracking-wider text-stone-400">Pristine Clients Served</p>
            </div>
            <div>
              <p className="font-serif text-2xl text-amber-500 font-bold">100%</p>
              <p className="text-[10px] uppercase tracking-wider text-stone-400">Sterilized & Autoclaved</p>
            </div>
          </motion.div>
        </div>

        {/* Right Feature Card Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 relative hidden lg:block z-10"
        >
          <div className="relative p-2.5 rounded-lg border border-amber-500/20 bg-stone-900/65 backdrop-blur-md shadow-2xl">
            <div className="relative h-[480px] overflow-hidden rounded-md border border-stone-800">
              <img
                src="https://images.unsplash.com/photo-1594744803329-e58b31de215f?auto=format&fit=crop&q=80&w=800"
                alt="SOHO Signature Bridal Makeup artistry model"
                className="w-full h-full object-cover transition-transform duration-[12000ms] hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950 via-stone-950/60 to-transparent p-6 space-y-2">
                <span className="text-[9px] uppercase tracking-[0.25em] text-amber-500 font-bold">Featured Signature Experience</span>
                <h3 className="font-serif text-xl text-stone-100">Royal Bridal Airbrush Styling</h3>
                <p className="text-xs text-stone-400 leading-relaxed">
                  Discover a personalized bridal glow using HD airbrush technology, designed to stay flawless from first light to midnight celebration.
                </p>
              </div>
            </div>
            {/* Ambient glowing border ring */}
            <div className="absolute -inset-1 rounded-lg bg-gradient-to-r from-amber-500/10 to-transparent blur-md -z-10"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
