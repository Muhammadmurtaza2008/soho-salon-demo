import React, { useState } from 'react';
import { Calendar, User, Scissors, Check, X, ShieldAlert, Sparkles, Printer, ArrowRight, ArrowLeft } from 'lucide-react';
import { services, team } from '../data';
import { motion, AnimatePresence } from 'motion/react';

interface BookingWizardProps {
  onClose: () => void;
  preselectedServiceId?: string;
}

export default function BookingWizard({ onClose, preselectedServiceId }: BookingWizardProps) {
  const [step, setStep] = useState<number>(1);
  
  // State variables for booking
  const [selectedServiceId, setSelectedServiceId] = useState<string>(preselectedServiceId || services[0].id);
  const [selectedStylistId, setSelectedStylistId] = useState<string>('any');
  const [bookingDate, setBookingDate] = useState<string>('2026-07-06');
  const [bookingTime, setBookingTime] = useState<string>('12:00 PM');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerEmail, setCustomerEmail] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [safetyConsent, setSafetyConsent] = useState<boolean>(true);
  const [customNotes, setCustomNotes] = useState<string>('');
  const [bookingReference, setBookingReference] = useState<string>('');

  const selectedService = services.find(s => s.id === selectedServiceId) || services[0];
  const selectedStylist = team.find(t => t.id === selectedStylistId);

  const timeSlots = [
    '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', 
    '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM', '07:00 PM'
  ];

  const handleNextStep = () => {
    if (step === 4) {
      if (!customerName || !customerEmail || !customerPhone) return;
      // Generate a luxury reference ID
      const ref = `SOHO-${Math.floor(100000 + Math.random() * 900000)}`;
      setBookingReference(ref);
    }
    setStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    setStep(prev => prev - 1);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/90 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative max-w-xl w-full rounded-lg border border-amber-500/20 bg-stone-900 p-6 sm:p-8 overflow-y-auto max-h-[92vh] shadow-2xl space-y-6 text-stone-100"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-md text-stone-400 hover:text-amber-500 hover:bg-stone-850 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Wizard Progress Header */}
        {step <= 4 && (
          <div className="space-y-3">
            <span className="text-[10px] uppercase tracking-widest text-amber-500 font-bold block">
              Step {step} of 4 &bull; Luxury Booking Ledger
            </span>
            <div className="w-full bg-stone-950 h-1.5 rounded-full overflow-hidden border border-stone-850">
              <div
                className="bg-amber-600 h-full transition-all duration-300"
                style={{ width: `${(step / 4) * 100}%` }}
              />
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          {/* STEP 1: Select Service */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-4"
            >
              <div className="space-y-1">
                <h3 className="font-serif text-xl sm:text-2xl text-stone-100">Select Your Luxury Therapy</h3>
                <p className="text-xs text-stone-400">Choose your targeted aesthetic service or bridal makeover.</p>
              </div>

              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                {services.map((srv) => (
                  <label
                    key={srv.id}
                    className={`flex items-center justify-between p-4 rounded-md border cursor-pointer transition-all ${
                      selectedServiceId === srv.id
                        ? 'border-amber-500 bg-amber-950/10'
                        : 'border-stone-850 bg-stone-950/20 hover:border-stone-800'
                    }`}
                  >
                    <div className="flex items-center space-x-3 text-left">
                      <input
                        type="radio"
                        name="booking-service"
                        checked={selectedServiceId === srv.id}
                        onChange={() => setSelectedServiceId(srv.id)}
                        className="accent-amber-500"
                      />
                      <div className="space-y-0.5">
                        <span className="font-serif text-xs sm:text-sm font-semibold block">{srv.title}</span>
                        <span className="text-[10px] text-stone-400 block uppercase tracking-wider font-mono">{srv.category} &bull; {srv.duration}</span>
                      </div>
                    </div>
                    <span className="font-serif text-xs sm:text-sm text-amber-500 font-bold shrink-0">{srv.price}</span>
                  </label>
                ))}
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  onClick={handleNextStep}
                  className="px-6 py-3 bg-stone-950 border border-stone-800 hover:border-amber-500/20 text-stone-300 hover:text-amber-400 text-xs tracking-widest font-bold uppercase rounded-sm transition-all flex items-center space-x-1.5"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2: Select Stylist */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-4"
            >
              <div className="space-y-1">
                <h3 className="font-serif text-xl sm:text-2xl text-stone-100">Choose Beauty Practitioner</h3>
                <p className="text-xs text-stone-400">Select an expert or stylist from our sovereign guild.</p>
              </div>

              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                {/* Any Expert Option */}
                <label
                  className={`flex items-center justify-between p-4 rounded-md border cursor-pointer transition-all ${
                    selectedStylistId === 'any'
                      ? 'border-amber-500 bg-amber-950/10'
                      : 'border-stone-850 bg-stone-950/20 hover:border-stone-800'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <input
                      type="radio"
                      name="booking-stylist"
                      checked={selectedStylistId === 'any'}
                      onChange={() => setSelectedStylistId('any')}
                      className="accent-amber-500"
                    />
                    <div className="space-y-0.5 text-left">
                      <span className="font-serif text-xs sm:text-sm font-semibold block">Any Sovereign Practitioner</span>
                      <span className="text-[10px] text-stone-400 block">We will pair you with the best available expert for {selectedService.title}.</span>
                    </div>
                  </div>
                </label>

                {/* Specific Stylists */}
                {team.map((stylist) => (
                  <label
                    key={stylist.id}
                    className={`flex items-center justify-between p-4 rounded-md border cursor-pointer transition-all ${
                      selectedStylistId === stylist.id
                        ? 'border-amber-500 bg-amber-950/10'
                        : 'border-stone-850 bg-stone-950/20 hover:border-stone-800'
                    }`}
                  >
                    <div className="flex items-center space-x-3 text-left">
                      <input
                        type="radio"
                        name="booking-stylist"
                        checked={selectedStylistId === stylist.id}
                        onChange={() => setSelectedStylistId(stylist.id)}
                        className="accent-amber-500"
                      />
                      <div className="w-10 h-10 rounded-full overflow-hidden border border-stone-800 shrink-0">
                        <img src={stylist.image} alt={stylist.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="space-y-0.5">
                        <span className="font-serif text-xs sm:text-sm font-semibold block">{stylist.name}</span>
                        <span className="text-[10px] text-amber-500 block uppercase tracking-wider font-semibold">{stylist.role} &bull; {stylist.experienceYears} Yrs Exp</span>
                      </div>
                    </div>
                  </label>
                ))}
              </div>

              <div className="pt-4 flex justify-between">
                <button
                  onClick={handlePrevStep}
                  className="px-6 py-3 bg-transparent border border-stone-800 text-stone-400 hover:text-stone-200 text-xs tracking-widest font-bold uppercase rounded-sm transition-all flex items-center space-x-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>

                <button
                  onClick={handleNextStep}
                  className="px-6 py-3 bg-stone-950 border border-stone-800 hover:border-amber-500/20 text-stone-300 hover:text-amber-400 text-xs tracking-widest font-bold uppercase rounded-sm transition-all flex items-center space-x-1.5"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: Select Date & Time */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-4"
            >
              <div className="space-y-1">
                <h3 className="font-serif text-xl sm:text-2xl text-stone-100">Schedule Date & Hour</h3>
                <p className="text-xs text-stone-400">Select your preferred date and time slot for booking.</p>
              </div>

              <div className="space-y-4">
                {/* Date Input */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-stone-400 font-bold block">Appointment Date:</label>
                  <input
                    type="date"
                    required
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    min="2026-07-04"
                    className="w-full px-4 py-3 text-stone-200 bg-stone-950 border border-stone-850 rounded-sm focus:outline-none focus:border-amber-500 text-xs font-mono"
                  />
                </div>

                {/* Time Grid */}
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase tracking-wider text-stone-400 font-bold block">Available Hours (Mon-Sun: 11am-9pm):</span>
                  <div className="grid grid-cols-3 gap-2">
                    {timeSlots.map((time) => (
                      <button
                        type="button"
                        key={time}
                        onClick={() => setBookingTime(time)}
                        className={`py-2.5 text-xs font-mono font-semibold rounded-sm border transition-all ${
                          bookingTime === time
                            ? 'bg-amber-600 border-amber-500 text-stone-950 shadow-md'
                            : 'bg-stone-950 border-stone-850 text-stone-300 hover:text-stone-100'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-between">
                <button
                  onClick={handlePrevStep}
                  className="px-6 py-3 bg-transparent border border-stone-800 text-stone-400 hover:text-stone-200 text-xs tracking-widest font-bold uppercase rounded-sm transition-all flex items-center space-x-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>

                <button
                  onClick={handleNextStep}
                  className="px-6 py-3 bg-stone-950 border border-stone-800 hover:border-amber-500/20 text-stone-300 hover:text-amber-400 text-xs tracking-widest font-bold uppercase rounded-sm transition-all flex items-center space-x-1.5"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 4: Input Customer Details */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-4"
            >
              <div className="space-y-1">
                <h3 className="font-serif text-xl sm:text-2xl text-stone-100">Confirm Client Ledger</h3>
                <p className="text-xs text-stone-400">Submit your personal details to secure your reservation.</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold block">Full Name:</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your first and last name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-4 py-3 text-stone-200 bg-stone-950 border border-stone-850 rounded-sm focus:outline-none focus:border-amber-500 text-xs"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold block">Email Address:</label>
                    <input
                      type="email"
                      required
                      placeholder="email@example.com"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full px-4 py-3 text-stone-200 bg-stone-950 border border-stone-850 rounded-sm focus:outline-none focus:border-amber-500 text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold block">Mobile Number (Karachi):</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g., 03337646764"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full px-4 py-3 text-stone-200 bg-stone-950 border border-stone-850 rounded-sm focus:outline-none focus:border-amber-500 text-xs font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold block">Special Requests or Skin Sensitivities:</label>
                  <textarea
                    rows={2}
                    placeholder="Describe any skin peeling, allergies, hair history, or dupatta draping notes"
                    value={customNotes}
                    onChange={(e) => setCustomNotes(e.target.value)}
                    className="w-full px-4 py-3 text-stone-200 bg-stone-950 border border-stone-850 rounded-sm focus:outline-none focus:border-amber-500 text-xs resize-none"
                  />
                </div>

                {/* Safety declaration checklist */}
                <label className="flex items-start space-x-2.5 p-3 rounded-sm bg-stone-950/40 border border-stone-850 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={safetyConsent}
                    onChange={() => setSafetyConsent(!safetyConsent)}
                    required
                    className="mt-0.5 accent-amber-500"
                  />
                  <span className="text-[10px] text-stone-400 leading-relaxed font-light">
                    I declare and agree to SOHO’s 24-hour Cancellation Policy and confirm I will disclose any scalp allergies or skin peeling treatments during my initial pretrial session.
                  </span>
                </label>
              </div>

              <div className="pt-4 flex justify-between">
                <button
                  onClick={handlePrevStep}
                  className="px-6 py-3 bg-transparent border border-stone-800 text-stone-400 hover:text-stone-200 text-xs tracking-widest font-bold uppercase rounded-sm transition-all flex items-center space-x-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>

                <button
                  onClick={handleNextStep}
                  disabled={!customerName || !customerEmail || !customerPhone || !safetyConsent}
                  className="px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-700 disabled:from-stone-800 disabled:to-stone-800 disabled:text-stone-500 text-stone-950 text-xs font-bold tracking-widest uppercase rounded-sm shadow-md transition-all flex items-center space-x-1.5 cursor-pointer disabled:cursor-not-allowed active:scale-95"
                >
                  <Check className="w-4 h-4" />
                  <span>Secure Booking</span>
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 5: Success printable ticket */}
          {step === 5 && (
            <motion.div
              key="step5"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6"
            >
              {/* Confirmed Banner */}
              <div className="text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-emerald-950/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
                  <Sparkles className="w-6 h-6 animate-spin" />
                </div>
                <h3 className="font-serif text-xl sm:text-2xl text-stone-100 font-semibold leading-tight">Appointment Secured!</h3>
                <p className="text-xs text-amber-500 uppercase tracking-widest font-bold">Luxury Receipt & Ticket Issued</p>
              </div>

              {/* Printable Ticket Box */}
              <div
                id="printable-soho-ticket"
                className="p-6 rounded-md border border-amber-500/30 bg-stone-950/60 shadow-xl space-y-4 font-sans text-left"
              >
                {/* Logo and reference */}
                <div className="flex justify-between items-start border-b border-stone-800 pb-3">
                  <div className="flex items-center space-x-1">
                    <span className="font-serif text-lg font-bold text-amber-500 tracking-widest">S</span>
                    <span className="font-serif text-xs uppercase tracking-[0.2em] text-stone-100 font-semibold leading-none pt-1">SOHO</span>
                  </div>
                  <div className="text-right font-mono text-[9px] text-stone-500">
                    <span className="block text-[8px] uppercase font-bold text-amber-500">Booking Ref:</span>
                    {bookingReference}
                  </div>
                </div>

                {/* Details details */}
                <div className="grid grid-cols-2 gap-y-3 gap-x-4 text-xs">
                  <div>
                    <span className="text-[8px] uppercase tracking-wider text-stone-500 font-bold block">Client Name:</span>
                    <strong className="text-stone-200">{customerName}</strong>
                  </div>
                  <div>
                    <span className="text-[8px] uppercase tracking-wider text-stone-500 font-bold block">Treatment Therapy:</span>
                    <strong className="text-stone-200">{selectedService.title}</strong>
                  </div>
                  <div>
                    <span className="text-[8px] uppercase tracking-wider text-stone-500 font-bold block">Assigned Artisan:</span>
                    <strong className="text-stone-200">{selectedStylistId === 'any' ? 'Any Available Stylist' : selectedStylist?.name}</strong>
                  </div>
                  <div>
                    <span className="text-[8px] uppercase tracking-wider text-stone-500 font-bold block">Prestige Rate:</span>
                    <strong className="text-amber-500">{selectedService.price}</strong>
                  </div>
                  <div>
                    <span className="text-[8px] uppercase tracking-wider text-stone-500 font-bold block">Scheduled Date:</span>
                    <strong className="text-stone-200 font-mono">{bookingDate}</strong>
                  </div>
                  <div>
                    <span className="text-[8px] uppercase tracking-wider text-stone-500 font-bold block">Scheduled Hour:</span>
                    <strong className="text-stone-200 font-mono">{bookingTime}</strong>
                  </div>
                </div>

                {/* Hygiene & Guidelines note */}
                <div className="pt-3 border-t border-stone-800/80 space-y-1.5 text-[10px]">
                  <span className="text-[8px] uppercase tracking-wider text-stone-500 font-bold flex items-center space-x-1">
                    <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
                    <span>Important Guidelines & Security Check:</span>
                  </span>
                  <ul className="list-disc pl-3 text-stone-400 space-y-1 font-light leading-relaxed">
                    <li>Please arrive 10 minutes prior to your hour slot.</li>
                    <li>Secure Valet Parking is provided at SB-12 Block 15 opposite Millennium Mall.</li>
                    <li>For Bridal sessions, please arrive with clean washed hair and zero face cream applied.</li>
                  </ul>
                </div>

                {/* Verification code */}
                <div className="pt-2 text-center font-mono text-[7px] text-stone-600 uppercase tracking-[0.25em] leading-none">
                  * AUTHENTIC SOHO JOHAR CLIENT LEDGER TOKEN *
                </div>
              </div>

              {/* Success CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={handlePrint}
                  className="px-6 py-3 w-full bg-stone-950 border border-stone-800 hover:border-amber-500/20 text-stone-300 hover:text-amber-400 text-xs tracking-widest font-bold uppercase rounded-sm transition-all flex items-center justify-center space-x-2"
                >
                  <Printer className="w-4 h-4 text-amber-500" />
                  <span>Print Ticket</span>
                </button>

                <button
                  onClick={onClose}
                  className="px-6 py-3 w-full bg-gradient-to-r from-amber-500 to-amber-700 text-stone-950 text-xs font-bold tracking-widest uppercase rounded-sm hover:from-amber-400 hover:to-amber-500 transition-all flex items-center justify-center"
                >
                  <span>Close & Exit Wizard</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </motion.div>
    </div>
  );
}
