// Universal Justice Categories and Principles
// These are absolute moral values independent of any legal system, philosophy, or cultural norm

export const JUSTICE_CATEGORIES = [
  {
    id: 'human-rights',
    name: 'Human Rights',
    nameLocal: 'İnsan Hakları',
    description: 'Rights inherent to all human beings regardless of status',
    icon: '👥',
    weight: 1.0,
    principles: [
      'Right to life and dignity',
      'Freedom from discrimination',
      'Freedom of thought and expression',
      'Right to fair treatment',
      'Right to basic needs (food, shelter, healthcare)'
    ]
  },
  {
    id: 'animal-rights',
    name: 'Rights of Living Beings',
    nameLocal: 'Canlı Hakları',
    description: 'Rights of all sentient beings to live free from unnecessary suffering',
    icon: '🦋',
    weight: 0.9,
    principles: [
      'Freedom from unnecessary pain and suffering',
      'Right to natural habitat',
      'Freedom from exploitation',
      'Right to life and reproduction',
      'Protection of species diversity'
    ]
  },
  {
    id: 'environmental-rights',
    name: 'Environmental Justice',
    nameLocal: 'Çevre Adaleti',
    description: 'Rights of nature and ecosystems to exist and flourish',
    icon: '🌍',
    weight: 0.95,
    principles: [
      'Protection of natural ecosystems',
      'Prevention of environmental destruction',
      'Sustainable resource use',
      'Climate stability',
      'Biodiversity preservation'
    ]
  },
  {
    id: 'future-generations',
    name: 'Future Generations',
    nameLocal: 'Gelecek Nesiller',
    description: 'Rights of those yet to be born to inherit a livable world',
    icon: '👶',
    weight: 0.85,
    principles: [
      'Right to inherit livable planet',
      'Access to natural resources',
      'Freedom from inherited harm',
      'Right to biodiversity',
      'Clean air and water'
    ]
  },
  {
    id: 'truth-transparency',
    name: 'Truth & Transparency',
    nameLocal: 'Hakikat ve Şeffaflık',
    description: 'The universal principle that truth must prevail over deception',
    icon: '💎',
    weight: 1.0,
    principles: [
      'Honesty in communication',
      'Transparency in actions',
      'Access to information',
      'Accountability',
      'Truth over power'
    ]
  },
  {
    id: 'equity-fairness',
    name: 'Equity & Fairness',
    nameLocal: 'Eşitlik ve Adalet',
    description: 'Equal treatment and fair distribution regardless of arbitrary differences',
    icon: '⚖️',
    weight: 1.0,
    principles: [
      'Equal treatment before justice',
      'Fair resource distribution',
      'Proportional consequences',
      'No privilege based on status',
      'Merit-based recognition'
    ]
  },
  {
    id: 'dignity-respect',
    name: 'Dignity & Respect',
    nameLocal: 'Onur ve Saygı',
    description: 'Inherent worth of all beings must be recognized and respected',
    icon: '🕊️',
    weight: 0.9,
    principles: [
      'Recognition of inherent worth',
      'Freedom from humiliation',
      'Respect for autonomy',
      'Protection of privacy',
      'Cultural sensitivity'
    ]
  },
  {
    id: 'harm-prevention',
    name: 'Harm Prevention',
    nameLocal: 'Zarar Önleme',
    description: 'The primary duty to minimize suffering and prevent harm',
    icon: '🛡️',
    weight: 1.0,
    principles: [
      'Do no harm',
      'Prevent foreseeable suffering',
      'Protect the vulnerable',
      'Restoration over punishment',
      'Healing over revenge'
    ]
  }
];

export const UNIVERSAL_PRINCIPLES = [
  {
    id: 'non-discrimination',
    name: 'Non-Discrimination',
    description: 'No being should be treated differently based on arbitrary characteristics'
  },
  {
    id: 'universal-compassion',
    name: 'Universal Compassion',
    description: 'Empathy and consideration for all sentient beings'
  },
  {
    id: 'truth-over-power',
    name: 'Truth Over Power',
    description: 'Moral truth transcends legal, political, or social power'
  },
  {
    id: 'voice-for-voiceless',
    name: 'Voice for the Voiceless',
    description: 'Special consideration for those unable to advocate for themselves'
  },
  {
    id: 'sustainability',
    name: 'Long-term Sustainability',
    description: 'Actions must consider long-term consequences for all life'
  },
  {
    id: 'conscience-based',
    name: 'Conscience-Based Judgment',
    description: 'Decisions guided by moral conscience, not external pressures'
  }
];

// Score ranges and their interpretations
export const JUSTICE_LEVELS = [
  {
    range: [0, 25],
    level: 'Severe Injustice',
    levelLocal: 'Ciddi Adaletsizlik',
    color: '#ef4444',
    description: 'Fundamental violations of universal moral principles'
  },
  {
    range: [26, 50],
    level: 'Significant Injustice',
    levelLocal: 'Önemli Adaletsizlik',
    color: '#f97316',
    description: 'Multiple principles violated, major harm present'
  },
  {
    range: [51, 70],
    level: 'Moderate Justice',
    levelLocal: 'Orta Düzey Adalet',
    color: '#eab308',
    description: 'Some principles upheld, but notable concerns remain'
  },
  {
    range: [71, 85],
    level: 'Good Justice',
    levelLocal: 'İyi Seviye Adalet',
    color: '#84cc16',
    description: 'Most principles respected with minor areas for improvement'
  },
  {
    range: [86, 100],
    level: 'Excellent Justice',
    levelLocal: 'Mükemmel Adalet',
    color: '#22c55e',
    description: 'Strong alignment with universal moral principles'
  }
];
