import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle2, ShieldCheck } from 'lucide-react';
import { BRAND, LAGOS_AREAS } from '../data/siteContent.ts';
import { validateQuoteForm, generateWhatsAppLink } from '../utils/quoteCalculator.ts';

export const ContactPage: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('General Enquiry');
  const [location, setLocation] = useState(LAGOS_AREAS[0]);
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateQuoteForm({
      fullName,
      phone,
      service,
      location,
    });

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSent(true);
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="py-16 sm:py-20 bg-hero-glow border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0056D2] bg-blue-50 px-3 py-1 rounded-full mb-4 border border-blue-200">
            <Phone className="w-3.5 h-3.5" />
            <span>24/7 Lagos Customer Support</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Contact Dr. Q Cleaning Services
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Have questions about our cleaning or fumigation packages? Need an urgent same-day booking? We are open 24 hours a day, 7 days a week.
          </p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Contact Details & Office Card */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0056D2]">
                  Direct Channels
                </span>
                <h2 className="text-2xl font-bold text-slate-900 mt-1">
                  We're Here When You Need Us
                </h2>
                <p className="text-sm text-slate-600 mt-2">
                  Call, WhatsApp, or drop by our office. Our supervisors are on standby around the clock.
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-xl border border-emerald-200 bg-emerald-50/50 hover:bg-emerald-50 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <MessageCircle className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 group-hover:text-emerald-800">
                      WhatsApp Chat (Fastest Response)
                    </h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Send photos of your space for an instant online estimate
                    </p>
                    <span className="text-xs font-bold text-[#25D366] mt-1 block">
                      {BRAND.phone} · Chat Now →
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-4 rounded-xl border border-slate-200 bg-slate-50/50">
                  <div className="w-10 h-10 rounded-full bg-blue-100 text-[#0056D2] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Telephone Line</h4>
                    <p className="text-xs text-slate-600 mt-0.5">Direct customer support & bookings</p>
                    <a
                      href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}
                      className="text-xs font-bold text-[#0056D2] mt-1 block hover:underline"
                    >
                      {BRAND.phone} (24/7)
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl border border-slate-200 bg-slate-50/50">
                  <div className="w-10 h-10 rounded-full bg-blue-100 text-[#0056D2] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Email Enquiries</h4>
                    <p className="text-xs text-slate-600 mt-0.5">For corporate proposals & invoices</p>
                    <a
                      href={`mailto:${BRAND.email}`}
                      className="text-xs font-bold text-[#0056D2] mt-1 block hover:underline"
                    >
                      {BRAND.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl border border-slate-200 bg-slate-50/50">
                  <div className="w-10 h-10 rounded-full bg-blue-100 text-[#0056D2] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Office Location</h4>
                    <p className="text-xs text-slate-600 mt-0.5">{BRAND.address}</p>
                    <span className="text-xs text-slate-500 mt-1 block font-medium">
                      Operating across Lekki, Ikoyi, VI, Ajah & all Lagos districts
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Contact Form */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-md">
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  Send Us a Direct Message
                </h3>
                <p className="text-xs text-slate-600 mb-6">
                  Fill in your details below and our team will get in touch immediately with next steps.
                </p>

                {sent ? (
                  <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-xl text-center space-y-3">
                    <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h4 className="text-lg font-bold text-slate-900">
                      Message Sent Successfully!
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Thank you, {fullName}. A Dr. Q cleaning supervisor will contact you at {phone} within 15 minutes.
                    </p>
                    <button
                      onClick={() => setSent(false)}
                      className="text-xs font-bold text-emerald-700 underline pt-2"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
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
                          className="w-full text-sm rounded-lg border border-slate-300 px-3.5 py-2.5 focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                        />
                        {errors.fullName && (
                          <p className="text-xs text-rose-500 mt-1">{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                          Phone / WhatsApp Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="0813 736 1625"
                          className="w-full text-sm rounded-lg border border-slate-300 px-3.5 py-2.5 focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                        />
                        {errors.phone && (
                          <p className="text-xs text-rose-500 mt-1">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@example.com"
                          className="w-full text-sm rounded-lg border border-slate-300 px-3.5 py-2.5 focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                          Lagos Location *
                        </label>
                        <select
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          className="w-full text-sm rounded-lg border border-slate-300 px-3.5 py-2.5 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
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

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Service Interested In
                      </label>
                      <select
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full text-sm rounded-lg border border-slate-300 px-3.5 py-2.5 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                      >
                        <option value="Residential Apartment Cleaning">Residential Apartment Cleaning</option>
                        <option value="Top-to-Bottom Deep Clean">Top-to-Bottom Deep Clean</option>
                        <option value="Recurring Maid Service">Recurring Maid Service</option>
                        <option value="Fumigation & Pest Control">Fumigation & Pest Control</option>
                        <option value="Commercial & Office Cleaning">Commercial & Office Cleaning</option>
                        <option value="Move-in / Move-out Cleaning">Move-in / Move-out Cleaning</option>
                        <option value="Airbnb Turnover Cleaning">Airbnb Turnover Cleaning</option>
                        <option value="Sofa & Upholstery Steam Clean">Sofa & Upholstery Steam Clean</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Message / Space Details
                      </label>
                      <textarea
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your space (rooms, condition, preferred date)..."
                        className="w-full text-sm rounded-lg border border-slate-300 px-3.5 py-2.5 focus:ring-2 focus:ring-blue-600 focus:outline-hidden resize-none"
                      />
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row gap-3">
                      <button
                        type="submit"
                        className="flex-1 py-3 px-6 bg-[#0056D2] hover:bg-[#0043A8] text-white font-bold text-xs uppercase tracking-wider rounded-md shadow-xs transition-colors flex items-center justify-center gap-2"
                      >
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </button>

                      <a
                        href={generateWhatsAppLink(BRAND.phone, {
                          fullName: fullName || 'Valued Customer',
                          phone: phone || BRAND.phone,
                          service,
                          propertySize: 'Standard Space',
                          frequency: 'Enquiry',
                          location,
                          notes: message,
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-3 px-6 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-xs uppercase tracking-wider rounded-md shadow-xs transition-colors flex items-center justify-center gap-2"
                      >
                        <MessageCircle className="w-4 h-4 fill-current" />
                        <span>Chat via WhatsApp</span>
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
