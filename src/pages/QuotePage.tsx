import React, { useState, useMemo } from 'react';
import { Calculator, MessageCircle, ShieldCheck, Clock, CheckCircle2, Phone, Sparkles } from 'lucide-react';
import { BRAND, LAGOS_AREAS, VISIT_INCLUSIONS } from '../data/siteContent.ts';
import { calculateQuote, generateWhatsAppLink, validateQuoteForm, QuoteInput } from '../utils/quoteCalculator.ts';

export const QuotePage: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceType, setServiceType] = useState<QuoteInput['serviceType']>('residential');
  const [propertySize, setPropertySize] = useState<QuoteInput['propertySize']>('1-2-bed');
  const [frequency, setFrequency] = useState<QuoteInput['frequency']>('one-time');
  const [location, setLocation] = useState(LAGOS_AREAS[0]);
  const [addons, setAddons] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const quoteResult = useMemo(() => {
    return calculateQuote({
      serviceType,
      propertySize,
      frequency,
      location,
      addons,
    });
  }, [serviceType, propertySize, frequency, location, addons]);

  const toggleAddon = (id: string) => {
    setAddons((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const handleWhatsApp = (e: React.FormEvent) => {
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

  const handleSubmit = (e: React.FormEvent) => {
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
    <div className="bg-white">
      {/* Header */}
      <section className="py-16 sm:py-20 bg-hero-glow border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0056D2] bg-blue-50 px-3 py-1 rounded-full mb-4 border border-blue-200">
            <Calculator className="w-3.5 h-3.5" />
            <span>Instant Quote Calculator</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Request an Upfront Cleaning Quote
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Select your space requirements below for an instant calculated estimate, or submit your details to book with our team.
          </p>
        </div>
      </section>

      {/* Calculator Body */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Form Column */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
                {submitted ? (
                  <div className="text-center py-10 space-y-4">
                    <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900">
                      Quote Request Received!
                    </h3>
                    <p className="text-sm text-slate-600 max-w-md mx-auto">
                      Thank you, {fullName}. Our Lagos dispatch coordinator will contact you at <strong>{phone}</strong> within 15 minutes to confirm availability and timing.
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
                        className="px-6 py-3 bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider rounded-md flex items-center justify-center gap-2"
                      >
                        <MessageCircle className="w-4 h-4 fill-current" />
                        <span>Confirm Faster on WhatsApp</span>
                      </a>
                      <button
                        onClick={() => setSubmitted(false)}
                        className="px-6 py-3 bg-slate-100 text-slate-700 font-bold text-xs uppercase tracking-wider rounded-md hover:bg-slate-200"
                      >
                        Calculate Another Quote
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <h3 className="text-xl font-bold text-slate-900 pb-2 border-b border-slate-100">
                      Step 1: Your Space & Service Requirements
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                          Service Type *
                        </label>
                        <select
                          value={serviceType}
                          onChange={(e) => setServiceType(e.target.value as any)}
                          className="w-full text-sm rounded-lg border border-slate-300 p-2.5 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                        >
                          <option value="residential">Residential Apartment Cleaning</option>
                          <option value="deep-cleaning">Top-to-Bottom Deep Clean</option>
                          <option value="recurring">Recurring Maid Service</option>
                          <option value="fumigation">Fumigation & Pest Control</option>
                          <option value="commercial">Commercial & Office Cleaning</option>
                          <option value="move-in">Move-in / Move-out Cleaning</option>
                          <option value="airbnb">Airbnb & Short-let Turnover</option>
                          <option value="sofa">Sofa & Upholstery Steam Clean</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                          Property Size *
                        </label>
                        <select
                          value={propertySize}
                          onChange={(e) => setPropertySize(e.target.value as any)}
                          className="w-full text-sm rounded-lg border border-slate-300 p-2.5 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                        >
                          <option value="studio">Studio / Self-Contain</option>
                          <option value="1-2-bed">1 - 2 Bedroom Flat</option>
                          <option value="3-4-bed">3 - 4 Bedroom Flat / Duplex</option>
                          <option value="5plus-bed">5+ Bedroom Mansion / Complex</option>
                          <option value="small-office">Small Office (under 10 staff)</option>
                          <option value="large-commercial">Corporate Floor</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                          Frequency
                        </label>
                        <select
                          value={frequency}
                          onChange={(e) => setFrequency(e.target.value as any)}
                          className="w-full text-sm rounded-lg border border-slate-300 p-2.5 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                        >
                          <option value="one-time">One-time Service</option>
                          <option value="weekly">Weekly Maid (Save 20%)</option>
                          <option value="bi-weekly">Bi-Weekly Maid (Save 15%)</option>
                          <option value="monthly">Monthly Maid (Save 10%)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                          Lagos Location *
                        </label>
                        <select
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          className="w-full text-sm rounded-lg border border-slate-300 p-2.5 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                        >
                          {LAGOS_AREAS.map((a) => (
                            <option key={a} value={a}>
                              {a}
                            </option>
                          ))}
                          <option value="Other Area">Other Lagos Area</option>
                        </select>
                      </div>
                    </div>

                    {/* Add-ons */}
                    <div>
                      <span className="block text-xs font-bold text-slate-700 uppercase mb-2">
                        Add Optional Services
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        {[
                          { id: 'sofa-steam', label: 'Sofa Steam Extraction (+₦25,000)' },
                          { id: 'fumigation-combo', label: 'Pest Fumigation Combo (+₦35,000)' },
                          { id: 'balcony-pressure-wash', label: 'Balcony Pressure Wash (+₦15,000)' },
                          { id: 'refrigerator-deep-clean', label: 'Inside Refrigerator Clean (+₦12,000)' },
                        ].map((addon) => (
                          <label
                            key={addon.id}
                            className={`flex items-center gap-2 p-2.5 rounded-lg border cursor-pointer transition-colors ${
                              addons.includes(addon.id)
                                ? 'bg-blue-50 border-blue-400 text-blue-900 font-bold'
                                : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={addons.includes(addon.id)}
                              onChange={() => toggleAddon(addon.id)}
                              className="rounded text-blue-600"
                            />
                            <span>{addon.label}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 pt-4 pb-2 border-b border-slate-100">
                      Step 2: Contact Information
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Your Name"
                          className="w-full text-sm rounded-lg border border-slate-300 p-2.5 focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                        />
                        {errors.fullName && (
                          <p className="text-xs text-rose-500 mt-1">{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="0813 736 1625"
                          className="w-full text-sm rounded-lg border border-slate-300 p-2.5 focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                        />
                        {errors.phone && (
                          <p className="text-xs text-rose-500 mt-1">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Special Instructions / Preferred Date
                      </label>
                      <textarea
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="E.g., Preferred time morning 9am, keys available with security, bring scrubber for balcony..."
                        className="w-full text-sm rounded-lg border border-slate-300 p-2.5 focus:ring-2 focus:ring-blue-600 focus:outline-hidden resize-none"
                      />
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row gap-3">
                      <button
                        type="submit"
                        className="flex-1 py-3 px-6 bg-[#0056D2] hover:bg-[#0043A8] text-white font-bold text-xs uppercase tracking-wider rounded-md shadow-xs transition-colors"
                      >
                        Submit Quote Request
                      </button>

                      <button
                        type="button"
                        onClick={handleWhatsApp}
                        className="flex-1 py-3 px-6 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-xs uppercase tracking-wider rounded-md shadow-xs transition-colors flex items-center justify-center gap-2"
                      >
                        <MessageCircle className="w-4 h-4 fill-current" />
                        <span>Send to WhatsApp</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Pricing Summary Sidebar */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
                  Calculated Estimate
                </span>
                <div className="text-3xl sm:text-4xl font-extrabold text-white mt-1 tabular-nums">
                  {quoteResult.formattedEstimate}
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Transparent upfront estimate based on your space selection
                </p>

                <div className="mt-6 pt-6 border-t border-slate-800 space-y-3 text-xs">
                  <div className="flex justify-between text-slate-300">
                    <span>Base Service Rate:</span>
                    <span className="font-semibold text-white">₦{quoteResult.basePrice.toLocaleString()}</span>
                  </div>
                  {quoteResult.frequencyDiscountPercent > 0 && (
                    <div className="flex justify-between text-emerald-400">
                      <span>Recurring Discount ({quoteResult.frequencyDiscountPercent}%):</span>
                      <span>-₦{(quoteResult.basePrice - quoteResult.discountedTotal).toLocaleString()}</span>
                    </div>
                  )}
                  {quoteResult.addonTotal > 0 && (
                    <div className="flex justify-between text-blue-300">
                      <span>Selected Add-Ons:</span>
                      <span>+₦{quoteResult.addonTotal.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="pt-2 border-t border-slate-800 flex justify-between text-sm font-bold text-white">
                    <span>Estimated Total:</span>
                    <span className="text-blue-400">{quoteResult.formattedEstimate}</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800 space-y-2 text-xs text-slate-400">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>All eco-safe detergents & industrial machines provided</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Uniformed, vetted and polite technicians</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>No advance deposit required to request a quote</span>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Callout */}
              <div className="p-5 bg-emerald-50 border border-emerald-200 rounded-xl text-center space-y-2">
                <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block">
                  Need an Immediate Response?
                </span>
                <p className="text-xs text-slate-600">
                  Message Dr. Q on WhatsApp with property photos or videos.
                </p>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#25D366] hover:underline"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>WhatsApp: {BRAND.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
