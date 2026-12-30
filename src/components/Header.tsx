import React, { useState } from 'react';
import { Phone, MessageCircle, Menu, X, Download, ShieldCheck } from 'lucide-react';
import { BRAND } from '../data/siteContent.ts';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onOpenQuote: () => void;
  onOpenExport: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onOpenQuote,
  onOpenExport,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', id: 'home' },
    { label: 'Services', id: 'services' },
    { label: 'Service Areas', id: 'service-areas' },
    { label: 'About Us', id: 'about' },
    { label: 'Contact', id: 'contact' },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-100 shadow-xs">
      {/* Client's Signature Blue Promotional Announcement Bar */}
      <div className="bg-[#0056D2] text-white text-xs sm:text-sm py-2 px-3 sm:px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 truncate">
            <span className="font-semibold tracking-wide hidden sm:inline">
              A cleaner space starts here — request your cleaning quote today.
            </span>
            <span className="font-semibold tracking-wide sm:hidden truncate">
              A cleaner space starts here
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium shrink-0">
            <a
              href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}
              className="hidden sm:inline-flex items-center gap-1.5 text-blue-100 hover:text-white transition-colors"
              aria-label="Call Dr. Q"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{BRAND.phone}</span>
            </a>
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#25D366] text-white px-2.5 py-0.5 rounded-sm hover:brightness-105 transition-all text-xs font-semibold"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current" />
              <span>WhatsApp 24/7</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-8">
          {/* Brand Logo Zone - Official client logo unaltered */}
          <div className="flex items-center shrink-0">
            <button
              onClick={() => handleLinkClick('home')}
              className="flex items-center gap-3 text-left focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md"
              aria-label="Dr. Q Cleaning and Fumigation Services Home"
            >
              <img
                src={BRAND.logoUrl}
                alt="Dr. Q Cleaning & Fumigation Services"
                className="h-12 sm:h-14 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-700">
            {navLinks.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`relative py-2 whitespace-nowrap transition-colors hover:text-[#0056D2] ${
                    isActive ? 'text-[#0056D2] font-semibold' : ''
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0056D2] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Actions Zone */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            {/* WordPress Export Action */}
            <button
              onClick={onOpenExport}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#0056D2] bg-slate-100 hover:bg-blue-50 border border-slate-200 rounded-md transition-colors whitespace-nowrap"
              title="Download WordPress Theme & Standalone HTML ZIP"
            >
              <Download className="w-3.5 h-3.5" />
              <span>WordPress / ZIP Export</span>
            </button>

            {/* Primary Action Button */}
            <button
              onClick={onOpenQuote}
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-bold text-white bg-[#0056D2] hover:bg-[#0043A8] rounded-md shadow-xs transition-colors whitespace-nowrap"
            >
              Request a Quote
            </button>
          </div>

          {/* Mobile Menu Hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onOpenExport}
              className="p-2 text-slate-700 hover:text-blue-600 bg-slate-100 rounded-md"
              title="Export WordPress & ZIP"
              aria-label="Export ZIP"
            >
              <Download className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-blue-600 focus:outline-hidden"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3 shadow-lg">
          <div className="grid grid-cols-1 gap-1">
            {navLinks.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`text-left px-3 py-2.5 rounded-md text-base font-medium ${
                    isActive
                      ? 'bg-blue-50 text-[#0056D2] font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* Mobile Specific Service Quick Links */}
          <div className="pt-2 border-t border-slate-100">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider px-3">
              Specialized Services
            </span>
            <div className="grid grid-cols-2 gap-1 mt-1 text-xs">
              <button
                onClick={() => handleLinkClick('residential-cleaning')}
                className="text-left px-3 py-2 text-slate-600 hover:text-blue-600 truncate"
              >
                Residential Cleaning
              </button>
              <button
                onClick={() => handleLinkClick('commercial-cleaning')}
                className="text-left px-3 py-2 text-slate-600 hover:text-blue-600 truncate"
              >
                Commercial Cleaning
              </button>
              <button
                onClick={() => handleLinkClick('recurring-cleaning')}
                className="text-left px-3 py-2 text-slate-600 hover:text-blue-600 truncate"
              >
                Recurring Maid Service
              </button>
              <button
                onClick={() => handleLinkClick('fumigation')}
                className="text-left px-3 py-2 text-slate-600 hover:text-blue-600 truncate"
              >
                Pest Fumigation
              </button>
            </div>
          </div>

          <div className="pt-2 space-y-2">
            <button
              onClick={() => {
                onOpenQuote();
                setMobileMenuOpen(false);
              }}
              className="w-full py-3 text-center text-sm font-bold text-white bg-[#0056D2] rounded-md shadow-xs"
            >
              Request a Free Quote
            </button>
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-2.5 text-sm font-semibold text-white bg-[#25D366] rounded-md"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp ({BRAND.phone})</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
