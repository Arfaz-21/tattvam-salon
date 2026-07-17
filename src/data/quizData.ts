export interface QuizOption {
  id: string;
  text: string;
  value: string; // value used for matching
}

export interface QuizQuestion {
  id: string;
  question: string;
  description?: string;
  options: QuizOption[];
}

export interface QuizRecommendation {
  serviceId: string;
  title: string;
  description: string;
  matchReason: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'concern',
    question: 'What is your primary hair concern?',
    description: 'Select the issue you would most like to address.',
    options: [
      { id: 'c1', text: 'Unruly frizz and dry texture', value: 'frizz' },
      { id: 'c2', text: 'Damage, breakage, and split ends', value: 'damage' },
      { id: 'c3', text: 'Dullness and lack of hydration', value: 'dryness' },
      { id: 'c4', text: 'Scalp issues or hair thinning', value: 'scalp' },
    ],
  },
  {
    id: 'type',
    question: 'What is your natural hair type?',
    description: 'Select the structure that closest resembles your hair.',
    options: [
      { id: 't1', text: 'Straight and fine/medium', value: 'straight' },
      { id: 't2', text: 'Wavy with light texture', value: 'wavy' },
      { id: 't3', text: 'Curly with defined spirals', value: 'curly' },
      { id: 't4', text: 'Coily or tightly textured', value: 'coily' },
    ],
  },
  {
    id: 'treated',
    question: 'Has your hair been chemically treated recently?',
    description: 'Includes coloring, bleaching, smoothing, or perms.',
    options: [
      { id: 'h1', text: 'Yes, colored or bleached', value: 'colored' },
      { id: 'h2', text: 'Yes, chemically straightened or relaxed', value: 'straightened' },
      { id: 'h3', text: 'No, my hair is virgin or natural', value: 'natural' },
    ],
  },
  {
    id: 'goal',
    question: 'What is your ultimate hair goal?',
    description: 'What result would make you happiest?',
    options: [
      { id: 'g1', text: 'Glossy, perfectly straight, and sleek hair', value: 'straight_sleek' },
      { id: 'g2', text: 'Frizz-free, manageable hair with natural wave', value: 'smooth_wave' },
      { id: 'g3', text: 'Deeply repaired, strong, and bouncy fibers', value: 'repaired_bounce' },
      { id: 'g4', text: 'Deep hydration and healthy, clean scalp', value: 'healthy_moist' },
    ],
  },
];

export function getQuizRecommendation(answers: Record<string, string>): QuizRecommendation {
  const concern = answers['concern'];
  const goal = answers['goal'];
  const treated = answers['treated'];

  // Nanoplastia path: straight_sleek, natural/frizz
  if (goal === 'straight_sleek' || (concern === 'frizz' && goal === 'straight_sleek')) {
    return {
      serviceId: 'treatment-nanoplastia',
      title: 'Nanoplastia Organic Treatment',
      description: 'The ultimate organic hair realignment and restoration system.',
      matchReason: 'Based on your goal for perfectly straight, sleek, and frizz-free hair, Nanoplastia is our premium recommendation. It uses nanotechnology to infuse organic amino acids deep into your hair fibers, offering long-lasting straightening and rich nutrition without harsh chemicals.',
    };
  }

  // Botox path: damage / repaired_bounce / straightened
  if (concern === 'damage' || goal === 'repaired_bounce' || treated === 'straightened') {
    return {
      serviceId: 'treatment-botox',
      title: 'Botox Hair Treatment',
      description: 'Intense anti-aging and fiber reconstruction therapy.',
      matchReason: 'For hair that has experienced chemical stress, dryness, or damage, our Hair Botox acts as a deep filler. It reconstructs damaged protein bonds, deposits nourishing lipids, and restores elasticity, giving you repaired, bouncing, and silky hair.',
    };
  }

  // Keratin path: smooth_wave / frizz
  if (concern === 'frizz' || goal === 'smooth_wave') {
    return {
      serviceId: 'treatment-keratin',
      title: 'Keratin Smoothing Treatment',
      description: 'Frizz elimination and keratin protein replenishment.',
      matchReason: 'If you want to eliminate frizz, seal cuticle layers, and speed up blowdry time while retaining natural hair body, Keratin is your perfect match. It infuses protective proteins into the hair shaft, shielding it from humidity.',
    };
  }

  // Olaplex / Premium Spa path: colored / dry
  if (treated === 'colored' && concern === 'dryness') {
    return {
      serviceId: 'hair-spa-premium',
      title: 'Luxury Olaplex Repair Spa',
      description: 'Deep bond repair for colored and chemically highlighted hair.',
      matchReason: 'Since your hair has been colored or bleached and feels dry, the Olaplex Repair Spa is uniquely suited to reconnect broken disulphide bonds. It rebuilds structural integrity and preserves your color vibrance.',
    };
  }

  // Default: Nourishing Hair Spa
  return {
    serviceId: 'hair-spa-nourish',
    title: 'Deep Nourishing Hair Spa',
    description: 'Refreshing moisture infusion and scalp revitalization.',
    matchReason: 'For natural upkeep, hydration, and deep relaxation, our signature Deep Nourishing Hair Spa combines steam therapy with high-performance hair masques to feed your hair from roots to tips.',
  };
}
