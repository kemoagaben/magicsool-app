import React, { useState } from 'react';
import { AI_MODULES } from '../../config/constants';
import { MessageCircle, HelpCircle, Lightbulb, CheckCircle } from 'lucide-react';

export default function SocraticGuidance({ problem, onSolutionComplete }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [userResponses, setUserResponses] = useState([]);
  const [isThinking, setIsThinking] = useState(false);

  const socraticConfig = AI_MODULES.SOCRATIC;

  // Örnek Sokratik sorgulama dizisi
  const guidanceSteps = [
    {
      question: 'Bu problemde bize ne veriliyor? Hangi bilgilere sahibiz?',
      hints: ['Problemdeki sayıları belirle', 'Hangi değişkenler var?', 'Birim nedir?'],
      expectedConcepts: ['veriler', 'değişkenler', 'bilinenleri belirleme'],
    },
    {
      question: 'Problemde bizden ne isteniyor? Neyi bulmamız gerekiyor?',
      hints: ['Sorunun son cümlesine bak', 'Hangi değeri arıyoruz?', 'Sonuç ne olmalı?'],
      expectedConcepts: ['hedef', 'istenen', 'bulunacak'],
    },
    {
      question: 'Bu tür problemleri çözmek için hangi formül veya yöntemi kullanabiliriz?',
      hints: ['Hangi konu ile ilgili?', 'Benzer problemler gördün mü?', 'Hangi formüller uygulanabilir?'],
      expectedConcepts: ['formül', 'yöntem', 'strateji'],
    },
    {
      question: 'İlk adım ne olmalı? Nasıl başlamalıyız?',
      hints: ['Formülü yazalım', 'Değerleri yerine koyalım', 'Denklem kuralım'],
      expectedConcepts: ['başlangıç', 'ilk adım', 'yaklaşım'],
    },
    {
      question: 'Şimdi çözümü tamamlayabilir misin? Sonuç ne olacak?',
      hints: ['İşlemleri yap', 'Sonucu kontrol et', 'Birimini unutma'],
      expectedConcepts: ['sonuç', 'cevap', 'doğrulama'],
    },
  ];

  const handleUserResponse = (response) => {
    setIsThinking(true);
    setUserResponses([...userResponses, response]);

    setTimeout(() => {
      setIsThinking(false);
      if (currentStep < guidanceSteps.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        onSolutionComplete && onSolutionComplete(userResponses);
      }
    }, 800);
  };

  const currentGuidance = guidanceSteps[currentStep];
  const progress = ((currentStep + 1) / guidanceSteps.length) * 100;

  return (
    <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold text-white mb-1">Sokratik Rehberlik</h3>
          <p className="text-sm text-gray-300">AI v{socraticConfig.version}</p>
        </div>
        <Lightbulb className="w-10 h-10 text-yellow-400" />
      </div>

      {/* Progress */}
      <div>
        <div className="flex justify-between text-sm text-gray-300 mb-2">
          <span>Adım {currentStep + 1} / {guidanceSteps.length}</span>
          <span>{Math.round(progress)}% Tamamlandı</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Problem Display */}
      {problem && (
        <div className="bg-white bg-opacity-5 rounded-lg p-4">
          <h4 className="text-sm font-semibold text-gray-300 mb-2">Problem:</h4>
          <p className="text-white">{problem}</p>
        </div>
      )}

      {/* Current Question */}
      <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl p-6">
        <div className="flex items-start gap-3">
          <HelpCircle className="w-6 h-6 text-white flex-shrink-0 mt-1" />
          <div className="flex-1">
            <h4 className="text-lg font-semibold text-white mb-2">Ayşe Öğretmen soruyor:</h4>
            <p className="text-white text-lg">{currentGuidance.question}</p>
          </div>
        </div>
      </div>

      {/* Hints */}
      <div>
        <h4 className="text-sm font-semibold text-gray-300 mb-3">İpuçları:</h4>
        <div className="space-y-2">
          {currentGuidance.hints.map((hint, idx) => (
            <div key={idx} className="flex items-center gap-2 text-sm text-gray-300">
              <div className="w-6 h-6 bg-blue-500 bg-opacity-20 rounded-full flex items-center justify-center text-blue-400 flex-shrink-0">
                {idx + 1}
              </div>
              <span>{hint}</span>
            </div>
          ))}
        </div>
      </div>

      {/* User Input */}
      <div>
        <textarea
          className="w-full px-4 py-3 bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg text-white placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-purple-500"
          rows="4"
          placeholder="Cevabını buraya yaz... Düşüncelerini paylaş!"
          onKeyDown={(e) => {
            if (e.key === 'Enter' && e.ctrlKey && e.target.value.trim()) {
              handleUserResponse(e.target.value);
              e.target.value = '';
            }
          }}
        ></textarea>
        <p className="text-xs text-gray-400 mt-2">Ctrl + Enter ile gönder</p>
      </div>

      {/* Previous Responses */}
      {userResponses.length > 0 && (
        <div>
          <h4 className="text-sm font-semibold text-gray-300 mb-3">Önceki Cevapların:</h4>
          <div className="space-y-2">
            {userResponses.map((response, idx) => (
              <div key={idx} className="flex items-start gap-2 bg-white bg-opacity-5 rounded-lg p-3">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-xs text-gray-400 mb-1">Adım {idx + 1}</p>
                  <p className="text-white text-sm">{response}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {isThinking && (
        <div className="flex items-center justify-center gap-2 text-purple-400">
          <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
          <span className="ml-2">Ayşe Öğretmen düşünüyor...</span>
        </div>
      )}

      {/* Methods Info */}
      <div className="bg-white bg-opacity-5 rounded-lg p-4">
        <h4 className="text-sm font-semibold text-gray-300 mb-2">Sokratik Yöntemler:</h4>
        <div className="grid grid-cols-2 gap-2">
          {socraticConfig.methods.map((method, idx) => (
            <div key={idx} className="flex items-center gap-2 text-xs text-gray-300">
              <MessageCircle className="w-3 h-3 text-purple-400" />
              <span>{method}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
