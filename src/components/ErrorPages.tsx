import React from 'react';
import { AlertTriangle, Compass, Hammer, ShieldAlert, Sparkles, Home } from 'lucide-react';
import { motion } from 'motion/react';

interface ErrorPagesProps {
  onBackHome: () => void;
  type: '404' | 'coming-soon' | 'maintenance';
}

export default function ErrorPages({ onBackHome, type }: ErrorPagesProps) {
  const content = {
    '404': {
      title: 'Aesthetic Alignment Required',
      subtitle: 'Error 404 - Page Not Found',
      desc: 'Forgive the interruption, but the premium beauty or spa treatment link you navigated to appears to have relocated, or the URL address contains a typographical error. At SOHO Salon Johar, we value perfect contours and flawless coordinates—let us guide you safely back to our primary salon lounge.',
      icon: AlertTriangle,
      cta: 'Return to Salon Lounge',
      badge: 'Broken Pathway'
    },
    'coming-soon': {
      title: 'Sovereign Additions Brewing',
      subtitle: 'A Majestic Evolution Awaits',
      desc: 'Prepare your senses for a brand-new standard of wellness. SOHO Salon & Spa – Johar is currently designing advanced laser skin rejuvenation clinics and soundproof couples-therapy chambers in Block 15. We are hand-picking certified clinicians and importing premium organic masks to reveal your ultimate radiance soon.',
      icon: Sparkles,
      cta: 'Explore Existing Services',
      badge: 'Unveiling Soon'
    },
    'maintenance': {
      title: 'Pruning Our Digital Sanctuary',
      subtitle: 'Scheduled Synchronization in Progress',
      desc: 'Like a luxurious hair restoration treatment, our digital customer ledger requires periodic nourishment and structural tuning. We are currently updating our interactive Booking Wizard and synchronizing calendar slots with our stylists’ agendas. We will restore complete access in just a few minutes.',
      icon: Hammer,
      cta: 'WhatsApp Direct Booking',
      badge: 'System Nourishment'
    }
  };

  const active = content[type];
  const Icon = active.icon;

  return (
    <section className="bg-stone-950 py-24 px-4 sm:px-6 lg:px-8 border-b border-amber-900/10 min-h-[70vh] flex items-center justify-center">
      <div className="max-w-xl w-full text-center space-y-8 relative p-8 sm:p-10 rounded-lg border border-stone-850 bg-stone-900/20 shadow-2xl overflow-hidden">
        
        {/* Background glow */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/20 via-transparent to-stone-950/20"></div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="space-y-6 relative z-10"
        >
          {/* Top Badge */}
          <span className="text-[10px] uppercase tracking-[0.25em] text-amber-500 bg-amber-950/20 border border-amber-500/15 px-3 py-1 rounded-sm font-semibold">
            {active.badge}
          </span>

          {/* Large icon */}
          <div className="w-16 h-16 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-amber-500 mx-auto">
            <Icon className="w-8 h-8 animate-pulse" />
          </div>

          {/* Titles */}
          <div className="space-y-2">
            <h2 className="font-serif text-3xl sm:text-4xl text-stone-100 leading-tight">
              {active.title}
            </h2>
            <p className="text-amber-500 text-xs sm:text-sm uppercase tracking-widest font-semibold font-serif">
              {active.subtitle}
            </p>
          </div>

          {/* Description */}
          <p className="text-stone-300 text-xs sm:text-sm leading-relaxed tracking-wide font-light">
            {active.desc}
          </p>

          {/* CTA Buttons */}
          <div className="pt-4">
            {type === 'maintenance' ? (
              <a
                href="https://wa.me/923337646764"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-8 py-3.5 bg-gradient-to-r from-amber-500 to-amber-700 text-stone-950 text-xs font-bold tracking-widest uppercase rounded-sm shadow-md shadow-amber-950/40 hover:from-amber-400 hover:to-amber-500 transition-all active:scale-95 mx-auto"
              >
                <span>WhatsApp Guest Concierge</span>
              </a>
            ) : (
              <button
                onClick={onBackHome}
                className="inline-flex items-center space-x-2 px-8 py-3.5 bg-stone-900 border border-amber-500/20 text-amber-400 text-xs font-bold tracking-widest uppercase rounded-sm hover:bg-amber-600 hover:text-stone-950 transition-all active:scale-95"
              >
                <Home className="w-4 h-4" />
                <span>{active.cta}</span>
              </button>
            )}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
