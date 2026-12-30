/**
 * Verified Site Content & Brand Data for Dr. Q Cleaning & Fumigation Services
 */

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  category: 'residential' | 'commercial' | 'specialist';
  image: string;
  features: string[];
  idealFor: string;
}

export const BRAND = {
  name: 'Dr. Q Cleaning & Fumigation Services',
  shortName: 'Dr. Q Cleaning',
  nickname: "The Cleaning Doctor's",
  slogan: 'A Cleaner, Healthier Space for Your Home or Business',
  phone: '0813 736 1625',
  phoneDisplay: '+234 813 736 1625',
  phoneAlt: '0704 707 4522',
  whatsappUrl: 'https://wa.me/2348137361625',
  email: 'drqcleaningservices@gmail.com',
  instagram: 'https://www.instagram.com/drq.cleaningservices/',
  tiktok: 'https://www.tiktok.com/@drq.cleaningservices',
  address: '87 Tokunbo Street, Lagos Island, Lagos 101223, Nigeria',
  hours: 'Open 24 hours, 7 days a week',
  logoUrl: '/assets/images/drq-logo.jpg',
  heroImageUrl: '/assets/images/hero_team.jpg',
  teamImageUrl: '/assets/images/team_doctors.jpg',
};

export const LAGOS_AREAS = [
  'Lekki Phase 1',
  'Ikoyi',
  'Victoria Island (VI)',
  'Ajah',
  'Oniru',
  'Ikate',
  'Chevron Drive',
  'Banana Island',
  'Sangotedo',
  'Magodo',
  'Ikeja GRA',
  'Surulere',
  'Lagos Island',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential',
    slug: 'residential-cleaning',
    title: 'Residential Apartment & Home Cleaning',
    shortDesc: 'Thorough cleaning of apartments, flats and duplexes covering kitchens, bathrooms, and living spaces.',
    fullDesc: 'We help busy professionals and families reclaim their time and peace of mind. Our uniformed technicians thoroughly clean kitchens, scrub bathrooms, sanitize floors, dust surfaces, and make living spaces pristine using eco-friendly products safe for family and pets.',
    category: 'residential',
    image: '/assets/images/service_residential.jpg',
    features: [
      'Kitchen degreasing, countertops & sink sanitation',
      'Bathrooms deep scrub, lime & water-stain removal',
      'Dusting of furniture, window sills & skirting boards',
      'Vacuuming and mop sanitation with eco-friendly products',
      'Bed making and waste bin emptying',
    ],
    idealFor: 'Flats, duplexes, bungalows and family residences in Lagos.',
  },
  {
    id: 'deep-clean',
    slug: 'deep-cleaning',
    title: 'Top-to-Bottom Deep Cleaning',
    shortDesc: 'Comprehensive detailed cleaning targeting neglected corners, grout, inside appliances, and upholstery.',
    fullDesc: 'Designed for spaces that need intense, clinical-grade restoration. We tackle built-up grime, inside appliances, wall scuffs, grout lines, high vents, and unreachable areas using industrial extraction and scrubbing machines.',
    category: 'specialist',
    image: '/assets/images/service_deepclean.jpg',
    features: [
      'Rotary floor scrubber machine on tile and hard floors',
      'Behind and inside appliances (oven, fridge, microwave)',
      'High dusting, vents, ceiling fan blades, and lighting',
      'Grout line rejuvenation and heavy limescale descaling',
      'Detailed door frames, switches, handles, and baseboards',
    ],
    idealFor: 'Annual refreshes, festive deep cleans, or severely neglected spaces.',
  },
  {
    id: 'recurring',
    slug: 'recurring-cleaning',
    title: 'Recurring Cleaning & Personal Maid Service',
    shortDesc: 'Flexible weekly, bi-weekly or monthly scheduled maintenance to keep your home continuously spotless.',
    fullDesc: 'Never worry about house chores again. With our recurring maid service, a verified, trained, and uniformed technician visits your home on your schedule so you always return to a fresh, tidy, and peaceful sanctuary.',
    category: 'residential',
    image: '/assets/images/service_standard.jpg',
    features: [
      'Dedicated uniformed technician for consistent quality',
      'Scheduled weekly, bi-weekly, or monthly visits',
      'Discounted recurring rates compared to one-off cleans',
      'All equipment and eco-friendly supplies brought to your door',
      'Easy rescheduling via direct WhatsApp line',
    ],
    idealFor: 'Busy professionals, expats, executives, and growing families.',
  },
  {
    id: 'commercial',
    slug: 'commercial-cleaning',
    title: 'Office & Commercial Workplace Cleaning',
    shortDesc: 'Routine and periodic corporate cleaning for offices, clinics, retail spaces, and corporate facilities.',
    fullDesc: 'Make a powerful first impression on clients and create a hygienic, productive work environment for your team. We provide after-hours or daytime office cleaning tailored to commercial requirements.',
    category: 'commercial',
    image: '/assets/images/service_office.jpg',
    features: [
      'Workstations, desks, conference rooms & reception areas',
      'Restroom sanitation & hygiene paper replenishment',
      'Pantry, coffee station, and kitchen hygiene maintenance',
      'Carpet vacuuming and hard floor buffing/scrubbing',
      'Safe, insured, and discrete uniformed corporate crew',
    ],
    idealFor: 'Corporate offices, co-working spaces, clinics, and retail stores.',
  },
  {
    id: 'fumigation',
    slug: 'fumigation',
    title: 'Professional Fumigation & Pest Control',
    shortDesc: 'Safe, certified eradication of pests, mosquitoes, bed bugs, cockroaches, and termites in Lagos.',
    fullDesc: 'Protect your home or workplace from disease-carrying pests. Our certified fumigators use non-staining, low-odor, eco-compliant insecticides and thermal fogging machines that eliminate infestations at the root without harming your interiors.',
    category: 'specialist',
    image: '/assets/images/service_fumigation.jpg',
    features: [
      'Targeted eradication of bedbugs, cockroaches, termites & rodents',
      'Thermal fogging and residual wall perimeter spraying',
      'Low-odor and quick-drying certified chemical compounds',
      'Preventive barrier treatments against Lagos mosquito breeding',
      'Post-treatment inspection and practical prevention advice',
    ],
    idealFor: 'Residential homes, commercial warehouses, schools, and offices.',
  },
  {
    id: 'move-in',
    slug: 'move-in-cleaning',
    title: 'Move-In & Move-Out Cleaning',
    shortDesc: 'Thorough preparation for tenants, landlords, and homeowners to hand over or settle into a fresh space.',
    fullDesc: 'Moving is stressful enough without having to scrub someone else’s residue. We ensure your new home is disinfected before your furniture arrives, or help you secure your security deposit when moving out.',
    category: 'specialist',
    image: '/assets/images/service_move.jpg',
    features: [
      'Empty space top-to-bottom scrub and dusting',
      'Wardrobes, cabinets, and drawers wiped inside and out',
      'Bathroom disinfection and kitchen deep grease removal',
      'Balconies and entryways pressure washed',
      'Ready for immediate move-in or landlord handover',
    ],
    idealFor: 'Tenants moving into new leases, landlords, and real estate agents.',
  },
  {
    id: 'airbnb',
    slug: 'airbnb-cleaning',
    title: 'Airbnb & Short-Let Turnover Cleaning',
    shortDesc: 'Fast, reliable cleaning between guest stays to maintain 5-star cleanliness ratings and spotless linen.',
    fullDesc: 'A single cleanliness complaint can damage your Airbnb rating. We provide fast, reliable turnaround cleans between guests, complete with hotel-grade bed styling, bathroom restocking, and thorough sanitation.',
    category: 'commercial',
    image: '/assets/images/service_airbnb.jpg',
    features: [
      'Rapid turnaround cleaning between checkout and check-in',
      'Linen changing and pristine bed presentation',
      'Toiletries restocking and guest welcome tray arrangement',
      'Damage and missing item visual spot-checks',
      'Photo confirmation sent to property owner upon completion',
    ],
    idealFor: 'Lekki, Ikoyi and VI short-let hosts and property managers.',
  },
  {
    id: 'sofa-upholstery',
    slug: 'sofa-upholstery-cleaning',
    title: 'Sofa & Upholstery Steam Cleaning',
    shortDesc: 'High-temperature steam extraction to lift deep stains, refresh fabric and condition leather furniture.',
    fullDesc: 'Sofas and fabric dining chairs absorb sweat, dust mites, food spills, and pet dander. Our professional hot water extraction and steam machines lift stubborn stains and rejuvenate upholstery without fabric damage.',
    category: 'specialist',
    image: '/assets/images/service_sofa.jpg',
    features: [
      'Industrial hot-water extraction and steam machines',
      'Gentle, fabric-safe stain lifting agents',
      'Leather conditioning and crack protection',
      'Dining chairs, armchairs, office chairs, and mattresses',
      'Rapid drying time with minimal fabric dampness',
    ],
    idealFor: 'Homes, executive suites, hotels, and office meeting chairs.',
  },
];

export const VISIT_INCLUSIONS = [
  {
    title: 'A Uniformed, Professional Technician',
    desc: 'Trained, vetted, and punctual staff on every single appointment.',
  },
  {
    title: 'Eco-Friendly Cleaning Products',
    desc: 'Environmentally safe formulations gentle for children, pets, and sensitive individuals.',
  },
  {
    title: 'Professional Industrial Equipment',
    desc: 'Rotary floor scrubbers, hot-water extractors, and industrial steam machines.',
  },
  {
    title: 'Supplies Brought to Your Door',
    desc: 'We arrive with all required cleaning detergents, mops, microfiber cloths, and vacuums.',
  },
  {
    title: 'Carried Out On-Site',
    desc: 'All work executed right in your home or facility with minimal disruption.',
  },
  {
    title: 'Upfront Quotes & No Hidden Fees',
    desc: 'Transparent pricing with online and WhatsApp estimates agreed before work begins.',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Professional Service',
    desc: 'We approach every assignment with meticulous care, polite communication, and strict attention to your property requirements.',
  },
  {
    title: 'Attention to Detail',
    desc: 'We do not just make things look clean from afar—we scrub the baseboards, corners, grout, and fixtures that make a space genuinely feel clean.',
  },
  {
    title: 'Reliable & Organized',
    desc: 'From your first WhatsApp message to completion, our booking process is clear, punctual, and hassle-free.',
  },
  {
    title: 'Time Saving',
    desc: 'Your time is valuable. Hand over the exhausting chores to Dr. Q so you can focus on work, business, and family life.',
  },
  {
    title: 'Residential & Commercial',
    desc: 'Whether it is a compact 2-bedroom flat or a multi-story corporate headquarters, we possess the manpower and machinery for both.',
  },
  {
    title: 'Easy to Book',
    desc: 'No complicated paperwork. One quick call or WhatsApp message gets your quotation confirmed and scheduled.',
  },
];

export const BOOKING_STEPS = [
  {
    number: '01',
    title: 'Request Your Quote',
    desc: 'Tell us what you need cleaned, your Lagos location, and your preferred service date via website or WhatsApp.',
  },
  {
    number: '02',
    title: 'Tell Us About Your Space',
    desc: 'Share property size (number of rooms) or send a few photos/videos on WhatsApp so we understand your exact needs.',
  },
  {
    number: '03',
    title: 'Confirm Your Service',
    desc: 'We discuss timing, requirements, and provide a clear upfront price with zero hidden surprise charges.',
  },
  {
    number: '04',
    title: 'Our Team Arrives',
    desc: 'Our uniformed technicians arrive punctually at your doorstep equipped with all necessary machines and detergents.',
  },
  {
    number: '05',
    title: 'We Get to Work',
    desc: 'We systematically clean and disinfect your space according to our rigorous quality assurance checklist.',
  },
  {
    number: '06',
    title: 'Enjoy Your Spotless Space',
    desc: 'Inspect the results, enjoy a pristine, healthy home or office, and reclaim your peace of mind.',
  },
];

export const BEFORE_AFTER_CASES = [
  {
    id: 'toilet-restoration',
    title: 'Bathroom & Toilet Heavy Mineral Descaling',
    category: 'Deep Cleaning',
    location: 'Lekki Phase 1, Lagos',
    beforeImg: '/assets/images/before_toilet.jpg',
    afterImg: '/assets/images/after_toilet.jpg',
    desc: 'Restoration of stained ceramic toilet and tile grout using specialized non-corrosive descaling agents and rotary scrub brushes.',
  },
  {
    id: 'kitchen-post-construction',
    title: 'Luxury Kitchen Post-Construction Restoration',
    category: 'Post-Construction & Deep Clean',
    location: 'Ikoyi, Lagos',
    beforeImg: '/assets/images/before_kitchen.jpg',
    afterImg: '/assets/images/after_kitchen.jpg',
    desc: 'Eliminated heavy cement dust, grout haze, adhesive residue on cabinetry, and restored high-gloss marble island finishes.',
  },
];

export const GALLERY_ITEMS = [
  {
    title: 'Uniformed Dr. Q Team on Commercial Site',
    category: 'Team & Equipment',
    image: '/assets/images/hero_team.jpg',
  },
  {
    title: 'Floor Scrubbing Machine on Luxury Tiles',
    category: 'Residential',
    image: '/assets/images/service_deepclean.jpg',
  },
  {
    title: 'Sofa Deep Steam Extraction Cleaning',
    category: 'Upholstery',
    image: '/assets/images/service_sofa.jpg',
  },
  {
    title: 'Outdoor Pressure Washing & Tile Care',
    category: 'Commercial',
    image: '/assets/images/gallery_sofa_outdoors.jpg',
  },
  {
    title: 'High-Temperature Outdoor Rug Rotary Scrubbing',
    category: 'Upholstery',
    image: '/assets/images/gallery_rug_scrub.jpg',
  },
  {
    title: 'Corporate Gym & Equipment Sanitization',
    category: 'Commercial',
    image: '/assets/images/gallery_gym.jpg',
  },
  {
    title: 'Professional Thermal Fogging Fumigation',
    category: 'Fumigation',
    image: '/assets/images/service_fumigation.jpg',
  },
  {
    title: 'Office Executive Leather Chair Reconditioning',
    category: 'Commercial',
    image: '/assets/images/service_office.jpg',
  },
  {
    title: 'Living Room Standard Turnover Cleaning',
    category: 'Residential',
    image: '/assets/images/service_standard.jpg',
  },
  {
    title: 'Dr. Q Cleaning Team AKA The Cleaning Doctors',
    category: 'Team & Equipment',
    image: '/assets/images/team_doctors.jpg',
  },
];

export const REVIEWS = [
  {
    name: 'Olufunke B.',
    location: 'Lekki Phase 1',
    rating: 5,
    date: 'Verified Google Review',
    text: 'Dr. Q Cleaning handled my 4-bedroom duplex after interior renovations. The difference was unbelievable! The team arrived on time in clean uniforms, with their own heavy-duty machines and detergents. Not a single trace of paint or cement dust remained.',
  },
  {
    name: 'Emeka Nwosu',
    location: 'Victoria Island',
    rating: 5,
    date: 'Verified Google Review',
    text: 'We hired Dr. Q for our corporate office cleaning and weekend fumigation. Very respectful and trustworthy technicians. Having an organized service that gives clear quotes upfront on WhatsApp made my life as facility manager 100% easier.',
  },
  {
    name: 'Tola Adeniyi',
    location: 'Ikoyi',
    rating: 5,
    date: 'Verified Google Review',
    text: 'Their sofa steam cleaning saved our cream living room couches from stubborn stains our previous cleaners could not shift. Polite staff, eco-friendly smell, and quick drying. Highly recommended across Lagos!',
  },
];

export const FAQS = [
  {
    question: 'How much does cleaning cost with Dr. Q?',
    answer: 'Pricing depends on the type of service (standard, deep clean, fumigation, post-construction), size of your property, location, and frequency. We believe in 100% transparency: you can use our instant online calculator or send photos/details to us on WhatsApp for an accurate quote before confirming.',
  },
  {
    question: 'Do you provide both residential and commercial cleaning?',
    answer: 'Yes! Dr. Q provides cleaning services for apartments, duplexes, manses, short-lets, offices, retail spaces, clinics, and commercial environments across Lagos.',
  },
  {
    question: 'What areas in Lagos do you cover?',
    answer: 'We regularly serve clients across Lekki, Ajah, Ikoyi, Victoria Island, Oniru, Ikate, Chevron, Banana Island, Sangotedo, Ikeja, Surulere, and Lagos Island. If your area is not listed, contact us on WhatsApp and we will confirm availability.',
  },
  {
    question: 'Do I need to provide cleaning equipment or detergents?',
    answer: 'No. Our professional technicians arrive fully equipped with everything required, including rotary floor scrubbers, industrial vacuums, steam extractors, ladders, microfiber cloths, and eco-friendly cleaning detergents.',
  },
  {
    question: 'Can I book regular recurring cleaning?',
    answer: 'Yes! We offer discounted weekly, bi-weekly, and monthly recurring maid programs. Having a regular schedule gives you priority booking, consistent technicians, and a permanently clean home.',
  },
  {
    question: 'Is your fumigation safe for children and pets?',
    answer: 'Yes. We utilize certified, low-odor, and eco-compliant pest control chemicals. We advise a standard vacancy period (typically 2 to 4 hours depending on the space) and provide clear ventilation instructions before you re-enter.',
  },
  {
    question: 'How quickly can your team come?',
    answer: 'We operate 24 hours a day, 7 days a week. Same-day emergency cleans or next-day bookings are often available depending on schedule and location. Contact us via WhatsApp at 0813 736 1625 for fastest scheduling.',
  },
  {
    question: 'How do I book an appointment?',
    answer: 'You can submit a quote request on this website, call us directly at 0813 736 1625, or message us on WhatsApp with details about your space.',
  },
];
