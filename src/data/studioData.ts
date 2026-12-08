export const STUDIO_INFO = {
  name: 'Chaudhary Detailing Center',
  shortName: 'CHAUDHARY',
  phoneDisplay: '0322 7200432',
  phoneHref: 'tel:+923227200432',
  whatsappNumber: '923227200432',
  address:
    '4-C, Urdu Nagar, Gulshan-e-Ravi, near Gulshan-e-Ravi Underpass and Umar Market, Samanabad Town, Lahore, Pakistan.',
  landmark: 'Near Gulshan-e-Ravi Underpass & Umar Market',
  city: 'Lahore, Pakistan',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=4-C+Urdu+Nagar+Gulshan-e-Ravi+Underpass+Umar+Market+Lahore+Pakistan',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const STUDIO_IMAGES = {
  heroStudio: '/src/assets/images/hero_luxury_studio_1796705642721.jpg',
  paintCorrection: '/src/assets/images/studio_paint_correction_1796705644203.jpg',
  ceramicBeading: '/src/assets/images/ceramic_water_beading_1796705648999.jpg',
  interiorDetail: '/src/assets/images/interior_leather_detail_1796705643753.jpg',
  foamWash: '/src/assets/images/studio_foam_wash_1796705646248.jpg',
  transformationGt: '/src/assets/images/paint_transformation_gt_1796705645236.jpg',
} as const;

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: string;
  duration: string;
  tagline: string;
  description: string;
  image: string;
  imagePosition?: string;
  highlights: string[];
  processSteps: string[];
  recommendedFor: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'exterior-detailing',
    index: '01',
    title: 'Exterior Detailing',
    category: 'Full Exterior Restoration',
    duration: '4 – 6 Hours',
    tagline: 'Deep chemical decontamination, iron fallout removal, and hand-finished gloss.',
    description:
      'Every panel, emblem, wheel barrel, and trim recess is decontaminated using pH-neutral snow foam, clay bar treatment, and hydrophobic sealant protection.',
    image: STUDIO_IMAGES.foamWash,
    imagePosition: 'center center',
    highlights: [
      'Two-bucket deionized foam pre-wash & contact wash',
      'Iron fallout, tar, and bonded sap chemical decontamination',
      'Clay bar surface smoothing & glass clarity treatment',
      'Wheel faces, brake calipers, and arch deep dressing',
    ],
    processSteps: [
      'Citrus pre-soak & snow foam dwell to loosen road film safely',
      'Fine-detail brush agitation on badges, grilles, and window rubbers',
      'Fine-grade clay decontamination followed by high-gloss SiO2 topper',
    ],
    recommendedFor: 'Daily luxury commuters, sedans, and SUVs exposed to Lahore urban dust and monsoon residue.',
  },
  {
    id: 'interior-deep-cleaning',
    index: '02',
    title: 'Interior Deep Cleaning',
    category: 'Cabin Hygiene & Care',
    duration: '4 – 5 Hours',
    tagline: 'Precision steam sanitization and material-safe deep extraction for every cabin surface.',
    description:
      'From perforated Nappa leather to Alcantara headliners, carpets, and AC vents, we eliminate embedded grime, allergens, and odors without greasy residue.',
    image: STUDIO_IMAGES.interiorDetail,
    imagePosition: 'center center',
    highlights: [
      'Dry-vapor steam sanitization for vents, switches, and seams',
      'Hot-water fabric extraction for carpets, mats, and upholstery',
      'OEM matte-finish leather cleansing & UV conditioning',
      'Anti-bacterial cabin ozone & scent neutralization',
    ],
    processSteps: [
      'Compressed air purge and crevice vacuuming across seat rails',
      'pH-balanced foam leather agitation with ultra-soft boar-hair brushes',
      'Fabric extraction and non-gloss satin UV protectant application',
    ],
    recommendedFor: 'Family SUVs, pre-owned acquisitions, and drivers seeking an allergen-free factory-fresh cockpit.',
  },
  {
    id: 'ceramic-coating',
    index: '03',
    title: 'Ceramic Coating',
    category: 'Long-Term SiO2 Shield',
    duration: '1 – 2 Days',
    tagline: 'Liquid glass 9H/10H ceramic armor engineered for extreme gloss and effortless washing.',
    description:
      'Semi-permanent silica-carbide bonding creates an ultra-slick hydrophobic barrier that resists UV oxidation, bird droppings, tree sap, and Lahore heat.',
    image: STUDIO_IMAGES.ceramicBeading,
    imagePosition: 'center center',
    highlights: [
      'Multi-layer 9H ceramic & graphene-infused topcoat options',
      'Extreme water beading & self-cleaning hydrophobic angle',
      'High-solids UV resistance against sun fade & clearcoat chalking',
      'Optional wheel face, caliper, and windshield ceramic add-ons',
    ],
    processSteps: [
      'Full paint decontamination and multi-stage gloss enhancement polish',
      'IPA panel wipe down in controlled dust-minimized curing bay',
      'Precision cross-hatch ceramic layering and infrared curing',
    ],
    recommendedFor: 'Brand-new deliveries and freshly corrected dark-colored luxury cars requiring multi-year defense.',
  },
  {
    id: 'paint-protection',
    index: '04',
    title: 'Paint Protection',
    category: 'Impact & Gloss Defense',
    duration: '1 – 3 Days',
    tagline: 'Optically clear surface protection guarding high-impact panels against chips and road rash.',
    description:
      'High-clarity protective barriers and ceramic sealants safeguard front bumpers, bonnets, mirror caps, and rocker panels from highway stone chips and abrasions.',
    image: STUDIO_IMAGES.transformationGt,
    imagePosition: 'center center',
    highlights: [
      'Self-healing hydrophobic top-coat resistance against fine swirls',
      'High-impact protection for bumpers, fenders, headlights & mirrors',
      'Zero orange-peel optical clarity preserving metallic flake',
      'Edge-wrapped precision installation & sealed panel borders',
    ],
    processSteps: [
      'Micrometer paint thickness reading and surgical surface prep',
      'Precision alignment across contoured bumpers and aero vents',
      'Post-installation heat setting and hydrophobic sealant finish',
    ],
    recommendedFor: 'Sports coupes, motorway travelers, and dark metallic finishes susceptible to stone chips.',
  },
  {
    id: 'paint-correction',
    index: '05',
    title: 'Paint Correction',
    category: 'Swirl & Defect Removal',
    duration: '1 – 2 Days',
    tagline: 'Multi-stage machine leveling that removes swirl marks, holograms, and clearcoat haze.',
    description:
      'Using calibrated dual-action and rotary polishers under CRI-95 inspection lighting, we safely remove up to 90%+ of paint defects to reveal true mirror depth.',
    image: STUDIO_IMAGES.paintCorrection,
    imagePosition: 'center top',
    highlights: [
      'Ultrasonic clearcoat thickness inspection before every stage',
      'Heavy cut compounding + jeweling finishing polish stages',
      'Eliminates automatic car wash swirls, etching, and sanding marks',
      'True silicon-free results inspected under dual-spectrum lighting',
    ],
    processSteps: [
      'Paint gauge mapping and test-spot pad/compound calibration',
      'Defect-leveling cutting stage followed by fine micro-marring polish',
      'Panel wipe inspection and protective wax or ceramic lock-in',
    ],
    recommendedFor: 'Black, navy, and metallic vehicles showing spider-webbing swirls under sunlight or streetlights.',
  },
  {
    id: 'car-polishing',
    index: '06',
    title: 'Car Polishing',
    category: 'Showroom Gloss Enhancement',
    duration: '3 – 5 Hours',
    tagline: 'Single-stage gloss refinement restoring crisp reflection, depth, and slickness.',
    description:
      'Ideal for reviving dulled clearcoat and light wash marring without aggressive cutting, leaving deep showroom clarity topped with durable carnauba-ceramic gloss.',
    image: STUDIO_IMAGES.heroStudio,
    imagePosition: 'center center',
    highlights: [
      'Single-stage dual-action machine polish for immediate clarity',
      'Removes light oxidation, water spots, and fine surface haze',
      'Enhances metallic flake pop and dark-paint wet look',
      'Finished with synthetic polymer & SiO2 gloss sealant',
    ],
    processSteps: [
      'Safe wash and clay bar preparation to strip old waxes',
      'Machine polishing with micro-abrasive finishing pads',
      'Plush edgeless microfiber buffing and high-gloss sealant coat',
    ],
    recommendedFor: 'Well-maintained vehicles preparing for special occasions, resale presentation, or seasonal refresh.',
  },
  {
    id: 'interior-restoration',
    index: '07',
    title: 'Interior Restoration',
    category: 'Leather, Trim & Cabin Revival',
    duration: '6 – 8 Hours',
    tagline: 'Restoring weathered leather, faded piano black trim, and worn cabin touchpoints.',
    description:
      'Comprehensive cabin rejuvenation tackling dried leather bolsters, scratched console inlays, cloudy instrument lenses, and stained headliners with OEM-authentic finishes.',
    image: STUDIO_IMAGES.interiorDetail,
    imagePosition: 'left center',
    highlights: [
      'Deep hydration and matte refinishing for cracked or shiny leather',
      'Piano black trim and carbon inlay micro-polishing',
      'Headliner spot treatment and steering wheel texture revival',
      'Door card, seal, and seatbelt deep restoration',
    ],
    processSteps: [
      'Surface inspection and sensitive electronics masking',
      'Targeted leather nourishment, trim polishing, and stain lifting',
      'Satin leather barrier seal to resist dye transfer and UV cracking',
    ],
    recommendedFor: 'Classic luxury models, executive sedans, and performance cabins showing bolster or console wear.',
  },
  {
    id: 'premium-car-wash',
    index: '08',
    title: 'Premium Car Wash',
    category: 'Scratch-Free Maintenance',
    duration: '60 – 90 Mins',
    tagline: 'Studio-grade touchless pre-wash and plush microfiber maintenance engineered to prevent swirls.',
    description:
      'Forget harsh roadside sponges. Our maintenance wash uses filtered water, thick pH-neutral snow foam, dedicated wheel mitts, and warm air-blower drying.',
    image: STUDIO_IMAGES.foamWash,
    imagePosition: 'right center',
    highlights: [
      'Thick pH-neutral snow foam pre-wash to encapsulate grit',
      'Plush Korean microfiber wash mitts & grit-guard buckets',
      'Filtered compressed air drying for mirrors, grilles & emblems',
      'Crisp interior vacuum, glass polish & satin tire dressing',
    ],
    processSteps: [
      'Wheel, brake caliper, and wheel-well dedicated decontamination',
      'Snow foam soak, gentle hand wash, and spot-free rinse',
      'Plush towel + blower dry and quick detailer gloss wipe-down',
    ],
    recommendedFor: 'Ceramic-coated cars and discerning owners who refuse swirl-inducing roadside washes.',
  },
];

export type GalleryCategory =
  | 'All'
  | 'Luxury Cars'
  | 'Detailing Processes'
  | 'Ceramic Coating'
  | 'Interior Cleaning'
  | 'Paint Correction'
  | 'Transformations';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  image: string;
  aspect: 'wide' | 'standard';
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Luxury Cars',
  'Detailing Processes',
  'Ceramic Coating',
  'Interior Cleaning',
  'Paint Correction',
  'Transformations',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Obsidian Coupe Studio Finish',
    category: 'Luxury Cars',
    caption: 'Full multi-stage paint correction sealed with 9H ceramic gloss under studio light bars.',
    image: STUDIO_IMAGES.heroStudio,
    aspect: 'wide',
  },
  {
    id: 'gal-2',
    title: 'Rotary & Dual-Action Correction',
    category: 'Paint Correction',
    caption: 'CRI-95 inspection lighting revealing zero-hologram clearcoat clarity on dark paintwork.',
    image: STUDIO_IMAGES.paintCorrection,
    aspect: 'standard',
  },
  {
    id: 'gal-3',
    title: '9H Hydrophobic Water Beading',
    category: 'Ceramic Coating',
    caption: 'High surface-tension SiO2 beading protecting metallic clearcoat against grime and UV.',
    image: STUDIO_IMAGES.ceramicBeading,
    aspect: 'standard',
  },
  {
    id: 'gal-4',
    title: 'Perforated Leather & Console Care',
    category: 'Interior Cleaning',
    caption: 'Soft boar-hair detailing and matte leather conditioning across precision switchgear.',
    image: STUDIO_IMAGES.interiorDetail,
    aspect: 'standard',
  },
  {
    id: 'gal-5',
    title: 'pH-Neutral Snow Foam Decontamination',
    category: 'Detailing Processes',
    caption: 'Dense active foam lifting road film safely before contact washing in our dark bay.',
    image: STUDIO_IMAGES.foamWash,
    aspect: 'standard',
  },
  {
    id: 'gal-6',
    title: 'Grand Tourer Mirror Transformation',
    category: 'Transformations',
    caption: 'Three-quarter studio inspection showing deep wet-look reflections and forged wheel finish.',
    image: STUDIO_IMAGES.transformationGt,
    aspect: 'wide',
  },
];

export interface WhyChooseUsPillar {
  index: string;
  title: string;
  summary: string;
  detail: string;
}

export const WHY_CHOOSE_US: WhyChooseUsPillar[] = [
  {
    index: '01',
    title: 'Professional Car Care',
    summary: 'Controlled studio environment & proven chemistry.',
    detail:
      'Every vehicle is treated inside a dedicated detailing bay using pH-balanced formulas, ultrasonic paint gauges, and swirl-free microfiber protocols.',
  },
  {
    index: '02',
    title: 'Attention to Every Detail',
    summary: 'From emblem recesses to inner wheel barrels.',
    detail:
      'We inspect and refine every millimeter — door jambs, brake calipers, stitching lines, and piano-black trim — under high-CRI inspection lamps.',
  },
  {
    index: '03',
    title: 'Premium Quality',
    summary: 'International-grade coatings & finishing pads.',
    detail:
      'No shortcuts or harsh silicone fillers. We work exclusively with authentic ceramic coatings, gentle compounds, and OEM-safe cabin conditioners.',
  },
  {
    index: '04',
    title: 'Customer Satisfaction',
    summary: 'Transparent walkthroughs before and after delivery.',
    detail:
      'You inspect your vehicle under our studio lighting alongside our lead detailer, ensuring every expectation is met before keys are handed back.',
  },
  {
    index: '05',
    title: 'Dedicated Service',
    summary: 'Personalized maintenance plans for Lahore roads.',
    detail:
      'Located conveniently near Gulshan-e-Ravi Underpass and Umar Market, our team builds tailored care routines around your driving schedule.',
  },
];

export interface TestimonialItem {
  id: string;
  clientName: string;
  vehicle: string;
  serviceUsed: string;
  rating: number;
  quote: string;
  isPlaceholder: boolean;
}

export const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'sample-1',
    clientName: 'Client Name (Sample Placeholder)',
    vehicle: 'Black Luxury Sedan',
    serviceUsed: 'Ceramic Coating & Paint Correction',
    rating: 5,
    quote:
      'Sample placeholder — replace this text with verified client feedback after studio delivery. Highlight paint depth, hydrophobic beading, and inspection care.',
    isPlaceholder: true,
  },
  {
    id: 'sample-2',
    clientName: 'Client Name (Sample Placeholder)',
    vehicle: 'Executive SUV',
    serviceUsed: 'Interior Deep Cleaning & Restoration',
    rating: 5,
    quote:
      'Sample placeholder — customize with real customer review detailing leather restoration, odor removal, and meticulous cabin finishing at our Lahore bay.',
    isPlaceholder: true,
  },
  {
    id: 'sample-3',
    clientName: 'Client Name (Sample Placeholder)',
    vehicle: 'Performance Coupe',
    serviceUsed: 'Paint Protection & Car Polishing',
    rating: 5,
    quote:
      'Sample placeholder — edit directly in this section or add new client reviews as Chaudhary Detailing Center completes vehicle transformations.',
    isPlaceholder: true,
  },
];

export interface OpeningHourRow {
  id: string;
  day: string;
  hours: string;
  isClosed?: boolean;
}

export const DEFAULT_OPENING_HOURS: OpeningHourRow[] = [
  { id: 'mon', day: 'Monday', hours: '10:00 AM – 09:00 PM' },
  { id: 'tue', day: 'Tuesday', hours: '10:00 AM – 09:00 PM' },
  { id: 'wed', day: 'Wednesday', hours: '10:00 AM – 09:00 PM' },
  { id: 'thu', day: 'Thursday', hours: '10:00 AM – 09:00 PM' },
  { id: 'fri', day: 'Friday', hours: '02:30 PM – 09:30 PM' },
  { id: 'sat', day: 'Saturday', hours: '10:00 AM – 09:00 PM' },
  { id: 'sun', day: 'Sunday', hours: '11:00 AM – 08:00 PM' },
];
