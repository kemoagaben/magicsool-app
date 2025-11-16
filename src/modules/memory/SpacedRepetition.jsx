import React, { useState, useEffect } from 'react';
import { PERFORMANCE_METRICS } from '../../config/constants';
import { Calendar, Clock, TrendingUp, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';

export default function SpacedRepetition({ subject = 'Matematik' }) {
  const [cards, setCards] = useState([
    {
      id: 1,
      front: 'Pisagor Teoremi',
      back: 'a² + b² = c² (Dik üçgende hipotenüsün karesi, dik kenarların karelerinin toplamına eşittir)',
      interval: 7,
      nextReview: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      ease: 2.5,
      reviews: 4,
      lastReview: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    },
    {
      id: 2,
      front: 'Türev Tanımı',
      back: "f'(x) = lim(h→0) [f(x+h) - f(x)] / h",
      interval: 1,
      nextReview: new Date(),
      ease: 2.0,
      reviews: 1,
      lastReview: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    },
    {
      id: 3,
      front: 'İntegral - Belirsiz İntegral',
      back: '∫f(x)dx = F(x) + C (F\'(x) = f(x) olacak şekilde)',
      interval: 14,
      nextReview: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      ease: 2.8,
      reviews: 6,
      lastReview: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
    },
  ]);

  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [studyMode, setStudyMode] = useState(false);

  const retentionRate = PERFORMANCE_METRICS.MEMORY_RETENTION.SPACED_REPETITION;

  // Kartları önceliğe göre sırala (tarihi geçmiş olanlar önce)
  const sortedCards = [...cards].sort((a, b) => a.nextReview - b.nextReview);
  const dueCards = sortedCards.filter(card => card.nextReview <= new Date());
  const upcomingCards = sortedCards.filter(card => card.nextReview > new Date());

  const calculateNextInterval = (card, quality) => {
    // SM-2 Algoritması (SuperMemo)
    let newInterval;
    let newEase = card.ease;

    if (quality >= 3) {
      // Doğru cevap
      if (card.reviews === 0) {
        newInterval = 1;
      } else if (card.reviews === 1) {
        newInterval = 6;
      } else {
        newInterval = Math.round(card.interval * card.ease);
      }

      newEase = card.ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
    } else {
      // Yanlış cevap - başa dön
      newInterval = 1;
      newEase = Math.max(1.3, card.ease - 0.2);
    }

    return {
      interval: newInterval,
      ease: Math.max(1.3, newEase),
      nextReview: new Date(Date.now() + newInterval * 24 * 60 * 60 * 1000),
      reviews: card.reviews + 1,
      lastReview: new Date(),
    };
  };

  const handleReview = (quality) => {
    // quality: 1 (Hiç hatırlamadım) -> 5 (Mükemmel)
    const currentCard = dueCards[currentCardIndex];
    const updates = calculateNextInterval(currentCard, quality);

    setCards(cards.map(card =>
      card.id === currentCard.id
        ? { ...card, ...updates }
        : card
    ));

    setShowAnswer(false);
    setCurrentCardIndex(0);
  };

  const formatDate = (date) => {
    const now = new Date();
    const diff = Math.floor((date - now) / (1000 * 60 * 60 * 24));

    if (diff < 0) return 'Bugün tekrar et!';
    if (diff === 0) return 'Bugün';
    if (diff === 1) return 'Yarın';
    return `${diff} gün sonra`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Aralıklı Tekrar Sistemi</h2>
            <p className="text-gray-200">{subject} - Flashcard Çalışması</p>
          </div>
          <RefreshCw className="w-12 h-12 text-white opacity-80" />
        </div>

        <div className="mt-4 grid grid-cols-4 gap-4">
          <div className="bg-white bg-opacity-20 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-white">{retentionRate}%</p>
            <p className="text-xs text-gray-200">Uzun Vadeli Kalıcılık</p>
          </div>
          <div className="bg-white bg-opacity-20 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-white">{cards.length}</p>
            <p className="text-xs text-gray-200">Toplam Kart</p>
          </div>
          <div className="bg-white bg-opacity-20 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-white text-red-200">{dueCards.length}</p>
            <p className="text-xs text-gray-200">Tekrar Bekleyen</p>
          </div>
          <div className="bg-white bg-opacity-20 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-white">{upcomingCards.length}</p>
            <p className="text-xs text-gray-200">İlerde</p>
          </div>
        </div>
      </div>

      {!studyMode ? (
        <div className="space-y-6">
          {/* How It Works */}
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
            <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              Aralıklı Tekrar Nasıl Çalışır?
            </h3>
            <div className="space-y-2 text-gray-300 text-sm">
              <p>📅 Bilgileri unutmaya başlamadan önce tekrar edersin</p>
              <p>⏰ Her doğru cevap sonrası aralık uzar (1 gün → 6 gün → 14 gün → ...)</p>
              <p>❌ Yanlış cevaplarda kart başa döner</p>
              <p>🧠 Beyin, her tekrarda bilgiyi daha kalıcı hale getirir</p>
              <p>📈 {retentionRate}% uzun vadeli kalıcılık garantisi!</p>
            </div>
          </div>

          {/* Due Cards */}
          {dueCards.length > 0 && (
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-red-400" />
                  Bugün Tekrar Edilmesi Gerekenler ({dueCards.length})
                </h3>
                <button
                  onClick={() => setStudyMode(true)}
                  className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-all"
                >
                  Çalışmaya Başla
                </button>
              </div>

              <div className="space-y-2">
                {dueCards.map((card) => (
                  <div key={card.id} className="bg-white bg-opacity-5 rounded-lg p-4">
                    <p className="text-white font-semibold mb-2">{card.front}</p>
                    <div className="flex items-center gap-3 text-xs text-gray-300">
                      <span>Tekrar: {card.reviews}</span>
                      <span>•</span>
                      <span>Son: {formatDate(card.lastReview)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Upcoming Cards */}
          {upcomingCards.length > 0 && (
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-400" />
                Gelecek Tekrarlar ({upcomingCards.length})
              </h3>

              <div className="space-y-2">
                {upcomingCards.slice(0, 5).map((card) => (
                  <div key={card.id} className="flex items-center justify-between bg-white bg-opacity-5 rounded-lg p-3">
                    <div className="flex-1">
                      <p className="text-white text-sm">{card.front}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-300">{formatDate(card.nextReview)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        // Study Mode
        <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-8">
          {dueCards.length > 0 ? (
            <>
              <div className="flex items-center justify-between mb-6">
                <p className="text-gray-300">
                  Kart {currentCardIndex + 1} / {dueCards.length}
                </p>
                <button
                  onClick={() => setStudyMode(false)}
                  className="px-3 py-1 bg-red-500 bg-opacity-20 text-red-400 rounded hover:bg-opacity-30 transition-all"
                >
                  Çıkış
                </button>
              </div>

              <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl p-12 text-center mb-6 min-h-[300px] flex flex-col justify-center cursor-pointer"
                   onClick={() => setShowAnswer(!showAnswer)}>
                <h3 className="text-2xl font-bold text-white mb-4">
                  {showAnswer ? 'Cevap:' : 'Soru:'}
                </h3>
                <p className="text-xl text-white">
                  {showAnswer ? dueCards[currentCardIndex].back : dueCards[currentCardIndex].front}
                </p>
                {!showAnswer && (
                  <p className="text-sm text-gray-200 mt-6">Cevabı görmek için tıkla</p>
                )}
              </div>

              {showAnswer && (
                <div>
                  <p className="text-center text-gray-300 mb-4">Ne kadar iyi hatırladın?</p>
                  <div className="grid grid-cols-5 gap-2">
                    {[
                      { quality: 1, label: 'Hiç', color: 'bg-red-600' },
                      { quality: 2, label: 'Zor', color: 'bg-orange-600' },
                      { quality: 3, label: 'İyi', color: 'bg-yellow-600' },
                      { quality: 4, label: 'Kolay', color: 'bg-green-600' },
                      { quality: 5, label: 'Mükemmel', color: 'bg-emerald-600' },
                    ].map((option) => (
                      <button
                        key={option.quality}
                        onClick={() => handleReview(option.quality)}
                        className={`${option.color} hover:opacity-90 text-white px-4 py-3 rounded-lg transition-all`}
                      >
                        <p className="font-semibold">{option.label}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12">
              <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">Tebrikler!</h3>
              <p className="text-gray-300">Bugün için tüm kartları tamamladın!</p>
              <button
                onClick={() => setStudyMode(false)}
                className="mt-6 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-all"
              >
                Ana Menüye Dön
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
