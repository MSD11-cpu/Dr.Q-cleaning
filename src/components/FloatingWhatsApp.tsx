import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { BRAND } from '../data/siteContent.ts';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [quickMsg, setQuickMsg] = useState('Hi Dr. Q, I would like to get a cleaning quote for my space in Lagos.');

  const handleSend = () => {
    const encoded = encodeURIComponent(quickMsg);
    window.open(`https://wa.me/2348137361625?text=${encoded}`, '_blank');
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {/* Popover Bubble */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-88 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200">
          <div className="bg-[#075E54] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src={BRAND.logoUrl}
                  alt="Dr. Q"
                  className="w-10 h-10 rounded-full object-cover bg-white p-0.5 border"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#25D366] border-2 border-white rounded-full"></span>
              </div>
              <div>
                <h4 className="font-bold text-sm leading-tight">Dr. Q Cleaning Services</h4>
                <p className="text-xs text-emerald-200">The Cleaning Doctor's · Online 24/7</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white p-1"
              aria-label="Close WhatsApp chat popup"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-4 bg-[#E5DDD5]/30 space-y-3">
            <div className="bg-white rounded-lg p-3 shadow-xs text-xs text-slate-800 max-w-[90%]">
              <p className="font-medium">
                Hello! 👋 Welcome to Dr. Q Cleaning & Fumigation Services Lagos.
              </p>
              <p className="mt-1 text-slate-600">
                How can we help make your home or office spotless today?
              </p>
              <span className="text-[10px] text-slate-400 block text-right mt-1">24/7 Support</span>
            </div>
          </div>

          <div className="p-3 bg-white border-t border-slate-100 flex items-center gap-2">
            <input
              type="text"
              value={quickMsg}
              onChange={(e) => setQuickMsg(e.target.value)}
              placeholder="Type message..."
              className="flex-1 text-xs px-3 py-2 border border-slate-300 rounded-full focus:outline-hidden focus:border-[#25D366]"
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <button
              onClick={handleSend}
              className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:brightness-105 shrink-0"
              aria-label="Send WhatsApp message"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Persistent Button Matching Client Staging Reference */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 px-4 py-3 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full shadow-xl transition-all transform hover:scale-105 focus:outline-hidden focus-visible:ring-4 focus-visible:ring-emerald-300 group"
        aria-label="Chat with Dr. Q on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
        <span className="text-sm font-bold tracking-wide hidden sm:inline">
          Chat with us
        </span>
      </button>
    </div>
  );
};
