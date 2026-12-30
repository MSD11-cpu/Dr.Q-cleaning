import React, { useState } from 'react';
import { MapPin, Phone, MessageCircle, CheckCircle2, ShieldCheck, Clock, Search, ArrowRight } from 'lucide-react';
import { BRAND, LAGOS_AREAS } from '../data/siteContent.ts';

interface ServiceAreasPageProps {
  onOpenQuote: () => void;
  onNavigate: (page: string) => void;
}

interface AreaDetail {
  id: string;
  name: string;
  zone: 'Island' | 'Mainland' | 'Peninsula';
  responseTime: string;
  popularServices: string[];
  description: string;
  keywords: string[];
}

const LAGOS_DISTRICT_DETAILS: AreaDetail[] = [
  {
    id: 'lekki',
    name: 'Lekki (Phase 1, Phase 2, Osapa & Chevron)',
    zone: 'Island',
    responseTime: 'Under 45 mins dispatch',
    popularServices: ['Residential Duplex Cleaning', 'Sofa Steam Extraction', 'Deep Clean Post-Renovation', 'Mosquito Fumigation'],
    description: 'Dr. Q provides daily residential apartment, duplex, and Airbnb short-let cleaning across Lekki Phase 1, Admiralty Way, Freedom Way, Osapa London, and Chevron Drive. Same-day emergency cleaners and weekend appointments available.',
    keywords: ['cleaning service in Lekki', 'home cleaners Lekki Phase 1', 'fumigation services Chevron', 'deep cleaning Osapa London'],
  },
  {
    id: 'ikoyi',
    name: 'Ikoyi & Banana Island',
    zone: 'Island',
    responseTime: 'Priority dispatch',
    popularServices: ['Luxury Penthouse Deep Clean', 'Executive Office Maintenance', 'Marble Floor Scrubbing', 'Odourless Pest Control'],
    description: 'White-glove executive cleaning and fumigation services for high-end residential estates, luxury waterfront penthouses, and corporate diplomatic residences in Ikoyi, Banana Island, Parkview Estate, and Old Ikoyi.',
    keywords: ['cleaning company Ikoyi', 'cleaners Banana Island', 'luxury maid service Parkview', 'office cleaning Ikoyi'],
  },
  {
    id: 'vi',
    name: 'Victoria Island (VI) & Oniru',
    zone: 'Island',
    responseTime: 'Under 30 mins dispatch',
    popularServices: ['Corporate Office Janitorial', 'Commercial Restroom Sanitation', 'Short-let Turnover', 'Restaurant Degreasing'],
    description: 'Rapid on-demand cleaning for corporate headquarters, financial institutions, co-working spaces, and upscale residential flats across Victoria Island, Adeola Odeku, Akin Adesola, and Oniru Private Estate.',
    keywords: ['office cleaning Victoria Island', 'commercial cleaners VI Lagos', 'Airbnb turnover Oniru', 'janitorial services VI'],
  },
  {
    id: 'ajah',
    name: 'Ajah, Badore & Sangotedo',
    zone: 'Peninsula',
    responseTime: 'Under 60 mins dispatch',
    popularServices: ['Move-in / Move-out Cleaning', 'Family Home Deep Clean', 'Termite Eradication', 'Balcony Pressure Washing'],
    description: 'Complete residential cleaning and post-construction scrubbing for new homeowners, tenants, and families across Ajah, Abraham Adesanya, Badore, Sangotedo, and Monastery Road.',
    keywords: ['cleaning service Ajah', 'move in cleaning Sangotedo', 'fumigation company Badore', 'home cleaning Abraham Adesanya'],
  },
  {
    id: 'ikeja',
    name: 'Ikeja GRA, Allen & Maryland',
    zone: 'Mainland',
    responseTime: 'Scheduled & Same-Day',
    popularServices: ['Commercial Facility Cleaning', 'Corporate Headquarters Janitorial', 'Warehouse Fumigation', 'Sofa & Carpet Shampooing'],
    description: 'Professional commercial and residential cleaning solutions serving Lagos mainland business hubs including Ikeja GRA, Allen Avenue, Opebi, Alausa Secretariat area, and Maryland.',
    keywords: ['cleaning company Ikeja GRA', 'office cleaners Ikeja', 'fumigation services Maryland Lagos', 'carpet cleaning Opebi'],
  },
  {
    id: 'surulere',
    name: 'Surulere, Yaba & Gbagada',
    zone: 'Mainland',
    responseTime: 'Scheduled & Same-Day',
    popularServices: ['Standard Routine Maintenance', 'Upholstery Stain Removal', 'Bed Bug Heat & Spray Treatment', 'Apartment Deep Clean'],
    description: 'Affordable, reliable cleaning and pest control services for family residences, student accommodation, and commercial tech hubs in Surulere (Adeniran Ogunsanya, Bode Thomas), Yaba, and Gbagada.',
    keywords: ['cleaners Surulere', 'pest control Yaba Lagos', 'house cleaning Gbagada', 'fumigation service Bode Thomas'],
  },
];

export const ServiceAreasPage: React.FC<ServiceAreasPageProps> = ({ onOpenQuote, onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedZone, setSelectedZone] = useState<'All' | 'Island' | 'Mainland' | 'Peninsula'>('All');

  const filteredAreas = LAGOS_DISTRICT_DETAILS.filter((area) => {
    const matchesSearch =
      area.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      area.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      area.keywords.some((k) => k.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesZone = selectedZone === 'All' || area.zone === selectedZone;
    return matchesSearch && matchesZone;
  });

  return (
    <div className="bg-white">
      {/* Heavy Local SEO Structured Schema in Head */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': ['LocalBusiness', 'HomeAndConstructionBusiness', 'ProfessionalService'],
            name: BRAND.name,
            telephone: BRAND.phone,
            email: BRAND.email,
            address: {
              '@type': 'PostalAddress',
              streetAddress: '87 Tokunbo Street',
              addressLocality: 'Lagos Island',
              addressRegion: 'Lagos',
              postalCode: '101223',
              addressCountry: 'NG',
            },
            areaServed: LAGOS_AREAS.map((area) => ({
              '@type': 'Place',
              name: `${area}, Lagos`,
            })),
            serviceArea: {
              '@type': 'GeoCircle',
              geoMidpoint: {
                '@type': 'GeoCoordinates',
                latitude: 6.455027,
                longitude: 3.394179,
              },
              geoRadius: '45000',
            },
            priceRange: '₦₦',
          }),
        }}
      />

      {/* Hero Header */}
      <section className="py-16 sm:py-20 bg-hero-glow border-b border-slate-100 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0056D2] bg-blue-50 px-3 py-1 rounded-full mb-4 border border-blue-200">
            <MapPin className="w-3.5 h-3.5" />
            <span>Local Lagos Coverage & Fast Dispatch</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Cleaning & Fumigation Services Across Lagos, Nigeria
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            From Lekki, Ikoyi, and Victoria Island to Ikeja, Ajah, and Surulere. Dr. Q's uniformed cleaning doctors arrive fully equipped right at your doorstep.
          </p>

          {/* Quick Search & Zone Filter Bar */}
          <div className="mt-8 max-w-xl mx-auto flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search your Lagos area (e.g. Lekki, Ikoyi, Chevron, Ikeja)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full text-xs sm:text-sm pl-10 pr-4 py-3 rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden shadow-2xs"
              />
            </div>
            <div className="flex gap-1 justify-center p-1 bg-slate-100 rounded-lg text-xs font-semibold">
              {(['All', 'Island', 'Peninsula', 'Mainland'] as const).map((z) => (
                <button
                  key={z}
                  onClick={() => setSelectedZone(z)}
                  className={`px-3 py-2 rounded-md transition-all ${
                    selectedZone === z ? 'bg-white text-slate-900 shadow-xs font-bold' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {z}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main District Cards */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAreas.map((area) => (
              <div
                key={area.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-lg transition-all hover:border-blue-400 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-1 rounded">
                      {area.zone} Lagos
                    </span>
                    <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {area.responseTime}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900">
                    {area.name}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {area.description}
                  </p>

                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-1.5">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                      Common Local Bookings:
                    </span>
                    {area.popularServices.map((svc, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                        <span>{svc}</span>
                      </div>
                    ))}
                  </div>

                  {/* Keyword Tags for SEO & Trust */}
                  <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                    {area.keywords.map((kw, i) => (
                      <span key={i} className="text-[10px] text-slate-500 bg-slate-50 border border-slate-200 px-2 py-0.5 rounded">
                        #{kw}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <a
                    href={`https://wa.me/2348137361625?text=${encodeURIComponent(
                      `Hello Dr. Q, I need cleaning services in ${area.name}. Can you give me a quote?`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#25D366] hover:underline"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>WhatsApp Dispatch</span>
                  </a>

                  <button
                    onClick={onOpenQuote}
                    className="px-3 py-1.5 bg-[#0056D2] hover:bg-blue-700 text-white text-xs font-bold rounded shadow-xs"
                  >
                    Get Quote
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* All Lagos Areas Badge Strip */}
          <div className="mt-16 bg-slate-50 border border-slate-200 rounded-2xl p-8">
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              All Supported Lagos Communities & Environs
            </h3>
            <p className="text-xs text-slate-600 mb-4">
              If your street, estate, or neighborhood is anywhere in Lagos, our mobile van crew can reach you:
            </p>
            <div className="flex flex-wrap gap-2 text-xs font-medium text-slate-700">
              {LAGOS_AREAS.map((loc) => (
                <span key={loc} className="bg-white border border-slate-200 px-3 py-1 rounded-md shadow-2xs">
                  📍 {loc}
                </span>
              ))}
              <span className="bg-white border border-slate-200 px-3 py-1 rounded-md shadow-2xs">📍 Opebi</span>
              <span className="bg-white border border-slate-200 px-3 py-1 rounded-md shadow-2xs">📍 Maryland</span>
              <span className="bg-white border border-slate-200 px-3 py-1 rounded-md shadow-2xs">📍 Yaba Tech Hub</span>
              <span className="bg-white border border-slate-200 px-3 py-1 rounded-md shadow-2xs">📍 Magodo Phase 1 & 2</span>
              <span className="bg-white border border-slate-200 px-3 py-1 rounded-md shadow-2xs">📍 Ogudu GRA</span>
              <span className="bg-white border border-slate-200 px-3 py-1 rounded-md shadow-2xs">📍 Festac Town</span>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <span className="text-slate-600">Need cleaners outside these areas?</span>
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0056D2] font-bold hover:underline"
              >
                Send your location on WhatsApp to confirm immediate availability →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-[#0056D2] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Need Cleaning or Fumigation Anywhere in Lagos?
          </h2>
          <p className="text-sm sm:text-base text-blue-100 max-w-xl mx-auto">
            Book now and our uniformed crew will arrive on site with all required machinery, extractors, and supplies.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={onOpenQuote}
              className="px-6 py-3 bg-white text-[#0056D2] font-bold text-xs uppercase tracking-wider rounded-md shadow-md hover:bg-blue-50"
            >
              Get Instant Upfront Quote
            </button>
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider rounded-md shadow-md hover:brightness-105"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>WhatsApp Dispatch (0813 736 1625)</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
