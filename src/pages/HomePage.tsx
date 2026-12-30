import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  CheckCircle2,
  Clock,
  MapPin,
  ChevronDown,
  Phone,
  Calendar,
  Layers,
  Award,
  Users
} from 'lucide-react';
import {
  BRAND,
  SERVICES,
  VISIT_INCLUSIONS,
  WHY_CHOOSE_US,
  BOOKING_STEPS,
  GALLERY_ITEMS,
  REVIEWS,
  FAQS,
  LAGOS_AREAS,
} from '../data/siteContent.ts';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider.tsx';

interface HomePageProps {
  onNavigate: (page: string) => void;
  onOpenQuote: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenQuote,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const coreServices = SERVICES.slice(0, 4);
  const specialistServices = SERVICES.slice(4);

  return (
    <div className="bg-white">
      {/* HERO SECTION - Styled to match client reference design */}
      <section className="relative pt-12 pb-20 sm:pt-16 sm:pb-28 bg-hero-glow overflow-hidden border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            {/* Tagline / Subtitle */}
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-700 bg-blue-50 px-3 py-1 rounded-full mb-6 border border-blue-200/60">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>Dr. Q Cleaning & Fumigation Services · Lagos</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight text-balance">
              A Cleaner, Healthier Space for Your Home or Business
            </h1>

            {/* Supporting Message */}
            <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Professional residential and commercial cleaning, recurring cleaning services and fumigation in Lagos. Let Dr. Q help you enjoy a cleaner, healthier and better-maintained space.
            </p>

            {/* Call to Actions */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={onOpenQuote}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 text-base font-bold text-white bg-[#0056D2] hover:bg-[#0043A8] rounded-md shadow-md hover:shadow-lg transition-all"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-bold text-slate-800 bg-white hover:bg-slate-50 border border-slate-200 rounded-md shadow-xs transition-all hover:border-emerald-500 hover:text-emerald-700"
              >
                <MessageCircle className="w-5 h-5 text-[#25D366] fill-current" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Trust Markers Bar */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-slate-600">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Uniformed & Vetted Crew
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Eco-Friendly Supplies
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Modern Machine Scrubbers
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> 24/7 Availability Across Lagos
              </span>
            </div>
          </div>

          {/* Hero Image Showcase - The genuine 4 Dr. Q uniformed technicians */}
          <div className="mt-12 sm:mt-16 max-w-5xl mx-auto">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100">
              <img
                src={BRAND.heroImageUrl}
                alt="Dr. Q professional cleaning crew in royal blue uniforms with industrial scrubbers and vacuums in Lagos"
                className="w-full h-auto max-h-[540px] object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-0 inset-x-0 bg-linear-to-t from-slate-950/80 via-slate-950/40 to-transparent p-6 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-300">
                    The Cleaning Doctor's On Duty
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold">
                    Professional Residential & Commercial Cleaning Team
                  </h3>
                  <p className="text-xs text-slate-200 mt-0.5">
                    Equipped with rotary floor machines, industrial extraction vacuums, and eco-safe solutions.
                  </p>
                </div>
                <button
                  onClick={onOpenQuote}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0056D2] hover:bg-blue-600 text-white text-xs font-bold rounded shadow-sm shrink-0"
                >
                  Book This Team
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SPECIAL MAID OFFER BANNER */}
      <section className="bg-blue-50/80 border-b border-blue-100 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-5 rounded-xl border border-blue-200 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 font-bold">
                ★
              </div>
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#0056D2]">
                  Special Maid Service Offer
                </span>
                <h4 className="text-base sm:text-lg font-bold text-slate-900">
                  Get Your Personal Verified Maid in Lagos Today!
                </h4>
                <p className="text-xs text-slate-600">
                  Reclaim your peace of mind with recurring weekly or bi-weekly scheduled home maintenance.
                </p>
              </div>
            </div>

            <button
              onClick={() => onNavigate('recurring-cleaning')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0056D2] hover:bg-[#0043A8] text-white text-xs font-bold rounded-md whitespace-nowrap shadow-xs"
            >
              <span>Explore Maid Service</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* CORE SERVICES SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0056D2]">
              What We Can Do For You
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
              Our Professional Cleaning Services in Lagos
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              From routine apartment cleaning to commercial deep cleans, sofa steam extraction, and certified fumigation, every service is carried out on site by our trained crew.
            </p>
          </div>

          {/* 4 Main Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreServices.map((svc) => (
              <div
                key={svc.id}
                className="group flex flex-col bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all hover:border-blue-400"
              >
                <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
                  <img
                    src={svc.image}
                    alt={svc.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs text-xs font-bold px-2.5 py-1 rounded text-slate-800 shadow-xs">
                    {svc.category.toUpperCase()}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#0056D2] transition-colors">
                      {svc.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                      {svc.shortDesc}
                    </p>
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <button
                      onClick={() => onNavigate(svc.slug)}
                      className="text-xs font-bold text-[#0056D2] group-hover:text-blue-800 flex items-center gap-1"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={onOpenQuote}
                      className="text-xs text-slate-600 hover:text-slate-900 underline"
                    >
                      Get Quote
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Specialist Services Row */}
          <div className="mt-12">
            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Layers className="w-5 h-5 text-blue-600" />
              <span>Specialist Cleaning Solutions</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {specialistServices.map((svc) => (
                <div
                  key={svc.id}
                  onClick={() => onNavigate(svc.slug)}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-blue-400 hover:shadow-xs transition-all cursor-pointer flex items-center gap-3.5"
                >
                  <img
                    src={svc.image}
                    alt={svc.title}
                    className="w-14 h-14 rounded-lg object-cover shrink-0 border border-slate-200"
                    referrerPolicy="no-referrer"
                  />
                  <div className="min-w-0">
                    <h4 className="text-sm font-bold text-slate-900 truncate">
                      {svc.title}
                    </h4>
                    <p className="text-xs text-slate-500 truncate mt-0.5">
                      {svc.shortDesc}
                    </p>
                    <span className="text-[11px] font-semibold text-[#0056D2] mt-1 inline-flex items-center gap-0.5">
                      Learn more →
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 text-center">
            <button
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider rounded-md"
            >
              <span>Explore All Cleaning Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* WHAT EVERY VISIT INCLUDES */}
      <section className="py-16 bg-slate-50 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0056D2]">
              Standard of Excellence
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1.5">
              What Every Dr. Q Visit Includes
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Every job is handled with rigorous care, certified tools, and upfront communication.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VISIT_INCLUSIONS.map((item, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs flex items-start gap-4"
              >
                <div className="w-8 h-8 rounded-full bg-blue-100 text-[#0056D2] flex items-center justify-center shrink-0 font-bold text-sm">
                  ✓
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE DR. Q? */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0056D2]">
                Why Dr. Q?
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Cleaning Should Be One Less Thing to Worry About.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                You don’t need another thing on your to-do list. You need a cleaning company that makes the entire process simple, transparent, and completely dependable.
              </p>

              <div className="p-4 bg-blue-50/70 border border-blue-200 rounded-xl space-y-2">
                <span className="text-xs font-bold text-blue-900 uppercase">
                  People You Can Trust In Your Space
                </span>
                <p className="text-xs text-blue-800 leading-relaxed">
                  Inviting cleaners into your private home or workplace requires trust. That is why our technicians are background-vetted, uniformed, respectful, and trained to respect your privacy.
                </p>
              </div>

              <div className="pt-2 flex items-center gap-4">
                <button
                  onClick={onOpenQuote}
                  className="px-6 py-3 bg-[#0056D2] hover:bg-[#0043A8] text-white text-xs font-bold rounded-md"
                >
                  Let Dr. Q Handle It
                </button>
                <a
                  href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}
                  className="text-xs font-bold text-slate-700 hover:text-[#0056D2] flex items-center gap-1.5"
                >
                  <Phone className="w-4 h-4 text-blue-600" />
                  <span>Call {BRAND.phone}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WHY_CHOOSE_US.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl border border-slate-200 bg-white hover:border-blue-400 transition-colors shadow-xs"
                >
                  <div className="text-xs font-bold uppercase tracking-wider text-[#0056D2] mb-1">
                    0{idx + 1}. Benefit
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BEFORE AND AFTER INTERACTIVE SLIDER */}
      <section className="py-16 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BeforeAfterSlider />
        </div>
      </section>

      {/* REAL WORK / PROJECT GALLERY SHOWCASE */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0056D2]">
                Our Work Across Lagos
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-1">
                Real Cleaning Projects & Jobs
              </h2>
              <p className="text-sm text-slate-600 mt-2 max-w-xl">
                Recent photographs from apartments, executive offices, outdoor spaces, gyms, and fumigation treatments across Lagos.
              </p>
            </div>

            <button
              onClick={() => onNavigate('gallery')}
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-slate-300 text-xs font-bold rounded-md hover:border-slate-400 text-slate-700"
            >
              <span>View Full Gallery ({GALLERY_ITEMS.length}+ Photos)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {GALLERY_ITEMS.slice(0, 8).map((item, idx) => (
              <div
                key={idx}
                className="group relative rounded-xl overflow-hidden aspect-square bg-slate-100 border border-slate-200"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-3 flex flex-col justify-end text-white">
                  <span className="text-[10px] font-bold uppercase text-blue-300">
                    {item.category}
                  </span>
                  <p className="text-xs font-semibold leading-tight mt-0.5">
                    {item.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEET THE TEAM - "MEET DR. Q TEAMS AKA THE CLEANING DOCTOR'S" */}
      <section className="py-16 bg-blue-50/50 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 rounded-2xl overflow-hidden shadow-lg border-2 border-white">
              <img
                src={BRAND.teamImageUrl}
                alt="Meet DR. Q Teams AKA The Cleaning Doctor's"
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-100/70 px-3 py-1 rounded-full">
                <Users className="w-3.5 h-3.5" />
                <span>Our Dedicated Technicians</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Meet Dr. Q Teams AKA "The Cleaning Doctor's"
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Good cleaning is about more than just the spotless result at the end of the day—it is also about how the customer is treated throughout the entire experience.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Our technicians are courteous, uniformed, thoroughly vetted, and passionate about turning cluttered, dusty spaces into pristine environments where you can breathe easy.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  onClick={onOpenQuote}
                  className="px-6 py-2.5 bg-[#0056D2] text-white text-xs font-bold rounded-md hover:bg-blue-800"
                >
                  Book Our Technicians
                </button>
                <button
                  onClick={() => onNavigate('about')}
                  className="px-5 py-2.5 bg-white border border-slate-300 text-slate-700 text-xs font-bold rounded-md hover:bg-slate-50"
                >
                  Learn More About Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW TO BOOK - 6 SIMPLE STEPS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0056D2]">
              How It Works
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-1">
              How to Book The Cleaning Doctor's
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              It is as easy as 1, 2, 3. Booking a cleaning with Dr. Q takes one simple call or WhatsApp message.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BOOKING_STEPS.map((step) => (
              <div
                key={step.number}
                className="p-6 rounded-xl border border-slate-200 bg-white hover:border-blue-400 hover:shadow-xs transition-all relative"
              >
                <div className="w-10 h-10 rounded-full bg-blue-50 text-[#0056D2] font-black text-sm flex items-center justify-center mb-4 border border-blue-200">
                  {step.number}
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#25D366] hover:bg-[#1EBE5D] text-white text-sm font-bold rounded-md shadow-md"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Book via WhatsApp ({BRAND.phone})</span>
            </a>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS / GOOGLE REVIEWS */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
              What Our Customers Say
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-1">
              Don’t Just Take Our Word For It
            </h2>
            <p className="text-sm text-slate-300 mt-2">
              Verified feedback from homeowners, corporate managers, and families who rely on Dr. Q across Lagos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((rev, idx) => (
              <div
                key={idx}
                className="bg-slate-800/80 border border-slate-700 p-6 rounded-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400 text-sm mb-3">
                    {'★'.repeat(rev.rating)}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed italic">
                    "{rev.text}"
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-700/60 flex items-center justify-between text-xs">
                  <div>
                    <strong className="block text-white font-bold">{rev.name}</strong>
                    <span className="text-slate-400">{rev.location}</span>
                  </div>
                  <span className="text-[11px] text-blue-400 font-semibold">
                    {rev.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LAGOS SERVICE AREAS */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 sm:p-10">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0056D2]">
                Serving Customers Across Lagos
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
                Professional Cleaning Where You Need It
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Dr. Q Cleaning Services serves residential and commercial customers across prime Lagos districts with rapid on-site arrival:
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {LAGOS_AREAS.map((area) => (
                <span
                  key={area}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-300 rounded-md text-xs font-semibold text-slate-800 shadow-2xs"
                >
                  <MapPin className="w-3.5 h-3.5 text-blue-600" />
                  {area}
                </span>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600">
              <button
                onClick={() => onNavigate('service-areas')}
                className="text-[#0056D2] font-bold hover:underline text-left"
              >
                View Detailed Lagos Neighborhood Coverage & Times →
              </button>
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#25D366] font-bold hover:underline"
              >
                Send your location on WhatsApp to confirm availability →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQS ACCORDION */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0056D2]">
              Got Questions?
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Before you book, here is everything you need to know about our services, pricing, and procedures.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-2xs"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full text-left p-5 flex items-center justify-between gap-4 font-bold text-slate-900 text-sm sm:text-base hover:text-blue-600 transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-blue-600' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CONVERSION CTA */}
      <section className="py-20 bg-[#0056D2] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Ready to Reclaim Your Space and Peace of Mind?
          </h2>
          <p className="text-base sm:text-lg text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Let Dr. Q take cleaning off your shoulders. Book online in 2 minutes or chat directly with our team on WhatsApp for upfront pricing.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={onOpenQuote}
              className="w-full sm:w-auto px-8 py-3.5 bg-white text-[#0056D2] font-bold text-sm rounded-md shadow-md hover:bg-blue-50 transition-colors"
            >
              Get Your Free Instant Quote
            </button>
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm rounded-md shadow-md transition-colors"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span>Chat on WhatsApp ({BRAND.phone})</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
