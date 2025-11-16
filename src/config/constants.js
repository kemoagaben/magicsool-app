// Magicsool Platform - Global Constants
// Version: 6.2.1

export const PLATFORM_CONFIG = {
  VERSION: '6.2.1',
  NAME: 'Magicsool',
  DESCRIPTION: 'Türkiye\'nin En Kapsamlı Yapay Zeka Destekli Eğitim Platformu',
  UPTIME_TARGET: 99.98,
};

export const EXAM_TYPES = {
  YKS: {
    id: 'yks',
    name: 'YKS (TYT/AYT)',
    description: 'Yükseköğretim Kurumları Sınavı',
    subjects: ['Matematik', 'Fizik', 'Kimya', 'Biyoloji', 'Türkçe', 'Tarih', 'Coğrafya', 'Felsefe', 'Din Kültürü', 'Edebiyat', 'Geometri'],
    tests: ['TYT', 'AYT-SAY', 'AYT-EA', 'AYT-SOZ', 'AYT-DIL'],
    totalQuestions: 550000,
  },
  LGS: {
    id: 'lgs',
    name: 'LGS',
    description: 'Liselere Geçiş Sınavı',
    subjects: ['Matematik', 'Türkçe', 'Fen Bilimleri', 'İnkılap Tarihi', 'Din Kültürü', 'Yabancı Dil'],
    totalQuestions: 285000,
  },
  KPSS: {
    id: 'kpss',
    name: 'KPSS',
    description: 'Kamu Personel Seçme Sınavı',
    subjects: ['Genel Yetenek', 'Genel Kültür', 'Eğitim Bilimleri', 'Alan Bilgisi'],
    totalQuestions: 420000,
  },
  DGS: {
    id: 'dgs',
    name: 'DGS',
    description: 'Dikey Geçiş Sınavı',
    subjects: ['Sayısal', 'Sözel'],
    totalQuestions: 180000,
  },
  ALES: {
    id: 'ales',
    name: 'ALES',
    description: 'Akademik Personel ve Lisansüstü Eğitimi Giriş Sınavı',
    subjects: ['Sayısal', 'Sözel'],
    totalQuestions: 195000,
  },
  YDT: {
    id: 'ydt',
    name: 'YDT',
    description: 'Yabancı Dil Testi',
    languages: ['İngilizce', 'Almanca', 'Fransızca', 'Rusça', 'Arapça'],
    totalQuestions: 145000,
  },
  MSU: {
    id: 'msu',
    name: 'MSÜ',
    description: 'Milli Savunma Üniversitesi Sınavı',
    subjects: ['Matematik', 'Fizik', 'Kimya', 'Biyoloji', 'Türkçe'],
    totalQuestions: 125000,
  },
};

export const AI_MODULES = {
  PERSONALIZATION: {
    version: '6.2.1',
    name: 'Hiper-Kişiselleştirme Motoru',
    features: [
      'Öğrenme stili analizi',
      'Güçlü/zayıf alan tespiti',
      'Kişiselleştirilmiş öğrenme yolu',
      'Adaptif zorluk ayarı',
      'Performans tahmini'
    ],
  },
  AVATAR: {
    version: '5.1.3',
    name: 'AI Kişilik Avatarı - Ayşe Öğretmen',
    personalities: [
      { id: 'ayse', name: 'Ayşe Öğretmen', type: 'Empatik ve Destekleyici' },
      { id: 'ahmet', name: 'Ahmet Hoca', type: 'Motivasyonel ve Enerjik' },
      { id: 'zeynep', name: 'Zeynep Abla', type: 'Sabırlı ve Analitik' },
    ],
    emotions: ['Mutlu', 'Düşünceli', 'Destekleyici', 'Heyecanlı', 'Empatik', 'Cesaretlendirici'],
  },
  SOCRATIC: {
    version: '4.7.2',
    name: 'Sokratik Rehberlik Modülü',
    methods: [
      'Yönlendirici sorular',
      'Eleştirel düşünme geliştirme',
      'Kavramsal anlama kontrolü',
      'Adım adım çözüm rehberliği',
    ],
  },
  ASSESSMENT: {
    version: '3.9.1',
    name: 'Adaptif Değerlendirme Motoru',
    features: [
      'Gerçek zamanlı performans analizi',
      'Dinamik soru seçimi',
      'Yetenek seviyesi tespiti',
      'Gap analizi',
    ],
  },
  EMOTION: {
    version: '2.6.4',
    name: 'Duygu Analizi ve Tepki Modülü',
    accuracy: 93.8,
    features: [
      'Yüz ifadesi analizi',
      'Ses tonu analizi',
      'Metin duygu analizi',
      'Motivasyon seviyesi tespiti',
    ],
  },
  PHOTO_SOLVER: {
    version: '7.3.2',
    name: 'Gelişmiş Foto Çözücü',
    accuracy: 97.3,
    supportedTypes: ['El yazısı', 'Basılı metin', 'Matematiksel ifadeler', 'Grafikler', 'Şemalar'],
  },
  MEMORY: {
    version: '4.1.8',
    name: 'Gelişmiş Hafıza Teknikleri',
    techniques: [
      'Hafıza Sarayı (Memory Palace)',
      'Aralıklı Tekrar (Spaced Repetition)',
      'Chunking',
      'Mnemonik teknikler',
      'Görselleştirme',
    ],
  },
};

export const GAMIFICATION = {
  REFLEX_MATH: {
    name: 'Refleks Matematik',
    improvement: '+48%',
    description: 'Hızlı matematiksel işlem oyunu',
    levels: 50,
  },
  PROBLEM_RPG: {
    name: 'Problem RPG',
    improvement: '+41%',
    description: 'Rol yapma tarzı problem çözme macerası',
    chapters: 12,
  },
  FORMULA_QUEST: {
    name: 'Formül Quest',
    improvement: '+55%',
    description: 'Formül ezberleme ve uygulama maceraları',
    quests: 200,
  },
  MATH_DUEL: {
    name: 'Matematik Düellosu',
    improvement: '+44%',
    description: 'Çoklu oyuncu matematik yarışması',
    modes: ['1v1', 'Takım', 'Turnuva'],
  },
};

export const LIVE_STATS = {
  TARGET_UPTIME: 99.98,
  ACTIVE_STUDENTS: 187000,
  ACTIVE_TEACHERS: 47000,
  COMPLETED_LESSONS: 28000000,
  ANSWERED_QUESTIONS: 89000000,
  AI_INTERACTIONS: 45000000,
  SOLVED_PHOTOS: 4100000,
  AVATAR_SESSIONS: 2800000,
};

export const QUESTION_BANK = {
  TOTAL_QUESTIONS: 2100000,
  VIDEO_SOLUTIONS: 2100000,
  OSYM_ORIGINAL: 8500,
  AI_GENERATED: 2091500,
  DIFFICULTY_LEVELS: ['Kolay', 'Orta', 'Zor'],
  CATEGORIES: {
    YKS: 550000,
    LGS: 285000,
    KPSS: 420000,
    DGS: 180000,
    ALES: 195000,
    YDT: 145000,
    MSU: 125000,
    OTHER: 200000,
  },
};

export const API_ENDPOINTS = {
  OPENAI: {
    enabled: true,
    model: 'gpt-3.5-turbo',
    features: ['Chat', 'Soru Çözme', 'Ders Planlama', 'Soru Üretme'],
  },
  OSYM: {
    enabled: true,
    features: ['Geçmiş Sorular', 'İstatistikler', 'Müfredat'],
  },
  MEB: {
    enabled: true,
    features: ['Müfredat', 'Hedefler', 'Standartlar'],
  },
};

export const PERFORMANCE_METRICS = {
  RESPONSE_TIME: 0.3, // seconds
  EMOTION_ACCURACY: 93.8, // percent
  PHOTO_RECOGNITION: 97.3, // percent
  SYSTEM_UPTIME: 99.98, // percent

  IMPROVEMENTS: {
    LEARNING_SPEED: 68, // percent
    SUCCESS_RATE: 74, // percent
    MOTIVATION: 94, // percent
    LONG_TERM_RETENTION: 89, // percent
    USER_SATISFACTION: 96.8, // percent
  },

  MEMORY_RETENTION: {
    MEMORY_PALACE: 94, // percent
    SPACED_REPETITION: 97, // percent
  },
};

export const COLORS = {
  primary: '#6366f1',
  secondary: '#8b5cf6',
  success: '#10b981',
  warning: '#f59e0b',
  danger: '#ef4444',
  info: '#3b82f6',
};
