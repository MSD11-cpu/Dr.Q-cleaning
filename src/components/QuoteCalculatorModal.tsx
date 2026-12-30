import React, { useState, useMemo } from 'react';
import { X, MessageCircle, Calculator, CheckCircle2, ShieldCheck, Clock, Sparkles } from 'lucide-react';
import { BRAND, LAGOS_AREAS } from '../data/siteContent.ts';
import {
  calculateQuote,
  generateWhatsAppLink,
  validateQuoteForm,
  QuoteInput,
} from '../utils/quoteCalculator.ts';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export const QuoteCalculatorModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  defaultService = 'residential',
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceType, setServiceType] = useState<QuoteInput['serviceType']>(
    (defaultService as QuoteInput['serviceType']) || 'residential'
  );
  const [propertySize, setPropertySize] = useState<QuoteInput['propertySize']>('1-2-bed');
  const [frequency, setFrequency] = useState<QuoteInput['frequency']>('one-time');
  const [location, setLocation] = useState(LAGOS_AREAS[0]);
  const [addons, setAddons] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Compute live estimate
  const quoteResult = useMemo(() => {
    return calculateQuote({
      serviceType,
      propertySize,
      frequency,
      location,
      addons,
    });
  }, [serviceType, propertySize, frequency, location, addons]);

  if (!isOpen) return null;

  const toggleAddon = (id: string) => {
    setAddons((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateQuoteForm({
      fullName,
      phone,
      service: serviceType,
      location,
    });

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const url = generateWhatsAppLink(BRAND.phone, {
      fullName,
      phone,
      email,
      service: serviceType.toUpperCase(),
      propertySize,
      frequency,
      location,
      estimatedPrice: quoteResult.formattedEstimate,
      notes,
    });

    window.open(url, '_blank');
  };

  const handleStandardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateQuoteForm({
      fullName,
      phone,
      service: serviceType,
      location,
    });

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="relative bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col max-h-[92vh] my-auto">
        {/* Header Bar */}
        <div className="bg-[#0056D2] text-white px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <Calculator className="w-5 h-5 text-blue-200" />
            <div>
              <h3 className="text-base sm:text-lg font-bold">Request a Quote & Price Estimate</h3>
              <p className="text-xs text-blue-100">
                Transparent pricing with no hidden charges for spaces in Lagos
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-blue-100 hover:text-white p-1 rounded-md transition-colors"
            aria-label="Close quote modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {submitted ? (
          /* Submission Confirmation View */
          <div className="p-8 text-center space-y-4 overflow-y-auto">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h4 className="text-2xl font-bold text-slate-900">
              Quote Request Received!
            </h4>
            <p className="text-slate-600 text-sm max-w-md mx-auto">
              Thank you, <strong className="text-slate-900">{fullName}</strong>. Your estimate of{' '}
              <strong className="text-[#0056D2]">{quoteResult.formattedEstimate}</strong> has been logged. Our service team will call or message you on{' '}
              <strong>{phone}</strong> within 15 minutes to confirm scheduling.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={generateWhatsAppLink(BRAND.phone, {
                  fullName,
                  phone,
                  service: serviceType,
                  propertySize,
                  frequency,
                  location,
                  estimatedPrice: quoteResult.formattedEstimate,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#25D366] text-white font-bold rounded-lg hover:brightness-105"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Continue on WhatsApp Now</span>
              </a>
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="px-5 py-2.5 bg-slate-100 text-slate-700 font-medium rounded-lg hover:bg-slate-200"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* Main Interactive Form */
          <form onSubmit={handleStandardSubmit} className="flex flex-col flex-1 min-h-0">
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
            {/* Live Pricing Summary Banner */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">
                  Calculated Estimate
                </span>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#0056D2] tabular-nums">
                  {quoteResult.formattedEstimate}
                </div>
                <div className="text-xs text-slate-600">
                  {quoteResult.frequencyDiscountPercent > 0 && (
                    <span className="text-emerald-600 font-semibold">
                      Includes {quoteResult.frequencyDiscountPercent}% recurring discount ·{' '}
                    </span>
                  )}
                  Final price confirmed upon space inspection or photos
                </div>
              </div>

              <div className="text-xs text-slate-600 space-y-1 sm:text-right border-t sm:border-t-0 sm:border-l border-blue-200 pt-2 sm:pt-0 sm:pl-4">
                <div className="flex items-center sm:justify-end gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                  <span>All supplies included</span>
                </div>
                <div className="flex items-center sm:justify-end gap-1">
                  <Clock className="w-3.5 h-3.5 text-blue-600" />
                  <span>Open 24/7 in Lagos</span>
                </div>
              </div>
            </div>

            {/* Service & Property Selection */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                  Service Type *
                </label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value as QuoteInput['serviceType'])}
                  className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2.5 bg-white text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                >
                  <option value="residential">Residential Apartment & Flat</option>
                  <option value="deep-cleaning">Top-to-Bottom Deep Cleaning</option>
                  <option value="recurring">Recurring Maid Service</option>
                  <option value="fumigation">Fumigation & Pest Control</option>
                  <option value="commercial">Commercial / Office Cleaning</option>
                  <option value="move-in">Move-in / Move-out Cleaning</option>
                  <option value="airbnb">Airbnb & Short-Let Turnover</option>
                  <option value="sofa">Sofa & Upholstery Steam Clean</option>
                </select>
                {errors.service && (
                  <p className="text-xs text-rose-500 mt-1">{errors.service}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                  Property / Space Size *
                </label>
                <select
                  value={propertySize}
                  onChange={(e) => setPropertySize(e.target.value as QuoteInput['propertySize'])}
                  className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2.5 bg-white text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                >
                  <option value="studio">Studio / Self-Contain</option>
                  <option value="1-2-bed">1 - 2 Bedroom Flat</option>
                  <option value="3-4-bed">3 - 4 Bedroom Flat / Duplex</option>
                  <option value="5plus-bed">5+ Bedroom Mansion / Commercial</option>
                  <option value="small-office">Small Office (under 10 staff)</option>
                  <option value="large-commercial">Corporate / Commercial Floor</option>
                </select>
              </div>
            </div>

            {/* Frequency & Lagos Location */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                  Cleaning Frequency
                </label>
                <select
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value as QuoteInput['frequency'])}
                  className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2.5 bg-white text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                >
                  <option value="one-time">One-time Service</option>
                  <option value="weekly">Weekly Maid (Save 20%)</option>
                  <option value="bi-weekly">Bi-Weekly Maid (Save 15%)</option>
                  <option value="monthly">Monthly Maid (Save 10%)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                  Lagos Location / Area *
                </label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2.5 bg-white text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                >
                  {LAGOS_AREAS.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                  <option value="Other Lagos Location">Other Lagos Location (Enquire)</option>
                </select>
                {errors.location && (
                  <p className="text-xs text-rose-500 mt-1">{errors.location}</p>
                )}
              </div>
            </div>

            {/* Optional Add-Ons */}
            <div>
              <span className="block text-xs font-bold text-slate-700 uppercase mb-2">
                Popular Optional Add-Ons
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {[
                  { id: 'sofa-steam', label: 'Living Room Sofa Steam Cleaning (+₦25,000)' },
                  { id: 'fumigation-combo', label: 'Mosquito & Pest Fumigation Combo (+₦35,000)' },
                  { id: 'balcony-pressure-wash', label: 'Balcony Pressure Washing (+₦15,000)' },
                  { id: 'refrigerator-deep-clean', label: 'Deep Clean Inside Fridge (+₦12,000)' },
                ].map((addon) => (
                  <label
                    key={addon.id}
                    className={`flex items-center gap-2 p-2.5 rounded-lg border cursor-pointer transition-colors ${
                      addons.includes(addon.id)
                        ? 'bg-blue-50/80 border-blue-400 text-blue-900 font-semibold'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={addons.includes(addon.id)}
                      onChange={() => toggleAddon(addon.id)}
                      className="rounded text-blue-600 focus:ring-blue-500"
                    />
                    <span>{addon.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Contact Details */}
            <div className="pt-2 border-t border-slate-200">
              <span className="block text-xs font-bold text-slate-700 uppercase mb-2">
                Your Contact Information
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <input
                    type="text"
                    placeholder="Full Name *"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2.5 text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-rose-500 mt-1">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <input
                    type="tel"
                    placeholder="WhatsApp / Phone Number *"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2.5 text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                  />
                  {errors.phone && (
                    <p className="text-xs text-rose-500 mt-1">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 mt-2">
                <input
                  type="email"
                  placeholder="Email Address (Optional)"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                />
                <textarea
                  rows={2}
                  placeholder="Additional notes, specific dates, or questions (optional)"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-blue-600 focus:outline-hidden resize-none"
                />
              </div>
            </div>
          </div>

          {/* Fixed Footer Action Buttons */}
          <div className="p-4 bg-slate-50 border-t border-slate-200 shrink-0 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={handleWhatsAppSubmit}
              className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold rounded-lg shadow-sm transition-all text-xs sm:text-sm"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Send via WhatsApp</span>
            </button>

            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#0056D2] hover:bg-[#0043A8] text-white font-bold rounded-lg shadow-sm transition-all text-xs sm:text-sm"
            >
              <span>Submit Quote Request</span>
            </button>
          </div>
        </form>
        )}
      </div>
    </div>
  );
};
