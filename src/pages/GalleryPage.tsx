import React, { useState } from 'react';
import { Sparkles, MessageCircle, ArrowRight, Camera } from 'lucide-react';
import { GALLERY_ITEMS, BRAND } from '../data/siteContent.ts';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider.tsx';

interface GalleryPageProps {
  onOpenQuote: () => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ onOpenQuote }) => {
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', 'Residential', 'Commercial', 'Upholstery', 'Fumigation', 'Team & Equipment'];

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (filter === 'All') return true;
    return item.category === filter;
  });

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="py-16 sm:py-20 bg-hero-glow border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0056D2] bg-blue-50 px-3 py-1 rounded-full mb-4 border border-blue-200">
            <Camera className="w-3.5 h-3.5" />
            <span>Proven Visual Proof</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Our Cleaning Work Across Lagos
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Explore authentic photographs from our recent cleaning and fumigation jobs in apartments, executive offices, commercial gyms, and outdoor spaces.
          </p>
        </div>
      </section>

      {/* Before and After Section */}
      <section className="py-16 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BeforeAfterSlider />
        </div>
      </section>

      {/* Main Project Gallery */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Project Photography
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Every image represents authentic work completed on site by Dr. Q technicians.
              </p>
            </div>

            {/* Filter buttons */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg border border-slate-200 text-xs font-semibold">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-3 py-1.5 rounded-md transition-all ${
                    filter === cat
                      ? 'bg-white text-slate-900 shadow-xs font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, idx) => (
              <div
                key={idx}
                className="group bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg transition-all"
              >
                <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs text-[11px] font-bold px-2.5 py-1 rounded text-slate-800 shadow-xs">
                    {item.category}
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  <div className="mt-3 flex items-center justify-between pt-2 border-t border-slate-100 text-xs text-slate-500">
                    <span>Lagos, Nigeria</span>
                    <button
                      onClick={onOpenQuote}
                      className="text-blue-600 font-semibold hover:underline"
                    >
                      Book Similar Clean
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* WhatsApp Callout */}
          <div className="mt-16 p-8 bg-blue-50 border border-blue-200 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-left">
              <h3 className="text-xl font-bold text-slate-900">
                Want to Show Us Your Space for an Online Estimate?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Snap 2–3 photos or a video on WhatsApp. We will evaluate and reply with a clear quote in minutes.
              </p>
            </div>

            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-xs uppercase tracking-wider rounded-md shadow-xs whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Send Photos on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
