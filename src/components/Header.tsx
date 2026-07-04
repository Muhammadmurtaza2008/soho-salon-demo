import React, { useState } from 'react';
import { Menu, X, Calendar, PhoneCall, Sparkles, ShieldCheck, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onBookClick: () => void;
  systemState: 'live' | 'maintenance' | 'coming-soon';
  setSystemState: (state: 'live' | 'maintenance' | 'coming-soon') => void;
}

export default function Header({ activeTab, setActiveTab, onBookClick, systemState, setSystemState }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);

  const mainNavItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services & Pricing' },
    { id: 'bridal', label: 'Royal Bridal' },
    { id: 'team', label: 'Our Experts' },
  ];

  const dropdownNavItems = [
    { id: 'blog', label: 'Beauty Blog', desc: 'Expert dermo-skincare and professional hair care secrets.' },
    { id: 'faq', label: 'FAQs', desc: 'Answers regarding bookings, sterilizations, and bridal suites.' },
    { id: 'membership', label: 'Memberships & Vouchers', desc: 'Prestige VIP cards and custom digital gift certificates.' },
    { id: 'policies', label: 'Our Policies', desc: 'Transparency charters, cancellation protocols, and refund rules.' },
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setIsOpen(false);
    if (systemState !== 'live') {
      setSystemState('live');
    }
  };

  const isAnyDropdownActive = dropdownNavItems.some(item => item.id === activeTab) && systemState === 'live';

  return (
    <header className="sticky top-0 z-50 bg-stone-950/95 backdrop-blur-md border-b border-amber-900/20" id="soho-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 cursor-pointer flex items-center space-x-2" onClick={() => handleNavClick('home')}>
            <div className="relative flex items-center justify-center w-10 h-10 rounded-full border border-amber-600 bg-stone-900">
              <span className="font-serif text-lg font-bold text-amber-500 tracking-widest">S</span>
              <div className="absolute -inset-0.5 rounded-full bg-amber-500/10 blur-xs animate-pulse"></div>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl tracking-widest text-stone-100 font-medium">SOHO</span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-amber-500 font-semibold">Salon & Spa</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-1">
            {mainNavItems.map((item) => {
              const isActive = activeTab === item.id && systemState === 'live';
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-3 py-2 text-xs uppercase tracking-wider font-medium transition-colors rounded-xs ${
                    isActive ? 'text-amber-400' : 'text-stone-300 hover:text-amber-200'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-2 right-2 h-0.5 bg-amber-500"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}

            {/* Sections Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className={`relative px-3 py-2 text-xs uppercase tracking-wider font-medium transition-colors rounded-xs flex items-center space-x-1 ${
                  isAnyDropdownActive ? 'text-amber-400' : 'text-stone-300 hover:text-amber-200'
                }`}
              >
                <span>Sections</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180 text-amber-400' : 'text-stone-400'}`} />
                {isAnyDropdownActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-2 right-2 h-0.5 bg-amber-500"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>

              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-1 w-80 bg-stone-900 border border-stone-800 rounded-sm shadow-xl p-3 z-50 text-left"
                  >
                    <div className="grid gap-1">
                      {dropdownNavItems.map((item) => {
                        const isSubActive = activeTab === item.id && systemState === 'live';
                        return (
                          <button
                            key={item.id}
                            onClick={() => {
                              handleNavClick(item.id);
                              setIsDropdownOpen(false);
                            }}
                            className={`w-full text-left p-2.5 rounded-sm transition-colors group flex flex-col ${
                              isSubActive ? 'bg-amber-950/20 text-amber-400' : 'hover:bg-stone-850/60 text-stone-300 hover:text-amber-200'
                            }`}
                          >
                            <span className={`font-serif text-xs font-bold ${isSubActive ? 'text-amber-400' : 'text-stone-100 group-hover:text-amber-400'} transition-colors`}>
                              {item.label}
                            </span>
                            <span className="text-[10px] text-stone-500 leading-normal mt-0.5">
                              {item.desc}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Call-to-Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="https://wa.me/923337646764"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 text-xs text-stone-300 hover:text-amber-400 tracking-wider font-semibold transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 text-amber-500" />
              <span>+92 333 7646764</span>
            </a>
            <button
              onClick={onBookClick}
              className="px-5 py-2.5 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-stone-950 text-xs font-semibold tracking-widest uppercase rounded-sm shadow-md shadow-amber-950/40 transition-all flex items-center space-x-1.5 active:scale-95"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="xl:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-stone-400 hover:text-amber-500 hover:bg-stone-900 transition-colors focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden bg-stone-950 border-t border-amber-900/20 overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-1 sm:px-6">
              {mainNavItems.map((item) => {
                const isActive = activeTab === item.id && systemState === 'live';
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`block w-full text-left px-3 py-3 rounded-md text-sm tracking-widest uppercase font-medium transition-all ${
                      isActive
                        ? 'bg-amber-950/30 text-amber-400 border-l-2 border-amber-500'
                        : 'text-stone-300 hover:bg-stone-900 hover:text-amber-200'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              {/* Mobile Sections Collapsible Accordion */}
              <div className="space-y-1">
                <button
                  onClick={() => setIsMobileDropdownOpen(!isMobileDropdownOpen)}
                  className={`flex items-center justify-between w-full px-3 py-3 rounded-md text-sm tracking-widest uppercase font-medium transition-all ${
                    isAnyDropdownActive 
                      ? 'bg-amber-950/10 text-amber-400 border-l-2 border-amber-500' 
                      : 'text-stone-300 hover:bg-stone-900 hover:text-amber-200'
                  }`}
                >
                  <span>More Sections</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isMobileDropdownOpen ? 'rotate-180 text-amber-400' : 'text-stone-400'}`} />
                </button>

                <AnimatePresence>
                  {isMobileDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pl-4 space-y-1 overflow-hidden"
                    >
                      {dropdownNavItems.map((item) => {
                        const isSubActive = activeTab === item.id && systemState === 'live';
                        return (
                          <button
                            key={item.id}
                            onClick={() => {
                              handleNavClick(item.id);
                              setIsOpen(false);
                            }}
                            className={`block w-full text-left px-3 py-2.5 rounded-md text-xs tracking-wider uppercase font-medium transition-all ${
                              isSubActive
                                ? 'text-amber-400 font-semibold'
                                : 'text-stone-400 hover:text-amber-200'
                            }`}
                          >
                            • {item.label}
                          </button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="pt-4 border-t border-stone-800 space-y-3">
                <a
                  href="https://wa.me/923337646764"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-3 py-2 text-stone-300 hover:text-amber-400 text-sm tracking-wider transition-colors"
                >
                  <PhoneCall className="w-4 h-4 text-amber-500" />
                  <span>Call or WhatsApp: +92 333 7646764</span>
                </a>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onBookClick();
                  }}
                  className="w-full py-3 bg-gradient-to-r from-amber-600 to-amber-700 text-stone-950 text-xs font-bold tracking-widest uppercase rounded-sm shadow-md transition-all flex items-center justify-center space-x-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Appointment Now</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
