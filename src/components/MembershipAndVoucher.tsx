import React, { useState } from 'react';
import { Award, ShieldAlert, Check, Gift, ShoppingBag, CreditCard, Sparkles, MessageCircle, MessageSquare } from 'lucide-react';
import { membershipTiers } from '../data';
import { motion, AnimatePresence } from 'motion/react';

export default function MembershipAndVoucher() {
  // Gift Voucher Customizer State
  const [voucherValue, setVoucherValue] = useState<number>(10000);
  const [senderName, setSenderName] = useState<string>('');
  const [recipientName, setRecipientName] = useState<string>('');
  const [customMessage, setCustomMessage] = useState<string>('Wishing you a day of pure relaxation and beauty at SOHO.');
  const [selectedTheme, setSelectedTheme] = useState<'gold' | 'rose' | 'emerald' | 'platinum'>('gold');
  const [purchaseSuccess, setPurchaseSuccess] = useState<boolean>(false);

  const themeClasses = {
    gold: {
      cardBg: 'bg-gradient-to-br from-stone-900 via-stone-900 to-amber-950',
      border: 'border-amber-500/40',
      badge: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
      accent: 'text-amber-500'
    },
    rose: {
      cardBg: 'bg-gradient-to-br from-stone-900 via-stone-900 to-rose-950',
      border: 'border-rose-500/40',
      badge: 'bg-rose-500/10 text-rose-400 border border-rose-500/20',
      accent: 'text-rose-400'
    },
    emerald: {
      cardBg: 'bg-gradient-to-br from-stone-900 via-stone-900 to-emerald-950',
      border: 'border-emerald-500/40',
      badge: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
      accent: 'text-emerald-400'
    },
    platinum: {
      cardBg: 'bg-gradient-to-br from-stone-900 via-stone-900 to-zinc-800',
      border: 'border-zinc-400/40',
      badge: 'bg-zinc-400/10 text-zinc-300 border border-zinc-400/20',
      accent: 'text-zinc-300'
    }
  };

  const handleVoucherPurchase = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName || !recipientName) return;
    setPurchaseSuccess(true);
    setTimeout(() => {
      setPurchaseSuccess(false);
      setSenderName('');
      setRecipientName('');
    }, 6000);
  };

  return (
    <section className="bg-stone-950 py-24 px-4 sm:px-6 lg:px-8 border-b border-amber-900/10" id="membership-soho">
      <div className="max-w-7xl mx-auto space-y-24">
        
        {/* MEMBERSHIP SECTION */}
        <div className="space-y-12">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-amber-500 text-xs font-bold tracking-[0.2em] uppercase">Sovereign Alliance</span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-stone-100 tracking-tight">
              The SOHO Guild Memberships
            </h2>
            <p className="text-stone-400 text-xs sm:text-sm leading-relaxed">
              Unlock the highest tier of prestige beauty. Our exclusive monthly memberships provide continuous dermo-care treatments, high-end blowouts, private suites, and flat loyalty savings across Karachi.
            </p>
          </div>

          {/* Memberships Cards & Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Membership Tiers Cards */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              {membershipTiers.map((tier) => (
                <div
                  key={tier.id}
                  className="rounded-lg border border-stone-850 bg-stone-900/30 p-8 flex flex-col justify-between space-y-6 hover:border-amber-500/20 transition-all shadow-xl"
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <h3 className="font-serif text-2xl text-stone-100 font-medium">{tier.name}</h3>
                      <Award className="w-6 h-6 text-amber-500" />
                    </div>
                    
                    <div className="flex items-baseline space-x-1">
                      <span className="font-serif text-3xl text-amber-500 font-bold tracking-tight">{tier.price}</span>
                      <span className="text-stone-500 text-xs uppercase tracking-wider font-semibold">/ {tier.billing}</span>
                    </div>

                    <div className="pt-4 border-t border-stone-850 space-y-3">
                      <span className="text-[10px] uppercase tracking-wider text-amber-500 font-bold">Privileges & Benefits:</span>
                      <div className="space-y-2.5">
                        {tier.benefits.map((benefit, bIdx) => (
                          <div key={bIdx} className="flex items-start space-x-2.5 text-stone-300 text-xs sm:text-sm">
                            <Check className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                            <span className="leading-relaxed">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <a
                    href={`https://wa.me/923337646764?text=Hi%20SOHO%20Salon,%20I%20am%20interested%20in%20joining%20the%20${encodeURIComponent(tier.name)}%20membership.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 bg-stone-900 border border-amber-500/20 text-amber-500 hover:bg-amber-600 hover:text-stone-950 text-xs font-bold tracking-widest uppercase rounded-sm transition-all shadow-md active:scale-95 flex items-center justify-center space-x-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Select {tier.name} Tier</span>
                  </a>
                </div>
              ))}
            </div>

            {/* Loyalty Registration Panel / WhatsApp Booking Card */}
            <div className="lg:col-span-4 rounded-lg border border-emerald-500/20 bg-stone-900 p-8 shadow-2xl space-y-6">
              <div className="space-y-2 text-left">
                <span className="text-[9px] uppercase tracking-[0.25em] text-emerald-400 font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  CONCIERGE HOTLINE
                </span>
                <h3 className="font-serif text-xl text-stone-100 font-medium">Instant WhatsApp Booking</h3>
                <p className="text-xs text-stone-400 leading-relaxed">
                  Skip the registration forms. Connect directly with our SOHO Johar Guest Concierge on WhatsApp to instantly secure your prestige styling session, bridal trials, or custom membership cards.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href="https://wa.me/923337646764"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-stone-950 text-xs font-bold tracking-widest uppercase rounded-sm shadow-md shadow-emerald-950/40 transition-all flex items-center justify-center space-x-2 active:scale-95"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  <span>Connect via WhatsApp</span>
                </a>
              </div>

              <div className="text-center pt-2">
                <span className="text-[10px] text-emerald-400/80 font-medium tracking-wide">
                  ⚡ Average response time: &lt; 5 minutes
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* GIFT VOUCHER SECTION */}
        <div className="space-y-12 border-t border-stone-900 pt-24" id="gift-voucher-soho">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-amber-500 text-xs font-bold tracking-[0.2em] uppercase">Sovereign Tokens</span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-stone-100 tracking-tight">
              Prestige Gift Vouchers
            </h2>
            <p className="text-stone-400 text-xs sm:text-sm leading-relaxed">
              Give the ultimate gift of uncompromised beauty and physical recovery. Customize and issue SOHO premium beauty gift cards for friends, colleagues, and family, redeemable at SOHO Johar.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Voucher Customization Controls */}
            <div className="lg:col-span-5 rounded-lg border border-stone-850 bg-stone-900/40 p-8 shadow-xl space-y-6">
              <div className="space-y-1.5">
                <span className="text-[9px] uppercase tracking-[0.25em] text-amber-500 font-bold">Token Designer</span>
                <h3 className="font-serif text-xl text-stone-100">Bespoke Voucher Creator</h3>
                <p className="text-xs text-stone-400 leading-relaxed">
                  Select your theme, specify the luxurious monetary value, and enter the recipient details below to preview your premium visual token.
                </p>
              </div>

              <form onSubmit={handleVoucherPurchase} className="space-y-4">
                {/* Theme Selector */}
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold block">Select Aesthetic Theme:</span>
                  <div className="grid grid-cols-4 gap-2">
                    {Object.keys(themeClasses).map((t) => (
                      <button
                        type="button"
                        key={t}
                        onClick={() => setSelectedTheme(t as any)}
                        className={`py-2 text-[10px] uppercase tracking-wider border rounded-sm font-semibold transition-all ${
                          selectedTheme === t
                            ? 'bg-amber-950/40 border-amber-500 text-amber-400'
                            : 'bg-stone-950 border-stone-900 text-stone-400 hover:text-stone-200'
                        }`}
                      >
                        {t === 'rose' ? 'Rose Gold' : t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Value Selector */}
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold block">Voucher Value (PKR):</span>
                  <div className="grid grid-cols-4 gap-2">
                    {[5000, 10000, 20000, 50000].map((val) => (
                      <button
                        type="button"
                        key={val}
                        onClick={() => setVoucherValue(val)}
                        className={`py-2 text-xs font-semibold border rounded-sm transition-all ${
                          voucherValue === val
                            ? 'bg-amber-600 border-amber-500 text-stone-950'
                            : 'bg-stone-950 border-stone-900 text-stone-300 hover:text-stone-100'
                        }`}
                      >
                        {val.toLocaleString()}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Names */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold block">From (Your Name):</label>
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-stone-200 bg-stone-950 border border-stone-800 rounded-sm focus:outline-none focus:border-amber-500 text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold block">To (Recipient Name):</label>
                    <input
                      type="text"
                      required
                      placeholder="Recipient Full Name"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-stone-200 bg-stone-950 border border-stone-800 rounded-sm focus:outline-none focus:border-amber-500 text-xs"
                    />
                  </div>
                </div>

                {/* Note */}
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold block">Personal Note:</label>
                  <textarea
                    rows={2}
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-stone-200 bg-stone-950 border border-stone-800 rounded-sm focus:outline-none focus:border-amber-500 text-xs resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-700 text-stone-950 text-xs font-bold tracking-widest uppercase rounded-sm shadow-md shadow-amber-950/40 hover:from-amber-400 hover:to-amber-500 transition-all flex items-center justify-center space-x-2"
                >
                  <Gift className="w-4 h-4" />
                  <span>Generate & Buy Gift Voucher</span>
                </button>
              </form>
            </div>

            {/* Voucher Visual Live Preview */}
            <div className="lg:col-span-7 flex flex-col justify-center items-center space-y-6">
              <span className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">Real-Time Visual Voucher Preview</span>
              
              <div
                className={`w-full max-w-lg aspect-[1.8/1] rounded-xl border p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden ${themeClasses[selectedTheme].cardBg} ${themeClasses[selectedTheme].border}`}
              >
                {/* Visual patterns */}
                <div className="absolute right-0 top-0 w-48 h-48 rounded-full bg-amber-500/5 blur-3xl -z-10"></div>
                <div className="absolute left-0 bottom-0 w-36 h-36 rounded-full bg-stone-500/5 blur-3xl -z-10"></div>

                {/* Header */}
                <div className="flex justify-between items-start">
                  <div className="flex items-center space-x-1.5">
                    <span className="font-serif text-2xl font-bold text-amber-500 tracking-widest">S</span>
                    <div className="flex flex-col">
                      <span className="font-serif text-sm tracking-widest text-stone-100 font-medium leading-none">SOHO</span>
                      <span className="text-[7px] uppercase tracking-[0.25em] text-stone-400 font-semibold leading-none pt-0.5">Salon & Spa</span>
                    </div>
                  </div>
                  <div className={`px-2.5 py-0.5 rounded-sm text-[8px] uppercase tracking-widest font-extrabold ${themeClasses[selectedTheme].badge}`}>
                    {selectedTheme} Edition
                  </div>
                </div>

                {/* Mid Details */}
                <div className="space-y-1.5 text-center my-2">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-stone-400 font-bold">Luxury Beauty Token</p>
                  <p className={`font-serif text-3xl sm:text-4xl font-extrabold tracking-wide ${themeClasses[selectedTheme].accent}`}>
                    PKR {voucherValue.toLocaleString()}
                  </p>
                </div>

                {/* Recipient Details & Message */}
                <div className="grid grid-cols-2 gap-4 border-t border-stone-800/80 pt-4 text-[10px] text-stone-400">
                  <div className="space-y-1">
                    <p><span className="text-[9px] uppercase tracking-wider text-stone-500 font-bold block">Presented To:</span> <strong className="text-stone-200">{recipientName || 'Your Loved One'}</strong></p>
                    <p><span className="text-[9px] uppercase tracking-wider text-stone-500 font-bold block">From:</span> <strong className="text-stone-200">{senderName || 'Your Name'}</strong></p>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-stone-500 font-bold block">Personal Note:</span>
                    <p className="italic text-[10px] text-stone-300 leading-normal line-clamp-2">"{customMessage}"</p>
                  </div>
                </div>

                {/* Voucher code / verification stamp */}
                <div className="absolute right-6 top-6 text-right font-mono text-[8px] text-stone-600 uppercase tracking-widest leading-none">
                  VCH-{voucherValue}-{selectedTheme.slice(0, 3).toUpperCase()}-9842
                  <span className="block text-[6px] text-stone-700 pt-0.5">Secure Authenticated Token</span>
                </div>
              </div>

              {/* Purchase Success Modal/Alert */}
              <AnimatePresence>
                {purchaseSuccess && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-5 rounded-md border border-emerald-500/20 bg-emerald-950/20 text-emerald-400 text-xs text-center max-w-lg space-y-2"
                  >
                    <div className="flex items-center justify-center space-x-1">
                      <Sparkles className="w-4 h-4 text-emerald-400 animate-spin" />
                      <strong className="text-sm">Voucher Created Successfully!</strong>
                    </div>
                    <p className="leading-relaxed">
                      We have compiled your <strong>PKR {voucherValue.toLocaleString()} {selectedTheme} Gift Voucher</strong>. A download link, PDF voucher card, and redemption PIN has been generated and sent to your billing address. Ready for physical gifting!
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
