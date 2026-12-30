import React, { useState } from 'react';
import { ArrowRight, Sparkles, CheckCircle2, MessageCircle, Phone, Layers } from 'lucide-react';
import { SERVICES, BRAND } from '../data/siteContent.ts';

interface ServicesPageProps {
  onNavigate: (page: string) => void;
  onOpenQuote: () => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigate,
  onOpenQuote,
}) => {
  const [filter, setFilter] = useState<'all' | 'residential' | 'commercial' | 'specialist'>('all');

  const filteredServices = SERVICES.filter((s) => {
    if (filter === 'all') return true;
    return s.category === filter;
  });

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="py-16 sm:py-20 bg-hero-glow border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0056D2] bg-blue-50 px-3 py-1 rounded-full mb-4 border border-blue-200">
            <Layers className="w-3.5 h-3.5" />
            <span>Comprehensive Cleaning & Fumigation</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Our Cleaning & Fumigation Services
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            From routine apartment cleans to corporate facilities, sofa restoration, and safe pest fumigation across Lagos.
          </p>

          {/* Filter Tabs */}
          <div className="mt-8 inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 text-xs font-semibold">
            {[
              { id: 'all', label: 'All Services' },
              { id: 'residential', label: 'Residential' },
              { id: 'commercial', label: 'Commercial' },
              { id: 'specialist', label: 'Deep Clean & Fumigation' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as any)}
                className={`px-3.5 py-1.5 rounded-md transition-all ${
                  filter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((svc) => (
              <div
                key={svc.id}
                className="group flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg transition-all hover:border-blue-400"
              >
                <div className="relative aspect-16/10 overflow-hidden bg-slate-100">
                  <img
                    src={svc.image}
                    alt={svc.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs text-xs font-bold px-2.5 py-1 rounded text-slate-800 shadow-xs uppercase">
                    {svc.category}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#0056D2] transition-colors">
                      {svc.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {svc.fullDesc}
                    </p>

                    <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                        Included In This Service:
                      </span>
                      {svc.features.slice(0, 3).map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                          <span className="truncate">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <button
                      onClick={() => onNavigate(svc.slug)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0056D2] hover:text-blue-800"
                    >
                      <span>Service Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={onOpenQuote}
                      className="px-3.5 py-1.5 bg-[#0056D2] hover:bg-blue-700 text-white text-xs font-bold rounded shadow-xs"
                    >
                      Get Quote
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp Help Strip */}
      <section className="bg-slate-50 border-t border-slate-200 py-12">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
            Unsure Which Cleaning Service You Need?
          </h3>
          <p className="text-sm text-slate-600 max-w-lg mx-auto">
            Send us a few photos or video of your space on WhatsApp. Our cleaning supervisors will assess your requirements and give you a free estimate.
          </p>
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white font-bold text-sm rounded-md shadow-xs hover:brightness-105"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Chat with a Supervisor on WhatsApp</span>
          </a>
        </div>
      </section>
    </div>
  );
};
