import React, { useState, useEffect } from 'react';
import { QUESTION_BANK, EXAM_TYPES } from '../../config/constants';
import { BookOpen, Video, Brain, Filter, Search, Play } from 'lucide-react';

export default function QuestionBankSystem({ examType = 'YKS', subject = 'Matematik' }) {
  const [questions, setQuestions] = useState([]);
  const [filters, setFilters] = useState({
    difficulty: 'Tümü',
    source: 'Tümü',
    hasVideo: false,
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedQuestion, setSelectedQuestion] = useState(null);

  useEffect(() => {
    // Simülasyon: Soru bankasından sorular yükle
    const mockQuestions = [
      {
        id: 1,
        text: 'Bir sayının 3 katının 5 fazlası 23 ise, bu sayı kaçtır?',
        difficulty: 'Kolay',
        source: 'AI Üretimi',
        subject: 'Matematik',
        topic: 'Denklemler',
        hasVideo: true,
        videoUrl: '#',
        correctAnswer: '6',
        options: ['4', '5', '6', '7'],
        solvedBy: 12847,
        averageTime: '45s',
      },
      {
        id: 2,
        text: 'f(x) = 2x² + 3x - 5 fonksiyonunun türevi nedir?',
        difficulty: 'Orta',
        source: 'ÖSYM Orijinal',
        subject: 'Matematik',
        topic: 'Türev',
        hasVideo: true,
        videoUrl: '#',
        correctAnswer: '4x + 3',
        options: ['2x + 3', '4x + 3', '2x² + 3', '4x - 5'],
        solvedBy: 8923,
        averageTime: '1m 20s',
      },
      {
        id: 3,
        text: 'Bir üçgenin iç açıları toplamı kaç derecedir?',
        difficulty: 'Kolay',
        source: 'AI Üretimi',
        subject: 'Geometri',
        topic: 'Üçgenler',
        hasVideo: true,
        videoUrl: '#',
        correctAnswer: '180°',
        options: ['90°', '180°', '270°', '360°'],
        solvedBy: 23941,
        averageTime: '20s',
      },
      {
        id: 4,
        text: 'lim (x→0) (sin x / x) limitinin değeri nedir?',
        difficulty: 'Zor',
        source: 'ÖSYM Orijinal',
        subject: 'Matematik',
        topic: 'Limit',
        hasVideo: true,
        videoUrl: '#',
        correctAnswer: '1',
        options: ['0', '1', '∞', 'Tanımsız'],
        solvedBy: 4237,
        averageTime: '2m 45s',
      },
    ];

    setQuestions(mockQuestions);
  }, [examType, subject]);

  const filteredQuestions = questions.filter((q) => {
    if (filters.difficulty !== 'Tümü' && q.difficulty !== filters.difficulty) return false;
    if (filters.source !== 'Tümü' && q.source !== filters.source) return false;
    if (filters.hasVideo && !q.hasVideo) return false;
    if (searchQuery && !q.text.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header & Stats */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Soru Bankası Sistemi</h2>
            <p className="text-gray-200">{examType} - {subject}</p>
          </div>
          <BookOpen className="w-12 h-12 text-white opacity-80" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard label="Toplam Soru" value={QUESTION_BANK.TOTAL_QUESTIONS.toLocaleString('tr-TR')} />
          <StatCard label="Video Çözüm" value={QUESTION_BANK.VIDEO_SOLUTIONS.toLocaleString('tr-TR')} />
          <StatCard label="ÖSYM Orijinal" value={QUESTION_BANK.OSYM_ORIGINAL.toLocaleString('tr-TR')} />
          <StatCard label="AI Üretimi" value={QUESTION_BANK.AI_GENERATED.toLocaleString('tr-TR')} />
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Filter className="w-5 h-5 text-white" />
          <h3 className="text-lg font-bold text-white">Filtreler</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Soru ara..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          {/* Difficulty Filter */}
          <select
            value={filters.difficulty}
            onChange={(e) => setFilters({ ...filters, difficulty: e.target.value })}
            className="px-4 py-2 bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="Tümü">Tüm Zorluklar</option>
            {QUESTION_BANK.DIFFICULTY_LEVELS.map((level) => (
              <option key={level} value={level}>{level}</option>
            ))}
          </select>

          {/* Source Filter */}
          <select
            value={filters.source}
            onChange={(e) => setFilters({ ...filters, source: e.target.value })}
            className="px-4 py-2 bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="Tümü">Tüm Kaynaklar</option>
            <option value="ÖSYM Orijinal">ÖSYM Orijinal</option>
            <option value="AI Üretimi">AI Üretimi</option>
          </select>
        </div>

        <div className="mt-4">
          <label className="flex items-center gap-2 text-white cursor-pointer">
            <input
              type="checkbox"
              checked={filters.hasVideo}
              onChange={(e) => setFilters({ ...filters, hasVideo: e.target.checked })}
              className="w-4 h-4 rounded"
            />
            <span className="text-sm">Sadece video çözümlü sorular</span>
          </label>
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {filteredQuestions.map((question) => (
          <div
            key={question.id}
            onClick={() => setSelectedQuestion(question)}
            className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 cursor-pointer hover:bg-opacity-15 transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-1 text-xs bg-purple-500 bg-opacity-20 text-purple-400 rounded">
                    {question.topic}
                  </span>
                  <span
                    className={`px-2 py-1 text-xs rounded ${
                      question.difficulty === 'Kolay'
                        ? 'bg-green-500 bg-opacity-20 text-green-400'
                        : question.difficulty === 'Orta'
                        ? 'bg-yellow-500 bg-opacity-20 text-yellow-400'
                        : 'bg-red-500 bg-opacity-20 text-red-400'
                    }`}
                  >
                    {question.difficulty}
                  </span>
                  <span className="px-2 py-1 text-xs bg-blue-500 bg-opacity-20 text-blue-400 rounded">
                    {question.source}
                  </span>
                  {question.hasVideo && (
                    <Video className="w-4 h-4 text-red-400" />
                  )}
                </div>
                <p className="text-white text-lg">{question.text}</p>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm text-gray-300">
              <div className="flex items-center gap-4">
                <span>{question.solvedBy.toLocaleString('tr-TR')} kişi çözdü</span>
                <span>Ort. süre: {question.averageTime}</span>
              </div>
              {question.hasVideo && (
                <button className="flex items-center gap-1 px-3 py-1 bg-red-500 bg-opacity-20 text-red-400 rounded hover:bg-opacity-30 transition-all">
                  <Play className="w-4 h-4" />
                  Video Çözüm
                </button>
              )}
            </div>

            {selectedQuestion?.id === question.id && (
              <div className="mt-4 pt-4 border-t border-white border-opacity-20">
                <h4 className="text-sm font-semibold text-gray-300 mb-3">Şıklar:</h4>
                <div className="grid grid-cols-2 gap-2">
                  {question.options.map((option, idx) => (
                    <div
                      key={idx}
                      className={`px-4 py-2 rounded-lg ${
                        option === question.correctAnswer
                          ? 'bg-green-500 bg-opacity-20 text-green-400 border border-green-400'
                          : 'bg-white bg-opacity-5 text-white'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}) {option}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredQuestions.length === 0 && (
        <div className="text-center py-12">
          <Brain className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-300">Filtrelerinize uygun soru bulunamadı.</p>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="bg-white bg-opacity-10 rounded-lg p-3 text-center">
      <p className="text-2xl font-bold text-white">{value}</p>
      <p className="text-xs text-gray-200 mt-1">{label}</p>
    </div>
  );
}
