export interface Service {
  id: string;
  name: string;
  category: 'hair' | 'skin' | 'bridal' | 'wellness' | 'grooming';
  price: number;
  duration: string; // e.g. "45 mins"
  description: string;
  popular?: boolean;
  audience: ('men' | 'women' | 'kids')[];
}

export const servicesData: Service[] = [
  // Hair Services
  {
    id: 'hair-cut-women',
    name: 'Luxury Styled Haircut & Blowdry',
    category: 'hair',
    price: 1200,
    duration: '60 mins',
    description: 'Personalized haircut consulting, luxurious hair wash, and professional signature blowdry finish.',
    popular: true,
    audience: ['women'],
  },
  {
    id: 'hair-cut-men',
    name: 'Classic Men\'s Haircut & Styling',
    category: 'grooming',
    price: 450,
    duration: '30 mins',
    description: 'Precision haircut customized to your face shape, followed by a refreshing wash and premium styling.',
    popular: true,
    audience: ['men'],
  },
  {
    id: 'hair-cut-kids',
    name: 'Kids Gentle Haircut',
    category: 'hair',
    price: 250,
    duration: '25 mins',
    description: 'A patient and friendly styling session for your little ones (under 12 years).',
    audience: ['kids'],
  },
  {
    id: 'hair-spa-nourish',
    name: 'Deep Nourishing Hair Spa',
    category: 'hair',
    price: 1800,
    duration: '60 mins',
    description: 'Intense hydration therapy that restores shine, repairs damage, and strengthens hair follicles.',
    audience: ['men', 'women'],
  },
  {
    id: 'hair-spa-premium',
    name: 'Luxury Olaplex Repair Spa',
    category: 'hair',
    price: 3200,
    duration: '75 mins',
    description: 'Premium bond-building treatment that heals chemically damaged or colored hair from inside out.',
    popular: true,
    audience: ['women'],
  },
  {
    id: 'treatment-keratin',
    name: 'Keratin Smoothing Treatment',
    category: 'hair',
    price: 4999,
    duration: '150 mins',
    description: 'Protein infusion treatment that eliminates frizz, delivers brilliant shine, and relaxes curls for up to 4 months.',
    audience: ['women'],
  },
  {
    id: 'treatment-botox',
    name: 'Botox Hair Treatment',
    category: 'hair',
    price: 5999,
    duration: '180 mins',
    description: 'Anti-aging, deeply conditioning hair therapy that reconstructs damaged fibers, leaving hair silky and voluminous.',
    popular: true,
    audience: ['women'],
  },
  {
    id: 'treatment-nanoplastia',
    name: 'Nanoplastia Treatment',
    category: 'hair',
    price: 7499,
    duration: '210 mins',
    description: 'Cutting-edge organic hair restoration and long-lasting alignment that straightens hair naturally while restoring vital nutrients.',
    audience: ['women'],
  },

  // Skin & Facials
  {
    id: 'facial-gold',
    name: 'Golden Glow Luxury Facial',
    category: 'skin',
    price: 2500,
    duration: '60 mins',
    description: 'Indulgent facial using 24k gold extracts to stimulate cellular growth, firm the skin, and leave a luminous radiant glow.',
    popular: true,
    audience: ['women', 'men'],
  },
  {
    id: 'facial-hydra',
    name: 'Hydrafacial Premium',
    category: 'skin',
    price: 4500,
    duration: '75 mins',
    description: 'Multi-step skin resurfacing treatment combining cleansing, exfoliation, extraction, hydration, and antioxidant protection.',
    popular: true,
    audience: ['women', 'men'],
  },
  {
    id: 'detan-brightening',
    name: 'O3+ De-Tan & Brightening Treatment',
    category: 'skin',
    price: 1200,
    duration: '40 mins',
    description: 'Effective instant tan removal and skin repair treatment using premium O3+ formulations for ultimate clarity.',
    audience: ['women', 'men'],
  },

  // Grooming & Waxing
  {
    id: 'waxing-full-body',
    name: 'Premium Full Arms & Legs Rica Waxing',
    category: 'skin',
    price: 1500,
    duration: '45 mins',
    description: 'Smooth, painless hair removal using organic Rica wax, ideal for sensitive skin and slow hair regrowth.',
    audience: ['women'],
  },
  {
    id: 'beard-grooming',
    name: 'Beard Grooming & Royal Hot Towel Shave',
    category: 'grooming',
    price: 350,
    duration: '30 mins',
    description: 'Exquisite beard shaping with straight razor detailing, followed by a relaxing hot towel and conditioning oils.',
    audience: ['men'],
  },

  // Bridal & Makeup
  {
    id: 'bridal-makeup-hd',
    name: 'Bridal Makeup HD (Premium Package)',
    category: 'bridal',
    price: 15000,
    duration: '240 mins',
    description: 'Professional high-definition makeup, elegant hair styling, draping, and accessory settings for your dream wedding look.',
    popular: true,
    audience: ['women'],
  },
  {
    id: 'party-makeup',
    name: 'Celebration & Party Makeup',
    category: 'bridal',
    price: 4500,
    duration: '90 mins',
    description: 'Flawless makeup and hair styling tailored to suit evening events, festivals, or cocktail parties.',
    audience: ['women'],
  },

  // Wellness & Massage
  {
    id: 'massage-head-shoulder',
    name: 'Aromatic Head & Shoulder Massage',
    category: 'wellness',
    price: 800,
    duration: '30 mins',
    description: 'Soothing massage with herbal oils targeting tension hot spots in the neck, shoulders, and scalp.',
    audience: ['men', 'women'],
  },
  {
    id: 'massage-body',
    name: 'Luxury Full Body Swedish Massage',
    category: 'wellness',
    price: 2800,
    duration: '75 mins',
    description: 'Therapeutic full-body massage using long, flowing strokes to ease muscle tension, improve circulation, and deeply relax.',
    audience: ['men', 'women'],
  },

  // Nails
  {
    id: 'manicure-spa',
    name: 'Luxury Spa Manicure',
    category: 'wellness',
    price: 900,
    duration: '45 mins',
    description: 'Nail shaping, cuticle care, luxurious scrub, massage, and professional polish with high-shine seal.',
    audience: ['women'],
  },
  {
    id: 'pedicure-detox',
    name: 'Charcoal Detox Spa Pedicure',
    category: 'wellness',
    price: 1200,
    duration: '50 mins',
    description: 'Premium pedicure featuring activated charcoal scrub, clarifying clay mask, and deep massage to revive tired feet.',
    popular: true,
    audience: ['women', 'men'],
  },
];
