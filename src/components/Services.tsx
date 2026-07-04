import React, { useState } from 'react';
import { Clock, Check, ShieldAlert, Sparkles, User, ChevronDown, ChevronUp } from 'lucide-react';
import { services } from '../data';
import { Service } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface ServicesProps {
  onBookClick: (serviceId?: string) => void;
}

export default function Services({ onBookClick }: ServicesProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  const categories = [
    { id: 'all', label: 'All Treatments' },
    { id: 'hair', label: 'Hair Sculpting & Color' },
    { id: 'skin', label: 'Clinical Skincare' },
    { id: 'bridal', label: 'Royal Bridal Glam' },
    { id: 'spa', label: 'Therapeutic Spa' },
    { id: 'nails', label: 'Nail Spa & Gel Art' }
  ];

  const filteredServices = selectedCategory === 'all'
    ? services
    : services.filter(s => s.category === selectedCategory);

  const toggleExpand = (id: string) => {
    setExpandedCards(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section className="bg-stone-950 py-24 px-4 sm:px-6 lg:px-8 border-b border-amber-900/10" id="services-soho">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Title & SEO introduction */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-amber-500 text-xs font-bold tracking-[0.2em] uppercase">Sovereign Menu</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-stone-100 tracking-tight">
            Our Premium Services & Treatments
          </h2>
          <p className="text-stone-400 text-xs sm:text-sm leading-relaxed">
            Indulge in our carefully curated selection of luxury beauty salon Karachi therapies. From high-definition bridal makeovers to advanced dermo-active Hydrafacials and smoothing hair spa Karachi rituals.
          </p>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap justify-center gap-2 pb-6 border-b border-stone-900">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2.5 rounded-sm text-xs tracking-wider uppercase font-medium transition-all duration-300 ${
                selectedCategory === cat.id
                  ? 'bg-amber-600 text-stone-950 shadow-md shadow-amber-950/30'
                  : 'bg-stone-900 text-stone-400 hover:text-amber-500 hover:bg-stone-850 border border-stone-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Filtered Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-6">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service: Service) => {
              const isExpanded = !!expandedCards[service.id];
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  key={service.id}
                  className="flex flex-col rounded-md border border-stone-800/80 bg-stone-900/40 p-6 space-y-6 hover:border-amber-500/20 hover:bg-stone-900/60 transition-all shadow-xl group"
                >
                  <div className="flex flex-col sm:flex-row gap-6 items-start">
                    {/* Thumbnail Image */}
                    <div className="w-full sm:w-36 h-36 rounded-md overflow-hidden border border-stone-800 flex-shrink-0 relative">
                      <img
                        src={service.image}
                        alt={`${service.title} treatment illustration`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-2 left-2 px-2 py-0.5 rounded-sm bg-stone-950/80 backdrop-blur-xs text-[9px] uppercase tracking-wider text-amber-500 border border-amber-500/20">
                        {service.category}
                      </div>
                    </div>

                    {/* Basic Info */}
                    <div className="space-y-3 flex-1">
                      <div className="flex flex-wrap justify-between items-start gap-2">
                        <h3 className="font-serif text-lg sm:text-xl text-stone-100 group-hover:text-amber-400 transition-colors">
                          {service.title}
                        </h3>
                        <span className="font-serif text-lg text-amber-500 font-bold tracking-wide">
                          {service.price}
                        </span>
                      </div>

                      <p className="text-stone-300 text-xs sm:text-sm leading-relaxed tracking-wide">
                        {service.description}
                      </p>

                      <div className="flex flex-wrap gap-4 text-xs text-stone-400 pt-1">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-3.5 h-3.5 text-amber-600" />
                          <span>{service.duration}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <User className="w-3.5 h-3.5 text-amber-600" />
                          <span>Suitable for most skin/hair</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Expandable detailed benefits, aftercare, suitability */}
                  <div className="border-t border-stone-800/80 pt-4">
                    <button
                      onClick={() => toggleExpand(service.id)}
                      className="flex items-center justify-between w-full text-left text-xs uppercase tracking-widest text-amber-500 font-bold hover:text-amber-400 transition-colors"
                    >
                      <span>{isExpanded ? 'Hide Details' : 'View Benefits, Suitability & Aftercare'}</span>
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden mt-4 space-y-4 text-xs"
                        >
                          {/* Key Benefits */}
                          <div className="space-y-1.5">
                            <span className="font-semibold text-stone-300 uppercase tracking-wider text-[10px]">Key Treatment Benefits:</span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-1">
                              {service.keyBenefits.map((benefit, bIdx) => (
                                <div key={bIdx} className="flex items-start space-x-1.5 text-stone-300">
                                  <Check className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                                  <span>{benefit}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Ideal For / Suitability */}
                          <div className="bg-stone-950/50 p-3 rounded-sm border border-stone-850 space-y-1">
                            <span className="font-semibold text-amber-500 uppercase tracking-wider text-[9px] block">Suitable Customer Profile:</span>
                            <p className="text-stone-300 leading-relaxed text-[11px]">{service.suitableFor}</p>
                          </div>

                          {/* Aftercare Tips */}
                          {service.afterCare && (
                            <div className="bg-amber-950/10 p-3 rounded-sm border border-amber-900/10 space-y-1">
                              <span className="font-semibold text-amber-500 uppercase tracking-wider text-[9px] flex items-center space-x-1">
                                <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
                                <span>Recommended After-Care Tips:</span>
                              </span>
                              <p className="text-stone-300 leading-relaxed text-[11px]">{service.afterCare}</p>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Booking CTA Button */}
                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={() => onBookClick(service.id)}
                      className="px-6 py-2.5 w-full sm:w-auto bg-stone-900 border border-amber-500/30 text-amber-500 hover:bg-amber-600 hover:text-stone-950 text-[10px] tracking-widest font-bold uppercase rounded-sm transition-all shadow-md group-hover:border-amber-500 active:scale-95"
                    >
                      Book Treatment
                    </button>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
