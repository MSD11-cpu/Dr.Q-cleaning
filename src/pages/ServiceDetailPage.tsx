import React from 'react';
import {
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Clock,
  Phone,
  MessageCircle,
  Calculator,
  ChevronRight,
  Layers
} from 'lucide-react';
import { SERVICES, BRAND, ServiceItem, VISIT_INCLUSIONS } from '../data/siteContent.ts';

interface ServiceDetailProps {
  slug: string;
  onNavigate: (page: string) => void;
  onOpenQuote: () => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailProps> = ({
  slug,
  onNavigate,
  onOpenQuote,
}) => {
  const service = SERVICES.find((s) => s.slug === slug) || SERVICES[0];

  return (
    <div className="bg-white">
      {/* Breadcrumb Navigation */}
      <div className="bg-slate-50 border-b border-slate-200 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-xs text-slate-500">
          <button onClick={() => onNavigate('home')} className="hover:text-blue-600">
            Home
          </button>
          <ChevronRight className="w-3 h-3 text-slate-400" />
          <button onClick={() => onNavigate('services')} className="hover:text-blue-600">
            Services
          </button>
          <ChevronRight className="w-3 h-3 text-slate-400" />
          <span className="text-slate-900 font-semibold truncate">{service.title}</span>
        </div>
      </div>

      {/* Hero Split Header */}
      <section className="py-12 sm:py-16 bg-hero-glow border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0056D2] bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                <Layers className="w-3.5 h-3.5" />
                <span>Dr. Q Lagos Cleaning Services</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                {service.title}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                {service.fullDesc}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={onOpenQuote}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#0056D2] hover:bg-[#0043A8] text-white font-bold text-sm rounded-md shadow-sm"
                >
                  <Calculator className="w-4 h-4" />
                  <span>Request a Quote for This Service</span>
                </button>
                <a
                  href={`https://wa.me/2348137361625?text=${encodeURIComponent(
                    `Hello Dr. Q, I would like to book or ask questions about ${service.title} in Lagos.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm rounded-md shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-slate-100 aspect-4/3 sm:aspect-16/10">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Features & Checklist */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-8">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  What Is Included in Our {service.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Our uniformed technicians follow a thorough, repeatable inspection checklist so no corner is overlooked.
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.features.map((feat, idx) => (
                    <div
                      key={idx}
                      className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="text-sm font-semibold text-slate-800">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* What Every Visit Includes */}
              <div className="pt-4 border-t border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 mb-4">
                  Dr. Q Standard Equipment & Supplies Guarantee
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                  {VISIT_INCLUSIONS.slice(0, 4).map((inc, i) => (
                    <div key={i} className="flex items-center gap-2 text-slate-700">
                      <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>{inc.title}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ideal For Box */}
              <div className="p-5 bg-blue-50 border border-blue-200 rounded-xl">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-800 block mb-1">
                  Ideal Property Types:
                </span>
                <p className="text-sm text-blue-950 font-medium">
                  {service.idealFor}
                </p>
              </div>
            </div>

            {/* Quick Quote Sidebar Card */}
            <div className="lg:col-span-4">
              <div className="sticky top-28 bg-white border-2 border-blue-200 rounded-2xl p-6 shadow-lg space-y-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0056D2]">
                    Transparent Upfront Pricing
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 mt-1">
                    Book {service.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Quotes given upfront based on property size, frequency, and condition.
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-slate-100 text-xs">
                  <div className="flex items-center gap-2 text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>No advance commitment required</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>Hospital-grade eco-friendly cleaners</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>Fast arrival across Lekki, Ikoyi, VI, & Lagos</span>
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <button
                    onClick={onOpenQuote}
                    className="w-full py-3 bg-[#0056D2] hover:bg-[#0043A8] text-white font-bold text-xs uppercase tracking-wider rounded-md shadow-xs"
                  >
                    Calculate Your Exact Quote
                  </button>

                  <a
                    href={`https://wa.me/2348137361625?text=${encodeURIComponent(
                      `Hello Dr. Q, I would like to get a quote for ${service.title}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-xs rounded-md flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>Chat on WhatsApp ({BRAND.phone})</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
