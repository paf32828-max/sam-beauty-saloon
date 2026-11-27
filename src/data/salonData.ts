export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: 'Makeup' | 'Hair' | 'Skin & Care';
  description: string;
  image: string;
  imageAlt: string;
  /** Populate only when confirmed by salon management */
  duration?: string;
  /** Populate only when confirmed by salon management */
  price?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  alt: string;
  aspectClass: string;
}

export interface PillarItem {
  number: string;
  title: string;
  description: string;
}

export const SALON_INFO = {
  name: 'Sam Beauty Salon',
  taglineLine1: 'Your Beauty,',
  taglineLine2: 'Our Passion.',
  heroSubtitle:
    'Discover a beauty experience designed to make you feel confident, elegant and beautiful.',
  address: 'Shah, Ayub Shah Road, Mohra Wali, Taxila, 47080, Pakistan.',
  shortAddress: 'Ayub Shah Road, Mohra Wali, Taxila, 47080',
  phoneDisplay: '+92 303 8841521',
  phoneHref: 'tel:+923038841521',
  whatsappNumber: '923038841521',
  whatsappDisplay: '+92 303 8841521',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Sam+Beauty+Salon+Ayub+Shah+Road+Mohra+Wali+Taxila+47080+Pakistan',
  review: {
    rating: '5.0',
    scale: '5',
    author: 'Shani Awan',
    quote: 'Good work',
    sourceLabel: '1 available Google review',
  },
} as const;

export const SALON_IMAGES = {
  heroCampaign: '/src/assets/images/hero_campaign_portrait_1795806609678.jpg',
  salonInterior: '/src/assets/images/hero_salon_editorial_1795806111961.jpg',
  bridalMakeup: '/src/assets/images/service_bridal_makeup_1795806112587.jpg',
  partyMakeup: '/src/assets/images/gallery_salon_craft_1795806114176.jpg',
  hairStyling: '/src/assets/images/service_hair_styling_1795806112326.jpg',
  hairTreatment: '/src/assets/images/hair_treatment_ritual_1795806610576.jpg',
  skincareCampaign:
    '/src/assets/images/skincare_campaign_editorial_1795806609464.jpg',
  haircutStudio: '/src/assets/images/haircut_editorial_studio_1795806610948.jpg',
  manicurePedicure:
    '/src/assets/images/service_manicure_pedicure_1795806113704.jpg',
  beautyGrooming:
    '/src/assets/images/beauty_grooming_editorial_1795806610464.jpg',
  // Gallery-exclusive editorial images
  gallerySoftGlam:
    '/src/assets/images/gallery_soft_glam_portrait_1795807867156.jpg',
  galleryChignon:
    '/src/assets/images/gallery_chignon_styling_1795807867762.jpg',
  galleryVanity:
    '/src/assets/images/gallery_vanity_sanctuary_1795807867720.jpg',
  galleryBridalVeil:
    '/src/assets/images/gallery_bridal_veil_editorial_1795806612023.jpg',
  galleryBotanical:
    '/src/assets/images/service_facial_skincare_1795806113763.jpg',
  galleryPearlNails:
    '/src/assets/images/gallery_pearl_nail_care_1795807868428.jpg',
} as const;

/**
 * Suggested beauty salon service categories.
 * Edit, add, or remove items from this array to customize the services displayed.
 */
export const SERVICE_CATEGORIES: ServiceItem[] = [
  {
    id: 'bridal-makeup',
    number: '01',
    title: 'Bridal Makeup',
    category: 'Makeup',
    description:
      'Timeless, luminous bridal artistry tailored to complement your attire, features, and celebration lighting.',
    image: SALON_IMAGES.bridalMakeup,
    imageAlt:
      'Luxury bridal makeup portrait with luminous skin and champagne shimmer',
  },
  {
    id: 'party-makeup',
    number: '02',
    title: 'Party Makeup',
    category: 'Makeup',
    description:
      'Refined evening and festive makeup looks ranging from soft radiance to sculpted champagne glamour.',
    image: SALON_IMAGES.partyMakeup,
    imageAlt:
      'Editorial evening party makeup in bronze and warm champagne tones',
  },
  {
    id: 'hair-styling',
    number: '03',
    title: 'Hair Styling',
    category: 'Hair',
    description:
      'Polished blowouts, sculpted waves, and structured updos crafted for celebrations and effortless poise.',
    image: SALON_IMAGES.hairStyling,
    imageAlt: 'Glossy sculpted waves styled with a minimalist gold hairpin',
  },
  {
    id: 'hair-treatments',
    number: '04',
    title: 'Hair Treatments',
    category: 'Hair',
    description:
      'Nourishing conditioning and restorative care rituals designed to leave hair smooth, lustrous, and manageable.',
    image: SALON_IMAGES.hairTreatment,
    imageAlt:
      'Healthy lustrous hair alongside a botanical elixir on champagne stone',
  },
  {
    id: 'facial-skincare',
    number: '05',
    title: 'Facial & Skincare',
    category: 'Skin & Care',
    description:
      'Calming cleansing and hydration rituals focused on refreshing your complexion and restoring natural glow.',
    image: SALON_IMAGES.skincareCampaign,
    imageAlt:
      'Clean beauty skincare portrait in soft morning daylight on neutral plaster',
  },
  {
    id: 'haircuts',
    number: '06',
    title: 'Haircuts',
    category: 'Hair',
    description:
      'Thoughtful trims and tailored layered cuts shaped around your natural hair texture and personal style.',
    image: SALON_IMAGES.haircutStudio,
    imageAlt:
      'Precision layered brunette haircut silhouette in sunlit ivory studio',
  },
  {
    id: 'manicure-pedicure',
    number: '07',
    title: 'Manicure & Pedicure',
    category: 'Skin & Care',
    description:
      'Gentle nail shaping, cuticle care, and hand and foot pampering in a serene, unhurried setting.',
    image: SALON_IMAGES.manicurePedicure,
    imageAlt: 'Minimalist sheer manicured hands with botanical cuticle oil',
  },
  {
    id: 'beauty-grooming',
    number: '08',
    title: 'Beauty & Grooming',
    category: 'Skin & Care',
    description:
      'Everyday personal care and finishing touches designed to keep you feeling polished and refreshed.',
    image: SALON_IMAGES.beautyGrooming,
    imageAlt:
      'Artisan espresso wood brushes and linen cloth on honed travertine marble',
  },
];

/**
 * Curated 6-item gallery arranged in 3 balanced vertical+horizontal columns
 * with zero image repetition across Hero, About, or Services.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-soft-glam',
    title: 'Natural Luminous Finish',
    category: 'Makeup Artistry',
    caption: 'Dewy golden-rose complexion balanced for natural daylight.',
    image: SALON_IMAGES.gallerySoftGlam,
    alt: 'Editorial beauty portrait with luminous skin and soft rose tones',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gallery-chignon',
    title: 'Textured Bridal Chignon',
    category: 'Hair Styling',
    caption: 'Soft braided low updo accented with delicate pearl pins.',
    image: SALON_IMAGES.galleryChignon,
    alt: 'Low textured bridal hair chignon with pearl and gold hairpin',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gallery-pearl-nails',
    title: 'Silk & Ivory Manicure',
    category: 'Nail Care',
    caption: 'Sheer neutral polish paired with gentle botanical nourishment.',
    image: SALON_IMAGES.galleryPearlNails,
    alt: 'Sheer ivory manicure resting on travertine stone beside champagne silk',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gallery-bridal-veil',
    title: 'Bridal Hair Silhouette',
    category: 'Bridal Styling',
    caption: 'Delicate chignon accented with brushed gold pins and organza.',
    image: SALON_IMAGES.galleryBridalVeil,
    alt: 'Bridal chignon hairstyle with delicate gold pins and sheer veil',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gallery-vanity',
    title: 'Quiet Sanctuary Details',
    category: 'Salon Space',
    caption: 'Honed travertine counters and arched champagne-gold mirrors.',
    image: SALON_IMAGES.galleryVanity,
    alt: 'Minimalist salon vanity station with arched gold mirror and travertine',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gallery-botanical',
    title: 'Botanical Skin Rituals',
    category: 'Skincare',
    caption: 'Calm botanical formulations and warm organic linen textures.',
    image: SALON_IMAGES.galleryBotanical,
    alt: 'Amber botanical serum bottle with warm linen towel on travertine',
    aspectClass: 'aspect-[4/3]',
  },
];

export const WHY_CHOOSE_US: PillarItem[] = [
  {
    number: '01',
    title: 'Personalized Beauty Experience',
    description:
      'Every appointment begins with listening to your preferences so each look and care session feels tailored to you.',
  },
  {
    number: '02',
    title: 'Attention to Detail',
    description:
      'From seamless skin preparation to subtle finishing touches, every step is approached with unhurried precision.',
  },
  {
    number: '03',
    title: 'A Welcoming Environment',
    description:
      'A calm, welcoming space in Taxila where you can step away from daily routines and enjoy quiet self-care.',
  },
  {
    number: '04',
    title: 'Customer Satisfaction',
    description:
      'Our focus is leaving every guest feeling confident, comfortable, and genuinely cared for when they step out.',
  },
];

export const NAV_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'About', href: '#about'},
  {label: 'Services', href: '#services'},
  {label: 'Gallery', href: '#gallery'},
  {label: 'Reviews', href: '#reviews'},
  {label: 'Contact', href: '#contact'},
] as const;
