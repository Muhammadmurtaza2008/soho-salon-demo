import React, { useState } from 'react';
import { Shield, Eye, RefreshCcw, CalendarX, Database, HelpCircle } from 'lucide-react';

export default function Policies() {
  const [activeTab, setActiveTab] = useState<'privacy' | 'terms' | 'refund' | 'cancellation' | 'cookie'>('privacy');

  const tabs = [
    { id: 'privacy', label: 'Privacy Policy', icon: Eye },
    { id: 'terms', label: 'Terms & Conditions', icon: Shield },
    { id: 'refund', label: 'Refund Policy', icon: RefreshCcw },
    { id: 'cancellation', label: 'Cancellation Policy', icon: CalendarX },
    { id: 'cookie', label: 'Cookie Policy', icon: Database }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'privacy':
        return (
          <div className="space-y-6 text-stone-300 text-xs sm:text-sm font-light leading-relaxed tracking-wide">
            <h3 className="font-serif text-xl text-stone-100 font-semibold border-b border-stone-850 pb-3">SOHO Client Privacy Protocol</h3>
            <p>
              At SOHO Salon & Spa – Johar, your trust and privacy are fundamental to our luxury operations. This policy explains how we collect, store, and shield your personal coordinates (such as name, contact numbers, email, skin evaluation reports, and booking history) when you register via our Booking Wizard or submit inquiries.
            </p>
            <h4 className="font-serif text-amber-500 font-medium text-sm">1. Secure Ledger Protection</h4>
            <p>
              We implement industry-standard secure socket layers (SSL) and administrative encryption databases to safeguard your records. Your skin dermo-evaluation results are treated with clinical confidentiality and are only accessible by our certified Skincare Expert, Dr. Alisha Razvi, to personalize your facial formulations.
            </p>
            <h4 className="font-serif text-amber-500 font-medium text-sm">2. Third-Party Restrictions</h4>
            <p>
              We enforce a strict zero-sharing covenant. SOHO Salon Johar does not sell, lease, or distribute your email addresses or telephone contact numbers to external advertisers or brokers. All communications are strictly self-contained and focused on scheduling confirmations, membership invitations, or gift voucher validations.
            </p>
          </div>
        );
      case 'terms':
        return (
          <div className="space-y-6 text-stone-300 text-xs sm:text-sm font-light leading-relaxed tracking-wide">
            <h3 className="font-serif text-xl text-stone-100 font-semibold border-b border-stone-850 pb-3">Sovereign Terms of Service</h3>
            <p>
              By accessing SOHO Salon & Spa – Johar’s booking wizard or walking into our physical salon opposite Millennium Mall Karachi, you agree to comply with our general operational bylaws.
            </p>
            <h4 className="font-serif text-amber-500 font-medium text-sm">1. Accurate Consultations</h4>
            <p>
              We require guests to disclose any prior chemical skin peel treatments, scalp sensitivities, active dermatological disorders, or product allergies during their initial consultation. This ensures that our certified colorists and aestheticians formulate treatments safely. SOHO is not liable for adverse reactions stemming from non-disclosure of medical histories.
            </p>
            <h4 className="font-serif text-amber-500 font-medium text-sm">2. Elite Facilities Use</h4>
            <p>
              To maintain our serene and peaceful spa atmosphere, we kindly request that guests silence their mobile devices when entering our private massage chambers or soundproof facial suites. Photography is prohibited inside the private lockers or gender-segregated changing rooms for guest safety and privacy.
            </p>
          </div>
        );
      case 'refund':
        return (
          <div className="space-y-6 text-stone-300 text-xs sm:text-sm font-light leading-relaxed tracking-wide">
            <h3 className="font-serif text-xl text-stone-100 font-semibold border-b border-stone-850 pb-3">Guest-First Refund Covenant</h3>
            <p>
              Our customer-first philosophy is our absolute guarantee. SOHO Salon & Spa – Johar takes pride in the exquisite craftsmanship of our professional stylists and therapists. If any styling or restorative service falls short of your expectations, we are fully committed to resolving it.
            </p>
            <h4 className="font-serif text-amber-500 font-medium text-sm">1. Artistic Adjustments</h4>
            <p>
              If your haircut, coloring gradient, or styling blow-dry requires refinement, notify us within 72 hours. We will schedule a priority correction appointment with our Senior Hair Stylist Yousuf Ali, or the specialist of your choice, to perfect your style completely free of charge.
            </p>
            <h4 className="font-serif text-amber-500 font-medium text-sm">2. Refund Allocations</h4>
            <p>
              For memberships, cosmetic purchases, or gift vouchers, refunds are assessed on a case-by-case basis. Gift vouchers are non-redeemable for cash, but may be exchanged for alternative salon treatments or transferred to another recipient upon request.
            </p>
          </div>
        );
      case 'cancellation':
        return (
          <div className="space-y-6 text-stone-300 text-xs sm:text-sm font-light leading-relaxed tracking-wide">
            <h3 className="font-serif text-xl text-stone-100 font-semibold border-b border-stone-850 pb-3">24-Hour Cancellation Protocol</h3>
            <p>
              Because SOHO is a premier, high-demand salon, our stylists and spa therapists dedicate specific blocks of time exclusively to you. Managing schedules efficiently allows us to serve all our valued guests on our waiting lists fairly.
            </p>
            <h4 className="font-serif text-amber-500 font-medium text-sm">1. Advanced Notification</h4>
            <p>
              We kindly request that you cancel or reschedule your appointments at least 24 hours prior to your slot. This can be done easily online through your booking dashboard, or by calling our guest concierge desk at +92-21-34689001.
            </p>
            <h4 className="font-serif text-amber-500 font-medium text-sm">2. Late Cancellations</h4>
            <p>
              Cancellations or no-shows made with less than 24 hours notice may result in a 20% late fee on your next booking. For bridal packages, since multiple master artisans are reserved simultaneously, cancellations require a 5-day advance notification to avoid a 15% booking fee retention.
            </p>
          </div>
        );
      case 'cookie':
        return (
          <div className="space-y-6 text-stone-300 text-xs sm:text-sm font-light leading-relaxed tracking-wide">
            <h3 className="font-serif text-xl text-stone-100 font-semibold border-b border-stone-850 pb-3">SOHO Client Cookie Consent</h3>
            <p>
              SOHO Salon & Spa – Johar uses lightweight cookies and local client-side storage solutions to elevate your digital browsing experience on our customer portal.
            </p>
            <h4 className="font-serif text-amber-500 font-medium text-sm">1. Purpose of Cookies</h4>
            <p>
              These cookies help our booking wizard remember your preferred services, selected styling specialists, and booking dates between sessions. It ensures that your data remains secure, and avoids having to re-enter information should you refresh your browser window.
            </p>
            <h4 className="font-serif text-amber-500 font-medium text-sm">2. Managing Cookies</h4>
            <p>
              Our cookies do not track your activity across other websites or transmit personal files from your computer. You can choose to disable cookies in your web browser settings, although some features of our interactive Booking Wizard or Gift Voucher Designer may not operate as intended without active cookies.
            </p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section className="bg-stone-950 py-24 px-4 sm:px-6 lg:px-8 border-b border-amber-900/10" id="policies-soho">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-amber-500 text-xs font-bold tracking-[0.2em] uppercase">Sovereign Charters</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-stone-100 tracking-tight">
            Our Elite Guidelines & Policies
          </h2>
          <p className="text-stone-400 text-xs sm:text-sm leading-relaxed">
            Read our detailed, uncompromised policies outlining dermo-data privacy protection, booking bylaws, and satisfaction refund covenants for SOHO Johar.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-3 px-4 rounded-sm border text-[10px] sm:text-xs uppercase tracking-widest font-bold transition-all flex flex-col items-center justify-center space-y-2 text-center ${
                  activeTab === tab.id
                    ? 'bg-amber-950/40 border-amber-500 text-amber-400 shadow-md'
                    : 'bg-stone-900 border-stone-850 text-stone-400 hover:text-stone-200'
                }`}
              >
                <Icon className="w-4 h-4 text-amber-500/80" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Box */}
        <div className="p-8 sm:p-10 rounded-lg border border-stone-800 bg-stone-900/30 shadow-xl min-h-[300px]">
          {renderContent()}
        </div>

      </div>
    </section>
  );
}
