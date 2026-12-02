export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  details: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
}

export interface HeroSlide {
  id: string;
  category: string;
  title: string;
  location: string;
  summary: string;
  primaryImage: string;
  primaryAlt: string;
  secondaryImage: string;
  secondaryAlt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Pitched & Tiling' | 'Flat Roofing' | 'Chimney & Leadwork' | 'Fascias & Gutters';
  location: string;
  description: string;
  image: string;
  aspect: 'landscape' | 'portrait' | 'square';
}

export interface ReviewItem {
  id: string;
  author: string;
  role: string;
  area: string;
  service: string;
  rating: number;
  date: string;
  quote: string;
  outcome: string;
}

export const assetUrl = (relativePath: string) =>
  `${import.meta.env.BASE_URL}${relativePath.replace(/^\/+/, '')}`;

export const COMPANY_INFO = {
  name: 'Golden Crown Roofing LTD',
  shortName: 'Golden Crown Roofing',
  logo: assetUrl('assets/aistudio/LOGO_bffeaeee.jpg'),
  phoneDisplay: '+44 7404 674915',
  phoneHref: 'tel:+447404674915',
  email: 'goldencrownroofingltd-gmail.co.uk',
  emailHref: 'mailto:goldencrownroofingltd@gmail.com',
  address: '25 Inman Rd, London NW10 9JU, United Kingdom',
  mapsUrl:
    'https://www.google.com/maps/place/Golden+Crown+Roofing+LTD/@51.5419786,-0.5414879,11z/data=!4m10!1m2!2m1!1sRoofing+Companies+IN+UK!3m6!1s0x24d01738390b7dd5:0x1697c64bccd3439f!8m2!3d51.5419786!4d-0.2530968!15sChdSb29maW5nIENvbXBhbmllcyBJTiBVS1oZIhdyb29maW5nIGNvbXBhbmllcyBpbiB1a5IBEnJvb2ZpbmdfY29udHJhY3RvcuABAA!16s%2Fg%2F11nvb70s8_?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D',
  coordinates: '51.5420° N, 0.2531° W',
  hoursStatus: 'Open now · Open 24 hours',
  openingHours: [
    { day: 'Monday', hours: 'Open 24 hours' },
    { day: 'Tuesday', hours: 'Open 24 hours' },
    { day: 'Wednesday', hours: 'Open 24 hours' },
    { day: 'Thursday', hours: 'Open 24 hours' },
    { day: 'Friday', hours: 'Open 24 hours' },
    { day: 'Saturday', hours: 'Open 24 hours' },
    { day: 'Sunday', hours: 'Open 24 hours' },
  ],
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-bay-dormer',
    category: 'Roof Installation & Leadwork',
    title: 'Precision Bay Dormer & Flat Top Assembly',
    location: 'Willesden, London NW10',
    summary:
      'Combined mineral felt crown, milled lead aprons, and hand-fitted clay plain tiles with crisp black half-round guttering.',
    primaryImage: assetUrl('assets/aistudio/unnamed_6cb25de4.jpg'),
    primaryAlt: 'Completed bay dormer pitched and flat roof installation in London NW10',
    secondaryImage: assetUrl('assets/aistudio/unnamed__15__23b60cfd.jpg'),
    secondaryAlt: 'Precision lead valley flashing and flat roof detailing',
  },
  {
    id: 'slide-retile-batten',
    category: 'Full Roof Replacement',
    title: 'Breathable Membrane & Interlocking Tile Fit',
    location: 'Acton, West London',
    summary:
      'Complete strip-back, Permavent breathable membrane, graded treated timber battens, and weather-locked concrete roof tiles.',
    primaryImage: assetUrl('assets/aistudio/unnamed__1__dd5319ab.jpg'),
    primaryAlt: 'Golden Crown roofers laying brown roof tiles over breathable membrane and battens',
    secondaryImage: assetUrl('assets/aistudio/unnamed__14__6d454346.jpg'),
    secondaryAlt: 'Steep red clay tile installation on treated battens with full scaffolding',
  },
  {
    id: 'slide-flat-chimney',
    category: 'Flat Roofing & Chimneys',
    title: 'Torch-On Felt Systems & Chimney Haunching',
    location: 'Kensal Rise, London',
    summary:
      'High-tensile SBS elastomeric torch-on membranes paired with traditional lime-cement chimney flaunching and pot resetting.',
    primaryImage: assetUrl('assets/aistudio/unnamed__9__7a5e4959.jpg'),
    primaryAlt: 'Torch-on multi-layer flat roofing felt installation on rear extension',
    secondaryImage: assetUrl('assets/aistudio/unnamed__10__954a015b.jpg'),
    secondaryAlt: 'Restored chimney stack crown with terracotta pots',
  },
  {
    id: 'slide-fleet-scaffold',
    category: '24-Hour London Response',
    title: 'Fully Equipped Scaffolding & Fleet Deployment',
    location: 'Greater London & NW10',
    summary:
      'Dedicated commercial vehicles, full HSE-compliant scaffolding wraps, and 24-hour rapid dispatch for emergency roof protection.',
    primaryImage: assetUrl('assets/aistudio/hero_3764deb3.jpg'),
    primaryAlt: 'Golden Crown Roofing LTD wrapped scaffolding on London residential property',
    secondaryImage: assetUrl('assets/aistudio/unnamed__3__44e5db68.jpg'),
    secondaryAlt: 'Golden Crown Roofing LTD branded service van on site in London',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'roof-installation',
    number: '01',
    title: 'Roof Installation',
    shortDesc:
      'New pitched roofs built from structural rafters up using breathable membranes, treated battens, and precision-laid slate or clay tiles.',
    details:
      'Every new roof installation is engineered for British weather resilience, combining ventilated underlays, dry-fix ridge and hip systems, and accurate pitch alignment.',
    deliverables: [
      'Natural slate, clay plain & interlocking concrete tiles',
      'Permavent breathable felt & graded timber battens',
      'Dry-fix ventilated ridge and verge assemblies',
    ],
    image: assetUrl('assets/aistudio/unnamed__1__dd5319ab.jpg'),
    imageAlt: 'Roof installation with breathable membrane, battens, and interlocking tiles',
  },
  {
    id: 'roof-repair',
    number: '02',
    title: 'Roof Repair',
    shortDesc:
      'Fast, permanent repairs for storm-damaged tiles, active leaks, perished flashing, and sagging valley gutters—available 24 hours.',
    details:
      'We diagnose water ingress at the source rather than applying temporary patches, restoring structural integrity across pitched, slate, and dormer roofs.',
    deliverables: [
      '24-hour emergency leak response & weatherproofing',
      'Broken, slipped, or frost-damaged tile replacement',
      'Valley trough, hip, and abutment restoration',
    ],
    image: assetUrl('assets/aistudio/unnamed__7__9431d4e4.jpg'),
    imageAlt: 'Natural slate roof repair and lead ridge detail',
  },
  {
    id: 'flat-roofing',
    number: '03',
    title: 'Flat Roofing',
    shortDesc:
      'Durable multi-layer torch-on felt and waterproof flat roof systems tailored for extensions, garages, balconies, and dormers.',
    details:
      'Installed with clean upstands, thermally efficient decking falls, and welded seams so rainwater drains cleanly without ponding or blistering.',
    deliverables: [
      '3-layer SBS torch-on mineral felt membranes',
      'Balcony & terrace waterproof surfacing',
      'Warm-roof insulation & perimeter trim upgrades',
    ],
    image: assetUrl('assets/aistudio/unnamed__9__7a5e4959.jpg'),
    imageAlt: 'Multi-layer torch-on flat roofing membrane installation',
  },
  {
    id: 'roof-replacement',
    number: '04',
    title: 'Roof Replacement',
    shortDesc:
      'Full strip-and-retile roof replacements that transform kerb appeal, eliminate recurring leaks, and improve home thermal performance.',
    details:
      'From full scaffolding erection to waste clearance and final ridge pointing, our team manages complete residential and commercial re-roofs with minimal disruption.',
    deliverables: [
      'Complete old covering removal & rafter inspection',
      'Modern breathable felt, batten & tile upgrades',
      'Solar-ready framing & dormer integration',
    ],
    image: assetUrl('assets/aistudio/unnamed__8__340b5bfc.jpg'),
    imageAlt: 'Completed full roof replacement on London residence',
  },
  {
    id: 'roof-maintenance',
    number: '05',
    title: 'Roof Maintenance',
    shortDesc:
      'Scheduled inspections, moss removal, ridge repointing, and preventative sealing that extend the lifespan of your existing roof.',
    details:
      'Routine preventative care catches loose mortar, lifted lead, and blocked outlets early—protecting timber rafters and interior ceilings from costly damp.',
    deliverables: [
      'Comprehensive seasonal roof condition checks',
      'Gentle moss clearance & valley unblocking',
      'Ridge tile bedding & mortar repointing',
    ],
    image: assetUrl('assets/aistudio/unnamed__16__07ad6996.jpg'),
    imageAlt: 'Maintained pitched roof ridge line and slate tiles overlooking London',
  },
  {
    id: 'chimney-repairs',
    number: '06',
    title: 'Chimney Repairs',
    shortDesc:
      'Expert chimney stack repointing, crown flaunching renewal, Code 4/5 lead step flashing, and chimney pot stabilisation.',
    details:
      'Chimneys take the brunt of wind and rain. We rebuild weathered mortar beds, install dressed lead aprons and soakers, and secure terracotta pots.',
    deliverables: [
      'Chimney crown concrete haunching & flaunching',
      'Milled lead step flashing & back-gutter aprons',
      'Brickwork repointing & cowl / pot installation',
    ],
    image: assetUrl('assets/aistudio/unnamed__10__954a015b.jpg'),
    imageAlt: 'Newly haunched chimney crown and terracotta pots',
  },
  {
    id: 'gutter-installation-repairs',
    number: '07',
    title: 'Gutter Installation and Repairs',
    shortDesc:
      'Precision-pitched rainwater gutters, downpipes, uPVC fascias, and ventilated soffits that channel runoff safely away from masonry.',
    details:
      'We replace rotting timber eaves with low-maintenance uPVC fascia and soffit boards, complete with aligned brackets, stop-ends, and optional soffit lighting.',
    deliverables: [
      'Half-round, square & deep-flow rainwater guttering',
      'uPVC fascia, vented soffit & bargeboard fitting',
      'Joint resealing, re-levelling & downpipe clearance',
    ],
    image: assetUrl('assets/aistudio/unnamed__13__21c1fde2.jpg'),
    imageAlt: 'White uPVC soffit, fascia, downlights, and black guttering installation',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    title: 'Bay Dormer Tile & Felt Crown',
    category: 'Pitched & Tiling',
    location: 'Willesden, NW10',
    description: 'Mineral flat top integrated cleanly with clay plain tiles, lead flashing, and black guttering.',
    image: assetUrl('assets/aistudio/unnamed_6cb25de4.jpg'),
    aspect: 'landscape',
  },
  {
    id: 'g-2',
    title: 'Torch-On Flat Roof Membrane',
    category: 'Flat Roofing',
    location: 'Harlesden, NW10',
    description: 'Heavy-duty SBS mineral cap sheet laid over prepared decking with precision edge detailing.',
    image: assetUrl('assets/aistudio/unnamed__9__7a5e4959.jpg'),
    aspect: 'portrait',
  },
  {
    id: 'g-3',
    title: 'Interlocking Tile & Batten Fit',
    category: 'Pitched & Tiling',
    location: 'Acton, W3',
    description: 'Two-person installation laying interlocking concrete tiles over Permavent breathable underlay.',
    image: assetUrl('assets/aistudio/unnamed__1__dd5319ab.jpg'),
    aspect: 'portrait',
  },
  {
    id: 'g-4',
    title: 'Chimney Crown Flaunching',
    category: 'Chimney & Leadwork',
    location: 'Kensal Green, NW10',
    description: 'Smooth weathered cement flaunching securing eight terracotta chimney pots against frost and rain.',
    image: assetUrl('assets/aistudio/unnamed__10__954a015b.jpg'),
    aspect: 'landscape',
  },
  {
    id: 'g-5',
    title: 'Soffit, Fascia & Downlights',
    category: 'Fascias & Gutters',
    location: 'Wembley, HA9',
    description: 'Crisp white tongue-and-groove uPVC soffit with recessed LED downlights and black rainwater gutter.',
    image: assetUrl('assets/aistudio/unnamed__13__21c1fde2.jpg'),
    aspect: 'square',
  },
  {
    id: 'g-6',
    title: 'Lead Valley & Chimney Apron',
    category: 'Chimney & Leadwork',
    location: 'Queen’s Park, NW6',
    description: 'Dressed lead valley gutter and chimney base waterproofing overlooking residential London street.',
    image: assetUrl('assets/aistudio/unnamed__15__23b60cfd.jpg'),
    aspect: 'landscape',
  },
  {
    id: 'g-7',
    title: 'Dark Charcoal Bay Roof',
    category: 'Pitched & Tiling',
    location: 'Neasden, NW10',
    description: 'Completed hipped bay window roof finished in dark slate-grey concrete tiles.',
    image: assetUrl('assets/aistudio/unnamed__18__b8f445bb.jpg'),
    aspect: 'portrait',
  },
  {
    id: 'g-8',
    title: 'Balcony Waterproof Surface',
    category: 'Flat Roofing',
    location: 'Kilburn, NW6',
    description: 'Non-slip mineral flat roof waterproofing and perimeter upstand flashing for upper terrace.',
    image: assetUrl('assets/aistudio/unnamed__17__a824075c.jpg'),
    aspect: 'square',
  },
  {
    id: 'g-9',
    title: 'Clay Tile Lean-To Extension',
    category: 'Pitched & Tiling',
    location: 'Ealing, W5',
    description: 'Dry-verge system, treated battens, and Permavent membrane prepared for red clay tile courses.',
    image: assetUrl('assets/aistudio/unnamed__14__6d454346.jpg'),
    aspect: 'portrait',
  },
  {
    id: 'g-10',
    title: 'Dormer Cheek & Lead Work',
    category: 'Chimney & Leadwork',
    location: 'Cricklewood, NW2',
    description: 'Vertical clay tile-hanging and dressed lead cheek flashing around loft dormer window.',
    image: assetUrl('assets/aistudio/unnamed__6__b94b9b4b.jpg'),
    aspect: 'portrait',
  },
  {
    id: 'g-11',
    title: 'Solar-Ready Hip Roof Re-Tile',
    category: 'Pitched & Tiling',
    location: 'Harrow, HA1',
    description: 'Re-tiled red pitched hip roof with mortared ridge line and integrated solar panel array.',
    image: assetUrl('assets/aistudio/unnamed__12__4ce19931.jpg'),
    aspect: 'portrait',
  },
  {
    id: 'g-12',
    title: 'Full Bungalow Re-Roof',
    category: 'Pitched & Tiling',
    location: 'Perivale, UB6',
    description: 'Complete front elevation re-tile with dark slate-grey profile tiles and matching dry-fix hips.',
    image: assetUrl('assets/aistudio/unnamed__8__340b5bfc.jpg'),
    aspect: 'portrait',
  },
  {
    id: 'g-13',
    title: 'Natural Slate & Lead Ridge',
    category: 'Chimney & Leadwork',
    location: 'Maida Vale, W9',
    description: 'Traditional Welsh-style slate roof finished with dressed lead roll ridge detail.',
    image: assetUrl('assets/aistudio/unnamed__7__9431d4e4.jpg'),
    aspect: 'portrait',
  },
  {
    id: 'g-14',
    title: 'Plain Clay Tile Battening',
    category: 'Pitched & Tiling',
    location: 'Chiswick, W4',
    description: 'Precision batten gauging and breathable underlay on steep traditional clay tile roof.',
    image: assetUrl('assets/aistudio/unnamed__11__7e9b71e4.jpg'),
    aspect: 'portrait',
  },
  {
    id: 'g-15',
    title: 'Dormer Side Profile & Flashing',
    category: 'Chimney & Leadwork',
    location: 'Shepherd’s Bush, W12',
    description: 'Clean lead cheek and apron flashing tying new dormer roof into existing terracotta tiles.',
    image: assetUrl('assets/aistudio/unnamed__5__ec8d1f6d.jpg'),
    aspect: 'portrait',
  },
  {
    id: 'g-16',
    title: 'Full Team Roof Strip & Retile',
    category: 'Pitched & Tiling',
    location: 'Golders Green, NW11',
    description: 'Coordinated Golden Crown Roofing crew working safely from perimeter scaffolding.',
    image: assetUrl('assets/aistudio/unnamed__4__79f4e653.jpg'),
    aspect: 'portrait',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Tariq Mahmood',
    role: 'Homeowner',
    area: 'Willesden, NW10',
    service: 'Full Roof Replacement',
    rating: 5,
    date: 'October 2026',
    quote:
      'Golden Crown stripped our 1930s roof, replaced rotten battens with breathable felt, and fitted new tiles in five days. The scaffolding was neat, daily clean-up was spotless, and the bay dormer leadwork looks immaculate.',
    outcome: 'Full re-roof completed in 5 days with zero leaks through autumn storms',
  },
  {
    id: 'rev-2',
    author: 'Claire Henderson',
    role: 'Residential Landlord',
    area: 'Kensal Rise, NW10',
    service: 'Flat Roofing & Gutter Repairs',
    rating: 5,
    date: 'September 2026',
    quote:
      'Called late evening when a rear extension flat roof began leaking into the kitchen. They attended quickly, diagnosed split seams, and installed a new three-layer torch-on felt roof with new black gutters.',
    outcome: 'Same-night emergency make-safe and 3-layer flat roof renewal',
  },
  {
    id: 'rev-3',
    author: 'David & Priya Patel',
    role: 'Homeowners',
    area: 'Acton, W3',
    service: 'Chimney Repairs & Lead Flashing',
    rating: 5,
    date: 'August 2026',
    quote:
      'We had recurring damp around the upstairs fireplace for two winters. Golden Crown repointed the stack, re-flaunched the chimney crown, and replaced all the perished mortar with proper dressed lead flashing.',
    outcome: 'Eliminated chimney damp and stabilised 6 terracotta pots',
  },
  {
    id: 'rev-4',
    author: 'Martin Okafor',
    role: 'Property Manager',
    area: 'Harlesden, NW10',
    service: 'Roof Maintenance & Guttering',
    rating: 5,
    date: 'November 2026',
    quote:
      'We rely on Golden Crown Roofing across four Victorian terraces in North West London. Their photo inspection reports are honest, pricing is transparent, and they never recommend unnecessary work.',
    outcome: 'Annual maintenance & uPVC fascia upgrade across 4 properties',
  },
  {
    id: 'rev-5',
    author: 'Hannah Gallagher',
    role: 'Homeowner',
    area: 'Wembley, HA9',
    service: 'Fascias, Soffits & Roof Repair',
    rating: 5,
    date: 'July 2026',
    quote:
      'Replaced all our weathered timber fascias with crisp white uPVC, fitted downlights under the eaves, and fixed six slipped ridge tiles. Polite crew who worked carefully around our garden.',
    outcome: 'Complete eaves, soffit, and ridge restoration on schedule',
  },
];
