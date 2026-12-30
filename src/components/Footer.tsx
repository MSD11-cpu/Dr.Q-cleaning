import React from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, Instagram, ShieldCheck, ArrowRight } from 'lucide-react';
import { BRAND, SERVICES, LAGOS_AREAS } from '../data/siteContent.ts';

interface FooterProps {
  onNavigate: (page: string) => void;
  onOpenQuote: () => void;
  onOpenExport: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenQuote,
  onOpenExport,
}) => {
  const handleNav = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={BRAND.logoUrl}
                alt="Dr. Q Cleaning and Fumigation Services"
                className="h-14 w-auto object-contain bg-white rounded-md p-1"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Dr. Q Cleaning & Fumigation Services (The Cleaning Doctor’s) is Lagos’ premier residential, commercial, recurring maid, and pest eradication specialists. We reclaim your time with guaranteed hygienic standards.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:brightness-110 transition-transform hover:scale-105"
                aria-label="Dr. Q WhatsApp"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
              </a>
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-linear-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center hover:brightness-110 transition-transform hover:scale-105"
                aria-label="Dr. Q Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={BRAND.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 text-white flex items-center justify-center hover:bg-slate-700 transition-transform hover:scale-105 text-xs font-bold"
                aria-label="Dr. Q TikTok"
              >
                TikTok
              </a>
            </div>
          </div>

          {/* Quick Pages */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4">
              Explore Pages
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => handleNav('home')}
                  className="hover:text-blue-400 transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('about')}
                  className="hover:text-blue-400 transition-colors"
                >
                  About Dr. Q
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('services')}
                  className="hover:text-blue-400 transition-colors"
                >
                  Our Cleaning Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('gallery')}
                  className="hover:text-blue-400 transition-colors"
                >
                  Work Gallery & Before/After
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('service-areas')}
                  className="hover:text-blue-400 transition-colors"
                >
                  Lagos Service Areas
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('contact')}
                  className="hover:text-blue-400 transition-colors"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenQuote}
                  className="text-blue-400 font-semibold hover:text-blue-300 transition-colors flex items-center gap-1"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </li>
            </ul>
          </div>

          {/* Core Services */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4">
              Cleaning Solutions
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button
                  onClick={() => handleNav('residential-cleaning')}
                  className="hover:text-blue-400 transition-colors text-left"
                >
                  Residential Cleaning
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('commercial-cleaning')}
                  className="hover:text-blue-400 transition-colors text-left"
                >
                  Commercial & Offices
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('recurring-cleaning')}
                  className="hover:text-blue-400 transition-colors text-left"
                >
                  Recurring Maid Plans
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('fumigation')}
                  className="hover:text-blue-400 transition-colors text-left"
                >
                  Fumigation & Pest Control
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('deep-cleaning')}
                  className="hover:text-blue-400 transition-colors text-left"
                >
                  Deep Restorative Cleaning
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4">
              Get in Touch
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm">
              <li className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>{BRAND.address}</span>
              </li>
              <li className="flex items-center gap-2.5 text-slate-400">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <a
                  href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}
                  className="hover:text-white"
                >
                  {BRAND.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-slate-400">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <a
                  href={`mailto:${BRAND.email}`}
                  className="hover:text-white truncate"
                >
                  {BRAND.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-slate-400">
                <Clock className="w-4 h-4 text-blue-400 shrink-0" />
                <span>{BRAND.hours}</span>
              </li>
            </ul>

            <div className="mt-4 pt-3 border-t border-slate-800">
              <button
                onClick={onOpenExport}
                className="w-full text-left text-xs text-blue-400 hover:text-blue-300 font-semibold"
              >
                📦 Export WordPress Theme & ZIP
              </button>
            </div>
          </div>
        </div>

        {/* Lagos Areas Bar */}
        <div className="py-6 border-b border-slate-800">
          <div className="text-xs text-slate-400">
            <strong className="text-white">Lagos Service Locations:</strong>{' '}
            {LAGOS_AREAS.join(' · ')} · and surrounding Lagos districts.
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span>Built with clean HTML5 & WordPress theme structure</span>
            <span aria-hidden="true">·</span>
            <span>Lagos, Nigeria</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
