import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Team from './components/Team';
import Pricing from './components/Pricing';
import MembershipAndVoucher from './components/MembershipAndVoucher';
import Blog from './components/Blog';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Policies from './components/Policies';
import ErrorPages from './components/ErrorPages';
import BookingWizard from './components/BookingWizard';
import { Sparkles, Heart, Shield, Settings, Eye, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [systemState, setSystemState] = useState<'live' | 'maintenance' | 'coming-soon' | '404'>('live');
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);

  // Newsletter states
  const [newsletterEmail, setNewsletterEmail] = useState<string>('');
  const [newsletterSuccess, setNewsletterSuccess] = useState<boolean>(false);

  const handleBookOpen = (serviceId?: string) => {
    setPreselectedService(serviceId);
    setIsBookingOpen(true);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSuccess(true);
    setTimeout(() => {
      setNewsletterSuccess(false);
      setNewsletterEmail('');
    }, 5000);
  };

  const handleBackToLiveHome = () => {
    setSystemState('live');
    setActiveTab('home');
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col font-sans select-none selection:bg-amber-500 selection:text-stone-950">
      
      {/* HEADER SECTION */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onBookClick={() => handleBookOpen()}
        systemState={systemState === '404' ? 'live' : systemState as any}
        setSystemState={(state) => setSystemState(state as any)}
      />

      {/* MAIN LAYOUT GATEKEEPER (Handles Live vs Error States) */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {systemState !== 'live' ? (
            <motion.div
              key={systemState}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <ErrorPages
                type={systemState === '404' ? '404' : systemState}
                onBackHome={handleBackToLiveHome}
              />
            </motion.div>
          ) : (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Tab: HOME (Unified premium scroll layout) */}
              {activeTab === 'home' && (
                <>
                  <Hero
                    onBookClick={() => handleBookOpen()}
                    onExploreClick={() => setActiveTab('services')}
                    onContactClick={() => setActiveTab('faq')}
                  />
                  <About />
                  <Testimonials />
                  
                  {/* Quick Team Teaser */}
                  <div className="bg-stone-900 py-16 border-b border-amber-900/10 text-center space-y-6">
                    <div className="max-w-2xl mx-auto space-y-2 px-4">
                      <span className="text-amber-500 text-xs font-bold tracking-[0.2em] uppercase">The SOHO Artisans</span>
                      <h3 className="font-serif text-3xl text-stone-100 leading-snug">Meet Our London-Trained Beauty Experts</h3>
                      <p className="text-stone-400 text-xs sm:text-sm">
                        Experience the difference of true mastercraft. Our 7 specific experts bring Vidal Sassoon precision cutting, certified aesthetic Hydrafacials, and HD Airbrush bridal makeup directly to Gulistan-e-Johar.
                      </p>
                      <div className="pt-4">
                        <button
                          onClick={() => setActiveTab('team')}
                          className="px-6 py-2.5 bg-stone-950 border border-stone-850 hover:border-amber-500/20 text-stone-300 hover:text-amber-400 text-xs tracking-widest font-bold uppercase rounded-sm transition-all shadow-md"
                        >
                          View Experts Biographies
                        </button>
                      </div>
                    </div>
                  </div>

                  <Contact />
                </>
              )}

              {/* Tab: SERVICES & PRICING */}
              {activeTab === 'services' && (
                <>
                  <Services onBookClick={handleBookOpen} />
                  <Pricing onBookClick={handleBookOpen} />
                </>
              )}

              {/* Tab: ROYAL BRIDAL */}
              {activeTab === 'bridal' && (
                <div className="space-y-0">
                  {/* Hero Bridal Section */}
                  <div className="relative bg-stone-950 py-24 px-4 sm:px-6 lg:px-8 border-b border-amber-900/10 overflow-hidden">
                    <div className="absolute inset-0">
                      <img
                        src="https://images.unsplash.com/photo-1594744803329-e58b31de215f?auto=format&fit=crop&q=80&w=1920"
                        alt="SOHO Royal Bridal Makeup studio atmosphere"
                        className="w-full h-full object-cover opacity-15 filter blur-xs"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-stone-950/80"></div>
                    </div>

                    <div className="relative max-w-4xl mx-auto text-center space-y-6 z-10">
                      <span className="text-amber-500 text-xs font-bold tracking-[0.2em] uppercase">Elite Bridal Salon Karachi</span>
                      <h2 className="font-serif text-4xl sm:text-5xl text-stone-100 leading-tight">
                        Signature Royal Bridal Transformations
                      </h2>
                      <p className="text-stone-300 text-sm sm:text-base leading-relaxed tracking-wide max-w-2xl mx-auto">
                        Your wedding is a lifetime memory, and your beauty is our master canvas. Led by celebrity-certified artist <strong>Amara Siddiqui</strong>, SOHO’s bridal team delivers waterproof, 18-hour HD Airbrush makeup, majestic veil settings, and pre-wedding skin preparation protocols tailored for your biology.
                      </p>
                      
                      <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
                        <button
                          onClick={() => handleBookOpen('bridal-makeover')}
                          className="px-8 py-3.5 bg-gradient-to-r from-amber-500 to-amber-700 text-stone-950 text-xs font-bold tracking-widest uppercase rounded-sm shadow-md hover:from-amber-400 hover:to-amber-500 transition-all flex items-center justify-center space-x-2"
                        >
                          <Sparkles className="w-4 h-4" />
                          <span>Reserve Your Bridal Transformation</span>
                        </button>
                        <a
                          href="https://wa.me/923337646764"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-8 py-3.5 bg-stone-900 border border-stone-850 text-stone-300 hover:text-amber-400 text-xs tracking-widest font-bold uppercase rounded-sm transition-all flex items-center justify-center space-x-1.5"
                        >
                          <span>WhatsApp Bridal Concierge</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Bridal Packages Teaser & Services */}
                  <div className="bg-stone-900 py-16 px-4">
                    <div className="max-w-4xl mx-auto space-y-12">
                      <div className="p-8 rounded-lg border border-amber-500/20 bg-stone-950/60 shadow-xl space-y-6 text-left">
                        <div className="flex justify-between items-center border-b border-stone-850 pb-4">
                          <h3 className="font-serif text-2xl text-stone-100 font-semibold">SOHO Royal Bridal Package</h3>
                          <span className="font-serif text-2xl text-amber-500 font-bold">PKR 75,000</span>
                        </div>
                        <p className="text-stone-300 text-xs sm:text-sm leading-relaxed tracking-wide">
                          Our signature, fully integrated pre-bridal and wedding day package. Designed to provide comprehensive dermo-facial purification, professional paraffin nail art, and elite HD airbrush cosmetic styling in a private, soundproof VIP bridal suite.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-stone-400 pt-2">
                          <div className="flex items-center space-x-2">&bull; HD Airbrush Wedding Day Makeup</div>
                          <div className="flex items-center space-x-2">&bull; Free Imperial Gold & Caviar Facial</div>
                          <div className="flex items-center space-x-2">&bull; Luxury Paraffin Manicure & Pedicure</div>
                          <div className="flex items-center space-x-2">&bull; Custom Pretrial & Skin Analysis</div>
                          <div className="flex items-center space-x-2">&bull; Royal Jewelry & Dupatta Draping</div>
                          <div className="flex items-center space-x-2">&bull; Private Bridal Suite Sanctuary</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Testimonials />
                </div>
              )}

              {/* Tab: OUR EXPERTS */}
              {activeTab === 'team' && <Team />}

              {/* Tab: BEAUTY BLOG */}
              {activeTab === 'blog' && <Blog />}

              {/* Tab: FAQ */}
              {activeTab === 'faq' && <FAQ />}

              {/* Tab: MEMBERSHIP & VOUCHERS */}
              {activeTab === 'membership' && <MembershipAndVoucher />}

              {/* Tab: POLICIES */}
              {activeTab === 'policies' && <Policies />}
            </motion.div>
          )}
        </AnimatePresence>
      </main>



      {/* PRIMARY FOOTER */}
      <footer className="bg-[#FAF5EF] py-12 px-4 sm:px-6 lg:px-8 border-t border-black/10 text-black" id="soho-footer">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Col 1: Logo & statement */}
          <div className="md:col-span-5 space-y-4 text-left">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={handleBackToLiveHome}>
              <div className="relative flex items-center justify-center w-10 h-10 rounded-full border border-black/20 bg-black/10">
                <span className="font-sans text-lg font-extrabold text-black tracking-widest">S</span>
              </div>
              <div className="flex flex-col">
                <span className="font-sans text-xl tracking-widest text-black font-extrabold">SOHO</span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-black/80 font-extrabold">Salon & Spa</span>
              </div>
            </div>
            <p className="text-black font-bold text-xs sm:text-sm leading-relaxed">
              SOHO Salon & Spa – Johar is the undisputed destination for exquisite hair, clinical skin dermo-rejuvenation, and therapeutic body reset sessions in Gulistan-e-Johar, Karachi. Located on Johar Hill Road, we have combined London-trained stylists, award-winning makeup artists, and clinical aesthetics under a sanctuary of uncompromised medical-grade hygiene.
            </p>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-3 space-y-4 text-left md:pl-8">
            <h4 className="font-sans text-black text-xs uppercase tracking-widest font-extrabold border-b border-black/25 pb-2">Salon Sanctuary</h4>
            <div className="grid grid-cols-2 gap-2 text-xs text-black/90 font-bold">
              <button onClick={() => setActiveTab('home')} className="text-left hover:underline transition-colors">Home</button>
              <button onClick={() => setActiveTab('services')} className="text-left hover:underline transition-colors">Services</button>
              <button onClick={() => setActiveTab('bridal')} className="text-left hover:underline transition-colors">Bridal</button>
              <button onClick={() => setActiveTab('team')} className="text-left hover:underline transition-colors">Experts</button>
              <button onClick={() => setActiveTab('blog')} className="text-left hover:underline transition-colors">Blog</button>
              <button onClick={() => setActiveTab('faq')} className="text-left hover:underline transition-colors">FAQs</button>
              <button onClick={() => setActiveTab('membership')} className="text-left hover:underline transition-colors">Tokens</button>
            </div>
          </div>

          {/* Col 3: Coordinates list */}
          <div className="md:col-span-4 space-y-4 text-left">
            <h4 className="font-sans text-black text-xs uppercase tracking-widest font-extrabold border-b border-black/25 pb-2">Our Coordinates</h4>
            <div className="text-xs text-black font-bold space-y-2 leading-relaxed">
              <p>W4CJ+WXW, Johar Hill Rd, Block 3 Block 14 Gulistan-e-Johar, Karachi, Pakistan</p>
              <p>Conveniently located near Johar Hill.</p>
              <p className="text-black font-extrabold pt-1">
                Call Desk: <a href="tel:+922134689001" className="hover:underline">+92 (21) 34689001</a>
              </p>
              <p className="text-black font-extrabold">
                WhatsApp: <a href="https://wa.me/923337646764" target="_blank" rel="noopener noreferrer" className="hover:underline">+92 (333) 7646764</a>
              </p>
            </div>
          </div>
        </div>

        {/* Legal Row */}
        <div className="max-w-7xl mx-auto pt-8 mt-8 border-t border-black/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-black/70 font-bold">
          <p>&copy; 2026 SOHO Salon & Spa - Johar. All Sovereign Rights Reserved. Crafted with uncompromised precision.</p>
          <div className="flex space-x-4">
            <button onClick={() => setActiveTab('policies')} className="hover:underline transition-colors">Privacy Policy</button>
            <span>&bull;</span>
            <button onClick={() => setActiveTab('policies')} className="hover:underline transition-colors">Terms of Service</button>
            <span>&bull;</span>
            <button onClick={() => setActiveTab('policies')} className="hover:underline transition-colors">Refund Covenant</button>
          </div>
        </div>
      </footer>

      {/* IMMERSIVE STEP-BY-STEP BOOKING WIZARD */}
      <AnimatePresence>
        {isBookingOpen && (
          <BookingWizard
            preselectedServiceId={preselectedService}
            onClose={() => setIsBookingOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* FLOATING WHATSAPP BUTTON FOR INSTANT BOOKINGS */}
      <div className="fixed bottom-6 right-6 z-50 group flex flex-col items-end">
        <span className="mb-2 px-3 py-1 bg-stone-900 border border-emerald-500/30 text-emerald-400 text-[10px] font-semibold tracking-wider uppercase rounded-full shadow-lg opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 pointer-events-none">
          Book on WhatsApp
        </span>
        <a
          href="https://wa.me/923337646764?text=Hi%20SOHO%20Salon,%20I%20would%20like%20to%20book%20an%20appointment."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact SOHO Salon on WhatsApp"
          className="relative flex items-center justify-center w-14 h-14 bg-emerald-600 hover:bg-emerald-500 text-stone-950 rounded-full shadow-lg shadow-emerald-950/40 hover:shadow-emerald-500/20 transition-all duration-300 hover:scale-110 active:scale-95"
        >
          {/* Subtle Outer Pulse Ring */}
          <span className="absolute inset-0 rounded-full bg-emerald-500/40 animate-ping opacity-60"></span>
          
          {/* Authentic WhatsApp SVG */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-7 h-7 relative z-10 text-white"
          >
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.863-9.864.001-2.637-1.019-5.115-2.873-6.97C16.556 1.916 14.084.893 11.996.893c-5.44 0-9.866 4.421-9.869 9.866-.001 1.77.461 3.5 1.341 5.013l-.974 3.559 3.64-.955zm11.224-4.57c-.29-.145-1.713-.846-1.978-.941-.264-.096-.457-.145-.648.145-.191.29-.739.941-.906 1.134-.167.19-.335.215-.625.07-2.902-1.454-3.8-2.227-4.582-3.568-.19-.327-.019-.504.126-.65.132-.132.29-.34.436-.51.145-.17.19-.29.288-.485.097-.194.048-.364-.025-.51-.072-.145-.648-1.56-.888-2.137-.233-.562-.49-.485-.648-.485-.167 0-.36-.024-.553-.024s-.507.072-.77.364c-.265.29-1.012.988-1.012 2.41 0 1.42 1.034 2.793 1.179 2.988.146.195 2.037 3.113 4.933 4.364.688.297 1.225.474 1.645.607.69.22 1.32.19 1.816.116.554-.082 1.713-.699 1.954-1.376.241-.676.241-1.256.17-1.377-.07-.121-.264-.194-.555-.34z" />
          </svg>
        </a>
      </div>

    </div>
  );
}
