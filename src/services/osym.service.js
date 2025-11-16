// ÖSYM API Service
// Ölçme, Seçme ve Yerleştirme Merkezi Entegrasyonu

import { API_ENDPOINTS } from '../config/constants';

const OSYM_CONFIG = {
  baseURL: 'https://api.osym.gov.tr/v1', // Mock URL - gerçek API için değiştirilmeli
  enabled: API_ENDPOINTS.OSYM.enabled,
  features: API_ENDPOINTS.OSYM.features,
};

class OSYMService {
  constructor() {
    this.isEnabled = OSYM_CONFIG.enabled;
  }

  /**
   * Geçmiş sınav sorularını getir
   */
  async getPastQuestions(examType, year, subject) {
    // Mock data - gerçek API entegrasyonu için güncellenmeli
    return {
      success: true,
      examType,
      year,
      subject,
      questions: [
        {
          id: `osym_${examType}_${year}_1`,
          year: year,
          examType: examType,
          subject: subject,
          questionNumber: 1,
          text: 'Bir sayının 3 katının 5 fazlası 23 ise, bu sayı kaçtır?',
          options: ['4', '5', '6', '7'],
          correctAnswer: '6',
          difficulty: 'Orta',
          topic: 'Denklemler',
          statistics: {
            totalAnswered: 145832,
            correctAnswers: 98234,
            successRate: 67.4,
          },
        },
        {
          id: `osym_${examType}_${year}_2`,
          year: year,
          examType: examType,
          subject: subject,
          questionNumber: 2,
          text: 'f(x) = 2x² + 3x - 5 fonksiyonunun türevi nedir?',
          options: ['2x + 3', '4x + 3', '2x² + 3', '4x - 5'],
          correctAnswer: '4x + 3',
          difficulty: 'Zor',
          topic: 'Türev',
          statistics: {
            totalAnswered: 145832,
            correctAnswers: 72341,
            successRate: 49.6,
          },
        },
      ],
      metadata: {
        totalQuestions: 40,
        returnedQuestions: 2,
      },
    };
  }

  /**
   * Sınav istatistiklerini getir
   */
  async getExamStatistics(examType, year) {
    return {
      success: true,
      examType,
      year,
      statistics: {
        totalParticipants: 2847392,
        averageScore: 285.4,
        highestScore: 560.0,
        lowestScore: 0.0,
        subjectStatistics: {
          'Matematik': {
            averageCorrect: 8.5,
            averageWrong: 15.2,
            averageEmpty: 16.3,
            averageNet: 4.8,
          },
          'Türkçe': {
            averageCorrect: 18.2,
            averageWrong: 12.4,
            averageEmpty: 9.4,
            averageNet: 15.1,
          },
          'Fizik': {
            averageCorrect: 4.2,
            averageWrong: 8.6,
            averageEmpty: 1.2,
            averageNet: 2.1,
          },
        },
        scoreDistribution: [
          { range: '0-100', count: 425000, percentage: 14.9 },
          { range: '100-200', count: 782000, percentage: 27.5 },
          { range: '200-300', count: 895000, percentage: 31.4 },
          { range: '300-400', count: 581000, percentage: 20.4 },
          { range: '400-500', count: 151000, percentage: 5.3 },
          { range: '500-600', count: 13392, percentage: 0.5 },
        ],
      },
    };
  }

  /**
   * Müfredat bilgilerini getir
   */
  async getCurriculum(examType, subject) {
    return {
      success: true,
      examType,
      subject,
      curriculum: {
        topics: [
          {
            id: 1,
            name: 'Sayılar ve Cebir',
            subtopics: [
              'Tam sayılar',
              'Rasyonel sayılar',
              'Üslü sayılar',
              'Kökli sayılar',
              'Denklem ve eşitsizlikler',
            ],
            questionWeight: 25,
          },
          {
            id: 2,
            name: 'Fonksiyonlar',
            subtopics: [
              'Fonksiyon kavramı',
              'Fonksiyon türleri',
              'Fonksiyon işlemleri',
              'Ters fonksiyon',
            ],
            questionWeight: 15,
          },
          {
            id: 3,
            name: 'Geometri',
            subtopics: [
              'Temel geometrik kavramlar',
              'Üçgenler',
              'Dörtgenler',
              'Çember ve daire',
              'Katı cisimler',
            ],
            questionWeight: 20,
          },
        ],
        learningOutcomes: [
          'Rasyonel sayılarla işlem yapabilme',
          'Denklem ve eşitsizlik çözebilme',
          'Fonksiyon kavramını anlama ve uygulama',
          'Geometrik problemleri çözebilme',
        ],
        examFormat: {
          duration: 135, // minutes
          totalQuestions: 40,
          questionTypes: 'Çoktan seçmeli',
          scoringSystem: 'Doğru - (Yanlış/4)',
        },
      },
    };
  }

  /**
   * Yerleştirme puanı hesaplama
   */
  async calculateScore(answers, examType) {
    const { correct, wrong, empty } = answers;
    const net = correct - (wrong / 4);

    // Basitleştirilmiş puan hesaplama
    const baseScore = net * 3;
    const obpContribution = 0; // Ortaöğretim Başarı Puanı
    const totalScore = baseScore + obpContribution;

    return {
      success: true,
      examType,
      answers: {
        correct,
        wrong,
        empty,
        net: net.toFixed(2),
      },
      scores: {
        baseScore: baseScore.toFixed(2),
        obpContribution: obpContribution.toFixed(2),
        totalScore: totalScore.toFixed(2),
      },
      ranking: {
        estimatedRank: Math.floor(Math.random() * 100000) + 1000,
        totalParticipants: 2847392,
        percentile: 78.5,
      },
    };
  }

  /**
   * Sınav takvimini getir
   */
  async getExamCalendar(year) {
    return {
      success: true,
      year,
      exams: [
        {
          name: 'YKS (TYT)',
          date: '2024-06-08',
          registrationStart: '2024-03-15',
          registrationEnd: '2024-04-05',
          status: 'upcoming',
        },
        {
          name: 'YKS (AYT)',
          date: '2024-06-09',
          registrationStart: '2024-03-15',
          registrationEnd: '2024-04-05',
          status: 'upcoming',
        },
        {
          name: 'LGS',
          date: '2024-06-02',
          registrationStart: '2024-02-01',
          registrationEnd: '2024-02-22',
          status: 'upcoming',
        },
        {
          name: 'KPSS',
          date: '2024-07-14',
          registrationStart: '2024-04-01',
          registrationEnd: '2024-04-22',
          status: 'upcoming',
        },
      ],
    };
  }

  /**
   * Başarı analizi
   */
  async analyzePerformance(studentAnswers, examType) {
    return {
      success: true,
      analysis: {
        overallPerformance: 'İyi',
        strongTopics: ['Geometri', 'Sayılar'],
        weakTopics: ['Türev', 'İntegral'],
        recommendations: [
          'Türev konusunda daha fazla pratik yapmalısın',
          'İntegral sorularında kavramsal anlamayı güçlendir',
          'Geometri konusundaki başarını sürdür',
        ],
        studyPlan: {
          dailyHours: 4,
          weeklyDistribution: {
            'Matematik': 12,
            'Fizik': 8,
            'Kimya': 6,
            'Biyoloji': 4,
          },
        },
      },
    };
  }

  /**
   * Mock veri için yardımcı metod
   */
  async _fetchFromOSYM(endpoint, params = {}) {
    // Gerçek API entegrasyonu için bu metod kullanılacak
    console.log('ÖSYM API Call:', endpoint, params);

    // Simüle edilmiş gecikme
    await new Promise(resolve => setTimeout(resolve, 500));

    return {
      success: true,
      data: {},
    };
  }
}

export default new OSYMService();
