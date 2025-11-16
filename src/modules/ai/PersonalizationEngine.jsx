import React, { useState, useEffect } from 'react';
import { AI_MODULES } from '../../config/constants';
import { Brain, TrendingUp, Target, Zap, BarChart3, Award } from 'lucide-react';

export default function PersonalizationEngine({ studentId, onAnalysisComplete }) {
  const [analysis, setAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(true);

  const engineConfig = AI_MODULES.PERSONALIZATION;

  useEffect(() => {
    // Simülasyon: Öğrenci verilerini analiz et
    setTimeout(() => {
      const mockAnalysis = {
        learningStyle: 'Görsel ve Kinestetik',
        strengths: ['Geometri', 'Fizik', 'Problem Çözme'],
        weaknesses: ['Türkçe', 'Tarih', 'Ezbere Dayalı Konular'],
        recommendedPath: 'SAY (Sayısal)',
        difficultyLevel: 'Orta-İleri',
        performancePrediction: {
          YKS: 475,
          TYT: 115,
          AYT: 360,
        },
        studyPlan: [
          { subject: 'Matematik', weeklyHours: 12, priority: 'Yüksek' },
          { subject: 'Fizik', weeklyHours: 10, priority: 'Yüksek' },
          { subject: 'Kimya', weeklyHours: 8, priority: 'Orta' },
          { subject: 'Biyoloji', weeklyHours: 6, priority: 'Orta' },
          { subject: 'Türkçe', weeklyHours: 5, priority: 'Düşük (İyileştirme)' },
        ],
        adaptiveSettings: {
          questionDifficulty: 'Orta-Zor',
          explanationDetail: 'Detaylı',
          practiceFrequency: 'Yüksek',
          reviewInterval: 'Aralıklı (Spaced)',
        },
      };

      setAnalysis(mockAnalysis);
      setIsAnalyzing(false);
      onAnalysisComplete && onAnalysisComplete(mockAnalysis);
    }, 2000);
  }, [studentId]);

  if (isAnalyzing) {
    return (
      <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-8 flex flex-col items-center justify-center min-h-[400px]">
        <Brain className="w-16 h-16 text-purple-400 animate-pulse mb-4" />
        <h3 className="text-xl font-bold text-white mb-2">Kişiselleştirme Motoru Aktif</h3>
        <p className="text-gray-300 text-center mb-4">
          Öğrenme stilin analiz ediliyor ve kişiselleştirilmiş öğrenim yolun hazırlanıyor...
        </p>
        <div className="w-64 bg-gray-700 rounded-full h-2">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full animate-pulse" style={{ width: '75%' }}></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Hiper-Kişiselleştirme Analizi
            </h2>
            <p className="text-gray-200">
              AI Engine v{engineConfig.version} tarafından oluşturuldu
            </p>
          </div>
          <Brain className="w-12 h-12 text-white opacity-80" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Learning Style */}
        <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Brain className="w-6 h-6 text-purple-400" />
            <h3 className="text-lg font-bold text-white">Öğrenme Stili</h3>
          </div>
          <p className="text-2xl font-bold text-white mb-2">{analysis.learningStyle}</p>
          <p className="text-sm text-gray-300">
            Senin için en etkili öğrenme yöntemi görsel ve uygulamalı içeriklerdir.
          </p>
        </div>

        {/* Recommended Path */}
        <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Target className="w-6 h-6 text-blue-400" />
            <h3 className="text-lg font-bold text-white">Önerilen Yol</h3>
          </div>
          <p className="text-2xl font-bold text-white mb-2">{analysis.recommendedPath}</p>
          <p className="text-sm text-gray-300">
            Güçlü alanların ve ilgi alanların doğrultusunda önerilen program
          </p>
        </div>
      </div>

      {/* Strengths & Weaknesses */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Award className="w-6 h-6 text-green-400" />
            <h3 className="text-lg font-bold text-white">Güçlü Alanlar</h3>
          </div>
          <div className="space-y-2">
            {analysis.strengths.map((strength, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-gray-200">{strength}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="w-6 h-6 text-orange-400" />
            <h3 className="text-lg font-bold text-white">Gelişim Alanları</h3>
          </div>
          <div className="space-y-2">
            {analysis.weaknesses.map((weakness, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                <span className="text-gray-200">{weakness}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Prediction */}
      <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <BarChart3 className="w-6 h-6 text-yellow-400" />
          <h3 className="text-lg font-bold text-white">Performans Tahmini</h3>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {Object.entries(analysis.performancePrediction).map(([exam, score]) => (
            <div key={exam} className="text-center">
              <p className="text-3xl font-bold text-white">{score}</p>
              <p className="text-sm text-gray-300">{exam} Tahmini</p>
            </div>
          ))}
        </div>
      </div>

      {/* Study Plan */}
      <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Zap className="w-6 h-6 text-purple-400" />
          <h3 className="text-lg font-bold text-white">Kişiselleştirilmiş Çalışma Planı</h3>
        </div>
        <div className="space-y-3">
          {analysis.studyPlan.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 bg-white bg-opacity-5 rounded-lg">
              <div className="flex-1">
                <h4 className="font-semibold text-white">{item.subject}</h4>
                <p className="text-sm text-gray-300">Haftalık {item.weeklyHours} saat</p>
              </div>
              <span
                className={`px-3 py-1 text-xs font-semibold rounded ${
                  item.priority.includes('Yüksek')
                    ? 'bg-red-500 bg-opacity-20 text-red-400'
                    : item.priority.includes('Orta')
                    ? 'bg-yellow-500 bg-opacity-20 text-yellow-400'
                    : 'bg-blue-500 bg-opacity-20 text-blue-400'
                }`}
              >
                {item.priority}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Adaptive Settings */}
      <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
        <h3 className="text-lg font-bold text-white mb-4">Adaptif Ayarlar</h3>
        <div className="grid grid-cols-2 gap-4">
          {Object.entries(analysis.adaptiveSettings).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between">
              <span className="text-sm text-gray-300">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
              <span className="text-sm font-semibold text-white">{value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
