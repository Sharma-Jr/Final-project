export const SALON_INFO = {
  brandName: 'Salonairee',
  tagline: 'Luxury Unisex Salon',
  shortAddress: 'Shop 23, 24 & 25, Vinayak Plaza, Maldahiya Crossing, Varanasi',
  fullAddress:
    'Shop 23, 24 & 25 (Ground Floor), Vinayak Plaza (Tower-A), Maldahiya Crossing, Fatman Road, Varanasi, Uttar Pradesh 221002',
  hoursSummary: 'Mon - Sun: 10:00 AM - 9:00 PM',
  primaryPhone: '+91 91675 55199',
  secondaryPhone: '+91 84014 66230',
  whatsappDigits: '919167555199',
  email: 'care@salonairee.com',
  website: 'salonairee.com',
  instagramUrl: 'https://www.instagram.com/salonairee/',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Salonairee+Vinayak+Plaza+Maldahiya+Crossing+Varanasi+221002',
};

export const HERO_IMAGE = './assets/images/hero_client_portrait.png';
export const INTERIOR_IMAGE = './assets/images/bg_293ee46b.webp';

export const SERVICE_CATEGORIES = [
  {
    id: 'hair',
    title: 'HAIR STYLING',
    shortDesc: 'Precision cuts, balayage color, keratin & botanical hair spa.',
    image: './assets/images/service_hair_styling.jpg',
    imageAlt: 'Dimensional caramel balayage and floral chignon hair styling at Salonairee',
  },
  {
    id: 'makeup',
    title: 'MAKEUP',
    shortDesc: 'HD party glam, reception & engagement signature looks.',
    image: HERO_IMAGE,
    imageAlt: 'Soft luminous festive glam makeup at Salonairee Varanasi',
    imageClassName: 'obj-hero-portrait',
  },
  {
    id: 'facials',
    title: 'FACIALS',
    shortDesc: 'Hydra-glow rituals, detan therapy & sensitive skin care.',
    image: './assets/images/service_luxury_facial.jpg',
    imageAlt: 'Restorative pearl-cream spa facial ritual at Salonairee',
  },
  {
    id: 'nails',
    title: 'NAILS',
    shortDesc: 'Gel extensions, champagne chrome tips & luxury pedicures.',
    image: './assets/images/service_nail_art.jpg',
    imageAlt: 'Glossy rose-nude and champagne chrome manicure at Salonairee Nail Bar',
  },
  {
    id: 'bridal',
    title: 'BRIDAL',
    shortDesc: 'Complete pre-bridal rituals & Banarasi wedding couture.',
    image: './assets/images/service_indian_bridal.jpg',
    imageAlt: 'Indian bridal makeup and traditional Kundan styling at Salonairee',
  },
  {
    id: 'grooming',
    title: 'GROOMING & SPA',
    shortDesc: 'Smooth waxing, beard sculpting, fades & calming spa care.',
    image: INTERIOR_IMAGE,
    imageAlt: 'Luxury unisex grooming and spa lounge inside Salonairee Vinayak Plaza',
  },
];

export const SERVICE_OFFERINGS = [
  {
    id: 'hair-cut-style',
    categoryId: 'hair',
    name: 'Signature Haircut & Blow-Dry',
    duration: '45 min',
    priceInr: 799,
    description:
      'Face-framing consultation, gentle wash, precision cut, and bouncy salon blow-dry.',
  },
  {
    id: 'hair-balayage',
    categoryId: 'hair',
    name: 'Global Balayage & Gloss Treatment',
    duration: '150 min',
    priceInr: 4999,
    description:
      'Hand-painted dimensional color paired with bond-building shine gloss.',
  },
  {
    id: 'hair-nanoplastia',
    categoryId: 'hair',
    name: 'Nanoplastia & Keratin Smoothing',
    duration: '180 min',
    priceInr: 5499,
    description:
      'Formaldehyde-free frizz control delivering silky mirror shine for months.',
  },
  {
    id: 'makeup-party',
    categoryId: 'makeup',
    name: 'HD Party & Engagement Makeup',
    duration: '90 min',
    priceInr: 3999,
    description:
      'Long-wear luminous HD finish with hair styling and saree or dupatta draping.',
  },
  {
    id: 'facials-hydra',
    categoryId: 'facials',
    name: 'Signature Hydra-Glow Facial',
    duration: '60 min',
    priceInr: 2499,
    description:
      'Gentle vortex cleansing, hyaluronic infusion, and zero-irritation radiance therapy.',
  },
  {
    id: 'facials-detan',
    categoryId: 'facials',
    name: 'Botanical Brightening Clean-Up',
    duration: '45 min',
    priceInr: 1299,
    description:
      'Deep pore extraction, soothing botanical mask, and lymphatic facial massage.',
  },
  {
    id: 'nails-extensions',
    categoryId: 'nails',
    name: 'Gel Nail Extensions & Chrome Art',
    duration: '75 min',
    priceInr: 1799,
    description:
      'Custom sculpted builder gel extensions with rose-gold or glazed French finish.',
  },
  {
    id: 'nails-pedicure',
    categoryId: 'nails',
    name: 'Luxury Rose-Salt Spa Pedicure',
    duration: '60 min',
    priceInr: 1199,
    description:
      'Warm Himalayan rose soak, exfoliation, heel polish, and relaxing foot therapy.',
  },
  {
    id: 'bridal-couture',
    categoryId: 'bridal',
    name: 'Royal Airbrush Bridal Couture',
    duration: '210 min',
    priceInr: 16999,
    description:
      'Complete airbrush bridal makeover, floral bun artistry, jewelry setting & draping.',
  },
  {
    id: 'bridal-prebridal',
    categoryId: 'bridal',
    name: '3-Session Pre-Bridal Radiance Package',
    duration: '3 Visits',
    priceInr: 9999,
    description:
      'Full-body polish, Rica waxing, Hydra facial, hair spa, and gel manicure.',
  },
  {
    id: 'grooming-exec',
    categoryId: 'grooming',
    name: "Men's Fade, Beard Sculpt & Facial",
    duration: '75 min',
    priceInr: 1499,
    description:
      'Sharp taper fade, precision beard detailing, hot towel ritual, and charcoal detox.',
  },
  {
    id: 'grooming-rica',
    categoryId: 'grooming',
    name: 'Full-Body Rica Smooth Waxing Ritual',
    duration: '60 min',
    priceInr: 1999,
    description:
      'Gentle Italian liposoluble wax enriched with soothing aloe and rosehip oil.',
  },
];

export const SIGNATURE_PACKAGES = [
  {
    id: 'pkg-bridal',
    serviceId: 'bridal-couture',
    title: 'Varanasi Royal Bridal Package',
    subtitle: 'Wedding Day Transformation',
    priceInr: 16999,
    includes: [
      'Airbrush or HD Bridal Makeup with Trial Consultation',
      'Fresh Mogra & Rose Floral Bun Styling',
      'Complete Banarasi Saree / Lehenga & Jewelry Setting',
      'Touch-Up Kit & Studio Lounge Hospitality',
    ],
  },
  {
    id: 'pkg-prebridal',
    serviceId: 'bridal-prebridal',
    title: 'Pre-Bridal Glow Ritual',
    subtitle: '3-Visit Complete Prep',
    priceInr: 9999,
    includes: [
      'Signature Hydra-Glow Facial & Detan Therapy',
      'Full-Body Polishing & Rica Smooth Waxing',
      'Deep Nourishing Moroccan Hair Spa',
      'Gel Manicure & Rose-Salt Spa Pedicure',
    ],
  },
  {
    id: 'pkg-groom',
    serviceId: 'grooming-exec',
    title: 'Executive Unisex Grooming Suite',
    subtitle: 'Refresh & Sculpt Session',
    priceInr: 1499,
    includes: [
      'Precision Fade / Custom Layered Cut',
      'Hot Towel Beard Sculpting or Brow Shaping',
      '15-Minute Relaxing Head & Neck Massage',
      'Express Charcoal or Botanical Clean-Up',
    ],
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Rose-Gold Bridal Couture',
    category: 'Bridal',
    image: './assets/images/service_indian_bridal.jpg',
    imageAlt: 'Bride wearing pastel embroidered lehenga with dewy HD makeup',
    objectPositionClass: 'obj-top',
  },
  {
    id: 'gal-2',
    title: 'Caramel Balayage Chignon',
    category: 'Hair',
    image: './assets/images/service_hair_styling.jpg',
    imageAlt: 'Glossy caramel balayage low chignon with delicate floral pins',
    objectPositionClass: '',
  },
  {
    id: 'gal-3',
    title: 'Navy & Gold Festive Glam',
    category: 'Bridal',
    image: HERO_IMAGE,
    imageAlt:
      'Smiling client in embroidered navy-gold lehenga with soft glam makeup at Salonairee',
    objectPositionClass: 'obj-hero-portrait',
  },
  {
    id: 'gal-4',
    title: 'Champagne French Gel Tips',
    category: 'Nails',
    image: './assets/images/service_nail_art.jpg',
    imageAlt: 'Champagne chrome French nail extensions at Salonairee Nail Bar',
    objectPositionClass: '',
  },
  {
    id: 'gal-5',
    title: 'Pearl Hydra-Glow Ritual',
    category: 'Skin & Spa',
    image: './assets/images/service_luxury_facial.jpg',
    imageAlt: 'Soothing luxury facial mask application at Salonairee Spa',
    objectPositionClass: '',
  },
  {
    id: 'gal-6',
    title: 'Vinayak Plaza Styling Lounge',
    category: 'Studio',
    image: INTERIOR_IMAGE,
    imageAlt:
      'Arched backlit vanity mirrors and quilted cognac styling chairs inside Salonairee',
    objectPositionClass: '',
  },
  {
    id: 'gal-7',
    title: 'Kundan & Mogra Bridal Artistry',
    category: 'Bridal',
    image: './assets/images/service_indian_bridal.jpg',
    imageAlt: 'Close-up of traditional Indian bridal jewelry and radiant complexion',
    objectPositionClass: 'obj-bridal-zoom',
  },
  {
    id: 'gal-8',
    title: 'Silky Dimensional Waves',
    category: 'Hair',
    image: './assets/images/service_hair_styling.jpg',
    imageAlt: 'Silky textured waves and salon finish',
    objectPositionClass: 'obj-waves-zoom',
  },
];

export const CLIENT_REVIEWS = [
  {
    id: 'rev-1',
    name: 'Ananya Mishra',
    serviceTag: 'Bridal Couture',
    rating: 5,
    quote:
      'Booked my wedding & reception look at Vinayak Plaza—the skin finish felt weightless for 14 hours and the floral bun stayed spotless all night.',
    initials: 'AM',
  },
  {
    id: 'rev-2',
    name: 'Priya Tiwari',
    serviceTag: 'Hydra-Glow Facial',
    rating: 5,
    quote:
      'Finally found a salon in Maldahiya that genuinely understands sensitive skin. Zero redness, immaculate hygiene, and such a calming ambiance.',
    initials: 'PT',
  },
  {
    id: 'rev-3',
    name: 'Aarav Singh',
    serviceTag: 'Hair & Beard Grooming',
    rating: 5,
    quote:
      'Consistent precision fades and great attention to detail every single visit. Luxury feel without intimidating pricing.',
    initials: 'AS',
  },
  {
    id: 'rev-4',
    name: 'Ritu Verma',
    serviceTag: 'Balayage & Nail Bar',
    rating: 5,
    quote:
      'Got dimensional caramel balayage along with champagne chrome extensions. My hair feels softer than before coloring—truly skilled stylists.',
    initials: 'RV',
  },
  {
    id: 'rev-5',
    name: 'Nandini Gupta',
    serviceTag: 'Pre-Bridal Package',
    rating: 5,
    quote:
      'The 3-visit pre-bridal package made everything effortless before my wedding week. Warm staff, punctual slots, and spotless treatment rooms.',
    initials: 'NG',
  },
  {
    id: 'rev-6',
    name: 'Siddharth Rai',
    serviceTag: 'Executive Grooming',
    rating: 5,
    quote:
      'Easy ground-floor access at Vinayak Plaza and courteous professionals. Easily the finest unisex studio in central Varanasi.',
    initials: 'SR',
  },
];

export const STUDIO_CHAPTERS = [
  {
    id: 'lounge',
    title: '01. Vinayak Plaza Styling Lounge',
    description:
      'Designed as a tranquil sanctuary away from Varanasi city bustle, featuring backlit arched mirrors, ergonomic plush chairs, and calming acoustic warmth.',
    image: INTERIOR_IMAGE,
    positionClass: '',
  },
  {
    id: 'bridal',
    title: '02. Dedicated Bridal & Makeup Suite',
    description:
      'Private bridal dressing and airbrush suites tailored for Banarasi weddings, engagement ceremonies, and effortless family get-ready sessions.',
    image: HERO_IMAGE,
    positionClass: 'obj-hero-portrait',
  },
  {
    id: 'hygiene',
    title: '03. Clinical Hygiene & Genuine Formulations',
    description:
      'UV-sanitized tools before every client, single-use disposables for facials and waxing, and authentic dermatologically tested international hair & skin lines.',
    image: INTERIOR_IMAGE,
    positionClass: '',
  },
];

export const TIME_SLOTS = [
  '10:30 AM',
  '11:30 AM',
  '01:00 PM',
  '02:30 PM',
  '04:00 PM',
  '05:30 PM',
  '07:00 PM',
  '08:00 PM',
];
