import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Search, AlertCircle, FileText } from 'lucide-react';
import { faqs } from '../data';
import { FAQItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'All FAQs' },
    { id: 'appointments', label: 'Bookings & Walk-ins' },
    { id: 'bridal', label: 'Royal Bridal' },
    { id: 'treatments', label: 'Skin & Hair Treatments' },
    { id: 'spa', label: 'Spa Sanctuary' },
    { id: 'policies-payments', label: 'Policies & Payments' }
  ];

  const filteredFaqs = faqs.filter((faq) => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const toggleFaq = (id: string) => {
    setOpenFaq(prev => (prev === id ? null : id));
  };

  return (
    <section className="bg-stone-950 py-24 px-4 sm:px-6 lg:px-8 border-b border-amber-900/10" id="faq-soho">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-amber-500 text-xs font-bold tracking-[0.2em] uppercase">Sovereign Answers</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-stone-100 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-stone-400 text-xs sm:text-sm leading-relaxed">
            Get professional guidance regarding SOHO Salon & Spa – Johar's luxury treatments, hygiene autoclave sterilization, bridal packages, and gift cards.
          </p>
        </div>

        {/* Search & Tabs Controls */}
        <div className="space-y-6">
          {/* Search bar */}
          <div className="relative w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-500" />
            <input
              type="text"
              placeholder="Search across 20+ professional salon & spa answers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 text-stone-200 bg-stone-900 border border-stone-800 rounded-sm focus:outline-none focus:border-amber-500 text-xs"
            />
          </div>

          {/* Categories Tab bar */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setOpenFaq(null); // Close open item on change
                }}
                className={`px-3 py-1.5 text-[10px] uppercase tracking-wider font-semibold border rounded-sm transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-amber-600 border-amber-500 text-stone-950 shadow-md'
                    : 'bg-transparent border-stone-850 text-stone-400 hover:text-stone-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Collapsible FAQ Panels */}
        <div className="space-y-4 pt-4">
          <AnimatePresence mode="popLayout">
            {filteredFaqs.map((faq: FAQItem) => {
              const isOpen = openFaq === faq.id;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  key={faq.id}
                  className="rounded-md border border-stone-850 bg-stone-900/20 overflow-hidden"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full px-5 py-4 text-left flex items-start justify-between gap-4 hover:bg-stone-900/40 transition-colors"
                  >
                    <span className="font-serif text-sm sm:text-base text-stone-100 font-medium tracking-wide">
                      {faq.question}
                    </span>
                    <span className="text-amber-500 shrink-0 mt-0.5 p-1 rounded-full bg-stone-950/40 border border-stone-800">
                      {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="border-t border-stone-850/60 bg-stone-950/30"
                      >
                        <p className="px-5 py-4 text-stone-300 text-xs sm:text-sm leading-relaxed tracking-wide font-light">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredFaqs.length === 0 && (
          <div className="text-center py-16 space-y-4 rounded-lg border border-dashed border-stone-800 bg-stone-950/20 max-w-md mx-auto">
            <AlertCircle className="w-10 h-10 text-amber-600/40 mx-auto" />
            <div className="space-y-1">
              <h4 className="font-serif text-stone-300 text-sm font-semibold">No Matching Answers</h4>
              <p className="text-xs text-stone-500">We couldn't find an answer matching your query. Please call us directly at +92-21-34689001 for immediate assistance.</p>
            </div>
          </div>
        )}

        {/* General Policy note */}
        <div className="p-6 rounded-md border border-amber-950/15 bg-amber-950/5 flex items-start space-x-4">
          <FileText className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-serif text-stone-100 text-xs font-semibold block">Need detailed Terms or Refund outlines?</span>
            <p className="text-stone-400 text-[11px] leading-relaxed">
              We maintain transparent, uncompromised policies. Check out our dedicated <strong>Policies Tab</strong> at the top of the menu to read complete clauses regarding our 24-hour Cancellation Policy, 100% Client Satisfaction Refund Policy, and Cookie consents.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
