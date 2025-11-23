/**
 * Justice Analyzer - Universal Conscience-Based Justice Evaluation System
 *
 * This system analyzes any situation, law, decision, or material through the lens
 * of absolute universal moral principles, independent of any legal framework,
 * philosophy, culture, or institutional bias.
 *
 * It acts as the "voice of conscience" - evaluating only whether actions align
 * with fundamental moral truths that protect all beings and promote genuine justice.
 */

import { JUSTICE_CATEGORIES, UNIVERSAL_PRINCIPLES, JUSTICE_LEVELS } from '../constants/justiceCategories';

/**
 * Keywords and patterns associated with each justice category
 * These help identify which categories are relevant to the submitted case
 */
const CATEGORY_INDICATORS = {
  'human-rights': [
    'human', 'person', 'people', 'individual', 'citizen', 'rights', 'freedom',
    'liberty', 'discrimination', 'equality', 'dignity', 'life', 'death', 'torture',
    'slavery', 'prison', 'detention', 'speech', 'expression', 'privacy', 'fair trial',
    'insan', 'kişi', 'birey', 'hak', 'özgürlük', 'eşitlik', 'ayrımcılık'
  ],
  'animal-rights': [
    'animal', 'wildlife', 'species', 'hunting', 'extinction', 'habitat', 'pet',
    'farm', 'slaughter', 'testing', 'zoo', 'cruelty', 'sentient', 'creature',
    'hayvan', 'tür', 'vahşi yaşam', 'avlanma', 'yok olma', 'habitat'
  ],
  'environmental-rights': [
    'environment', 'nature', 'pollution', 'climate', 'forest', 'ocean', 'river',
    'air', 'water', 'soil', 'ecosystem', 'deforestation', 'mining', 'waste',
    'çevre', 'doğa', 'kirlilik', 'iklim', 'orman', 'su', 'hava', 'ekosistem'
  ],
  'future-generations': [
    'future', 'generation', 'children', 'legacy', 'sustainable', 'long-term',
    'heritage', 'inheritance', 'posterity', 'tomorrow', 'descendants',
    'gelecek', 'nesil', 'çocuk', 'sürdürülebilir', 'miras', 'yarın'
  ],
  'truth-transparency': [
    'truth', 'lie', 'honesty', 'transparency', 'deception', 'fraud', 'cover-up',
    'disclosure', 'information', 'secret', 'hidden', 'reveal', 'honest',
    'hakikat', 'yalan', 'dürüstlük', 'şeffaflık', 'saklama', 'gizli', 'doğru'
  ],
  'equity-fairness': [
    'fair', 'unfair', 'equal', 'inequality', 'justice', 'injustice', 'bias',
    'privilege', 'disadvantage', 'opportunity', 'distribution', 'access',
    'adil', 'eşit', 'adaletsiz', 'ayrıcalık', 'fırsat', 'dağılım'
  ],
  'dignity-respect': [
    'dignity', 'respect', 'honor', 'humiliation', 'shame', 'insult', 'degrading',
    'worth', 'value', 'autonomy', 'consent', 'privacy', 'reputation',
    'onur', 'saygı', 'değer', 'küçük düşürme', 'mahrem', 'itibar'
  ],
  'harm-prevention': [
    'harm', 'damage', 'injury', 'suffering', 'pain', 'violence', 'abuse',
    'protection', 'safety', 'danger', 'risk', 'victim', 'vulnerable',
    'zarar', 'acı', 'şiddet', 'istismar', 'koruma', 'güvenlik', 'mağdur'
  ]
};

/**
 * Negative indicators - words/concepts that suggest injustice
 */
const NEGATIVE_INDICATORS = [
  'kill', 'murder', 'torture', 'abuse', 'exploit', 'oppress', 'discriminate',
  'destroy', 'harm', 'injure', 'violate', 'deny', 'deprive', 'steal',
  'deceive', 'corrupt', 'manipulate', 'coerce', 'force', 'dominate',
  'öldür', 'işkence', 'istismar', 'sömür', 'ayrımcılık', 'zarar', 'zorla'
];

/**
 * Positive indicators - words/concepts that suggest justice
 */
const POSITIVE_INDICATORS = [
  'protect', 'help', 'care', 'respect', 'honor', 'preserve', 'sustain',
  'equal', 'fair', 'transparent', 'honest', 'compassion', 'dignity',
  'freedom', 'rights', 'justice', 'peace', 'healing', 'restore',
  'koru', 'yardım', 'özen', 'saygı', 'eşit', 'adil', 'özgür', 'barış'
];

/**
 * Analyzes text to determine which justice categories are relevant
 */
function identifyRelevantCategories(text) {
  const lowerText = text.toLowerCase();
  const relevance = {};

  JUSTICE_CATEGORIES.forEach(category => {
    const indicators = CATEGORY_INDICATORS[category.id] || [];
    let count = 0;

    indicators.forEach(indicator => {
      const regex = new RegExp(`\\b${indicator}\\b`, 'gi');
      const matches = lowerText.match(regex);
      if (matches) {
        count += matches.length;
      }
    });

    relevance[category.id] = {
      category,
      relevanceScore: count,
      isRelevant: count > 0
    };
  });

  return relevance;
}

/**
 * Analyzes the moral sentiment of the text
 */
function analyzeMoralSentiment(text) {
  const lowerText = text.toLowerCase();

  let negativeCount = 0;
  let positiveCount = 0;

  NEGATIVE_INDICATORS.forEach(indicator => {
    const regex = new RegExp(`\\b${indicator}`, 'gi');
    const matches = lowerText.match(regex);
    if (matches) negativeCount += matches.length;
  });

  POSITIVE_INDICATORS.forEach(indicator => {
    const regex = new RegExp(`\\b${indicator}`, 'gi');
    const matches = lowerText.match(regex);
    if (matches) positiveCount += matches.length;
  });

  return {
    negativeCount,
    positiveCount,
    netSentiment: positiveCount - negativeCount,
    totalIndicators: negativeCount + positiveCount
  };
}

/**
 * Calculates justice score for a specific category
 */
function calculateCategoryScore(category, text, sentiment) {
  // Base score starts at 50 (neutral)
  let score = 50;

  // Adjust based on moral sentiment
  if (sentiment.totalIndicators > 0) {
    const sentimentRatio = sentiment.netSentiment / sentiment.totalIndicators;
    score += sentimentRatio * 30; // Can adjust ±30 points
  }

  // Check if specific principles are violated or upheld
  const violations = [];
  const upheld = [];

  category.principles.forEach((principle, index) => {
    const principleLower = principle.toLowerCase();

    // Check for violations
    NEGATIVE_INDICATORS.forEach(negIndicator => {
      if (text.toLowerCase().includes(negIndicator) &&
          (principleLower.includes(negIndicator) ||
           text.toLowerCase().includes(principleLower.split(' ')[0]))) {
        violations.push(principle);
        score -= 8; // Penalty for each violation
      }
    });

    // Check for upholding
    POSITIVE_INDICATORS.forEach(posIndicator => {
      if (text.toLowerCase().includes(posIndicator) &&
          (principleLower.includes(posIndicator) ||
           text.toLowerCase().includes(principleLower.split(' ')[0]))) {
        upheld.push(principle);
        score += 5; // Bonus for each principle upheld
      }
    });
  });

  // Ensure score stays within 0-100
  score = Math.max(0, Math.min(100, score));

  return {
    score: Math.round(score),
    violations,
    upheld,
    analysis: generateCategoryAnalysis(category, score, violations, upheld)
  };
}

/**
 * Generates human-readable analysis for a category
 */
function generateCategoryAnalysis(category, score, violations, upheld) {
  let analysis = '';

  if (score >= 70) {
    analysis = `This situation demonstrates respect for ${category.name}. `;
  } else if (score >= 40) {
    analysis = `This situation shows mixed alignment with ${category.name}. `;
  } else {
    analysis = `This situation raises serious concerns regarding ${category.name}. `;
  }

  if (violations.length > 0) {
    analysis += `Key concerns: ${violations.slice(0, 2).join(', ')}. `;
  }

  if (upheld.length > 0) {
    analysis += `Positive aspects: ${upheld.slice(0, 2).join(', ')}.`;
  }

  return analysis;
}

/**
 * Determines the overall justice level based on score
 */
function getJusticeLevel(score) {
  return JUSTICE_LEVELS.find(level =>
    score >= level.range[0] && score <= level.range[1]
  ) || JUSTICE_LEVELS[2]; // Default to moderate
}

/**
 * Main analysis function - the conscience-based evaluator
 */
export function analyzeJustice(input) {
  const {
    text = '',
    category = '',
    context = '',
    fileContent = ''
  } = input;

  // Combine all available text
  const fullText = `${text} ${category} ${context} ${fileContent}`.trim();

  if (!fullText) {
    return {
      error: 'Please provide content to analyze',
      errorLocal: 'Lütfen analiz edilecek içerik sağlayın'
    };
  }

  // Step 1: Identify relevant categories
  const categoryRelevance = identifyRelevantCategories(fullText);

  // Step 2: Analyze moral sentiment
  const sentiment = analyzeMoralSentiment(fullText);

  // Step 3: Calculate scores for each relevant category
  const categoryScores = {};
  let totalWeightedScore = 0;
  let totalWeight = 0;

  JUSTICE_CATEGORIES.forEach(category => {
    const relevance = categoryRelevance[category.id];

    if (relevance.isRelevant || JUSTICE_CATEGORIES.length === 8) {
      const categoryResult = calculateCategoryScore(category, fullText, sentiment);
      categoryScores[category.id] = categoryResult;

      // Weight by category importance and relevance
      const weight = category.weight * (relevance.relevanceScore > 0 ? relevance.relevanceScore : 0.5);
      totalWeightedScore += categoryResult.score * weight;
      totalWeight += weight;
    }
  });

  // Step 4: Calculate overall justice score
  const overallScore = totalWeight > 0
    ? Math.round(totalWeightedScore / totalWeight)
    : 50; // Default neutral if no clear indicators

  const justiceLevel = getJusticeLevel(overallScore);

  // Step 5: Generate overall analysis
  const overallAnalysis = generateOverallAnalysis(
    fullText,
    overallScore,
    categoryScores,
    sentiment
  );

  // Step 6: Generate recommendations
  const recommendations = generateRecommendations(categoryScores, overallScore);

  return {
    overallScore,
    justiceLevel,
    categoryScores,
    overallAnalysis,
    recommendations,
    sentiment,
    timestamp: new Date().toISOString()
  };
}

/**
 * Generates comprehensive overall analysis
 */
function generateOverallAnalysis(text, score, categoryScores, sentiment) {
  const level = getJusticeLevel(score);

  let analysis = `**Overall Assessment:** ${level.level} (Score: ${score}/100)\n\n`;

  analysis += `This evaluation is based on universal moral principles that transcend any specific legal system, culture, or philosophy. `;
  analysis += `It represents a conscience-based judgment focused on fundamental rights and ethical treatment of all beings.\n\n`;

  if (score >= 70) {
    analysis += `This situation generally aligns with principles of universal justice. `;
  } else if (score >= 40) {
    analysis += `This situation presents a complex moral landscape with both positive and concerning elements. `;
  } else {
    analysis += `This situation raises significant moral concerns that deserve serious attention. `;
  }

  // Identify strongest and weakest categories
  const scores = Object.entries(categoryScores).map(([id, result]) => ({
    id,
    score: result.score,
    category: JUSTICE_CATEGORIES.find(c => c.id === id)
  }));

  scores.sort((a, b) => b.score - a.score);

  if (scores.length > 0) {
    analysis += `\n\n**Strongest Area:** ${scores[0].category.name} (${scores[0].score}/100)`;
    if (scores.length > 1) {
      analysis += `\n**Most Concerning Area:** ${scores[scores.length - 1].category.name} (${scores[scores.length - 1].score}/100)`;
    }
  }

  return analysis;
}

/**
 * Generates actionable recommendations for improvement
 */
function generateRecommendations(categoryScores, overallScore) {
  const recommendations = [];

  // Find categories with low scores
  const concerns = Object.entries(categoryScores)
    .filter(([id, result]) => result.score < 60)
    .sort((a, b) => a[1].score - b[1].score);

  concerns.forEach(([id, result]) => {
    const category = JUSTICE_CATEGORIES.find(c => c.id === id);

    if (result.violations.length > 0) {
      recommendations.push({
        category: category.name,
        priority: result.score < 40 ? 'high' : 'medium',
        recommendation: `Address violations in: ${result.violations.join(', ')}`,
        icon: category.icon
      });
    }
  });

  // Add general recommendations based on overall score
  if (overallScore < 70) {
    recommendations.push({
      category: 'Universal Principles',
      priority: 'high',
      recommendation: 'Review fundamental universal principles of non-discrimination, compassion, and harm prevention',
      icon: '⚖️'
    });
  }

  if (recommendations.length === 0) {
    recommendations.push({
      category: 'Continuous Improvement',
      priority: 'low',
      recommendation: 'Continue monitoring and maintaining high ethical standards',
      icon: '✨'
    });
  }

  return recommendations;
}

/**
 * Analyzes uploaded file content
 */
export async function analyzeFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      const content = e.target.result;
      const analysis = analyzeJustice({
        text: content,
        category: `File: ${file.name}`,
        fileContent: content
      });
      resolve(analysis);
    };

    reader.onerror = reject;

    reader.readAsText(file);
  });
}

export default analyzeJustice;
