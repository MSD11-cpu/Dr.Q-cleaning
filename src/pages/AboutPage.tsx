import React from 'react';
import { ShieldCheck, CheckCircle2, Users, HeartHandshake, Award, Sparkles, Phone, MessageCircle } from 'lucide-react';
import { BRAND, VISIT_INCLUSIONS, WHY_CHOOSE_US } from '../data/siteContent.ts';

interface AboutPageProps {
  onOpenQuote: () => void;
  onNavigate: (page: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenQuote, onNavigate }) => {
  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="py-16 sm:py-20 bg-hero-glow border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0056D2] bg-blue-50 px-3 py-1 rounded-full mb-4 border border-blue-200">
            <Users className="w-3.5 h-3.5" />
            <span>About Dr. Q Cleaning & Fumigation</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Professional People. Professional Service.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Inviting a cleaning company into your home or workplace requires trust. At Dr. Q Cleaning Services, our mission is to deliver an experience that makes you feel completely respected, comfortable, and confident in the people working in your space.
          </p>
        </div>
      </section>

      {/* Main Narrative & Real Team Image */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0056D2]">
                Our Philosophy
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Good Cleaning Is About More Than Just the Final Result
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                We know how busy life in Lagos can be. Between traffic, demanding careers, business operations, and family obligations, maintaining a clean and healthy living or working environment can easily become an overwhelming burden.
              </p>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                That is where <strong>Dr. Q Cleaning Services</strong> steps in. Known affectionately as <em>"The Cleaning Doctor's"</em>, we approach spaces with diagnostic precision. We don't just push dirt around with dirty water; we use industrial rotary floor scrubbers, high-temperature steam machines, and eco-certified chemicals that eliminate microbes, stains, and odors at the source.
              </p>

              <div className="pt-2 grid grid-cols-2 gap-4 border-t border-slate-100">
                <div className="p-4 bg-slate-50 rounded-xl">
                  <div className="text-2xl font-black text-[#0056D2]">100%</div>
                  <div className="text-xs text-slate-600 mt-1 font-semibold">Uniformed & Vetted Staff</div>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl">
                  <div className="text-2xl font-black text-[#0056D2]">24/7</div>
                  <div className="text-xs text-slate-600 mt-1 font-semibold">Support Across Lagos</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-slate-100">
                <img
                  src={BRAND.teamImageUrl}
                  alt="Meet Dr. Q Cleaning Teams AKA The Cleaning Doctors"
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="p-4 bg-slate-900 text-white text-xs flex items-center justify-between">
                  <span className="font-semibold">The Cleaning Doctor's Crew</span>
                  <span className="text-blue-400">Lagos Island, Nigeria</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Equipment & Standards */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0056D2]">
              Hospital-Grade Standards
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              Industrial Equipment Meets Eco-Friendly Care
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              A mop and cloth alone cannot deep clean. Here is what makes Dr. Q’s toolkit superior:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#0056D2] flex items-center justify-center font-bold text-lg mb-4">
                01
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Rotary Floor Scrubbers
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Industrial motor-driven pads lift microscopic grime, dirt, and paint residue from ceramic tiles, marble, and concrete floors without scratching.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#0056D2] flex items-center justify-center font-bold text-lg mb-4">
                02
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Steam Extraction Machines
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                High-temperature pressurized steam penetrates deep into sofa upholstery, mattresses, and carpets, sanitizing fibers and lifting oil and food stains.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#0056D2] flex items-center justify-center font-bold text-lg mb-4">
                03
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Certified Fogging Fumigation
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Low-toxicity, non-residual insecticides applied with thermal fogging devices that penetrate wall cavities and dark ceiling recesses to eradicate pests.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet The Uniformed Crew Hero Image */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl overflow-hidden bg-slate-900 text-white grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 p-8 sm:p-12 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
                Always Ready to Deploy
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Uniformed, Punctual, and Professional
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                When you book Dr. Q, our technicians arrive in branded uniforms with full safety gear, masks, and their own extension reels, machines, and fresh supplies. You never have to scramble to supply detergents or equipment.
              </p>

              <div className="pt-2">
                <button
                  onClick={onOpenQuote}
                  className="px-6 py-3 bg-[#0056D2] hover:bg-blue-600 text-white font-bold text-xs uppercase tracking-wider rounded-md"
                >
                  Book Our Team Today
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <img
                src={BRAND.heroImageUrl}
                alt="Dr. Q Technicians ready on site"
                className="w-full h-full min-h-[380px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
