import React, { useState, useEffect } from 'react';
import { AI_MODULES } from '../../config/constants';
import { Smile, Heart, Lightbulb, Sparkles, MessageCircle, Star } from 'lucide-react';

const emotionIcons = {
  'Mutlu': Smile,
  'Düşünceli': Lightbulb,
  'Destekleyici': Heart,
  'Heyecanlı': Sparkles,
  'Empatik': Heart,
  'Cesaretlendirici': Star,
};

export default function AvatarModule({ personality = 'ayse', onMessage }) {
  const [currentEmotion, setCurrentEmotion] = useState('Mutlu');
  const [isThinking, setIsThinking] = useState(false);
  const [messages, setMessages] = useState([]);

  const avatarConfig = AI_MODULES.AVATAR;
  const selectedPersonality = avatarConfig.personalities.find(p => p.id === personality) || avatarConfig.personalities[0];

  useEffect(() => {
    // Duygu durumunu dinamik olarak değiştir
    const emotionInterval = setInterval(() => {
      const emotions = avatarConfig.emotions;
      const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
      setCurrentEmotion(randomEmotion);
    }, 8000);

    return () => clearInterval(emotionInterval);
  }, []);

  const handleUserInteraction = (userMessage) => {
    setIsThinking(true);

    // Duygu analizi simülasyonu
    const emotionMap = {
      'yardım': 'Destekleyici',
      'zorlanıyorum': 'Empatik',
      'başardım': 'Heyecanlı',
      'anlamadım': 'Sabırlı',
      'teşekkür': 'Mutlu',
    };

    let detectedEmotion = 'Düşünceli';
    for (const [keyword, emotion] of Object.entries(emotionMap)) {
      if (userMessage.toLowerCase().includes(keyword)) {
        detectedEmotion = emotion;
        break;
      }
    }

    setTimeout(() => {
      setCurrentEmotion(detectedEmotion);
      setIsThinking(false);

      const responses = {
        'Destekleyici': `Elbette yardımcı olacağım! ${selectedPersonality.name} olarak sana rehberlik etmek için buradayım.`,
        'Empatik': 'Anlıyorum, bazen zorluklar yaşayabiliriz. Birlikte adım adım ilerleyelim, her şeyi çözebiliriz.',
        'Heyecanlı': 'Harika! Başarılarını görmek beni çok mutlu ediyor! Böyle devam et!',
        'Düşünceli': 'Hmm, bu konuyu birlikte inceleyelim. Sana en iyi şekilde nasıl açıklayabilirim?',
        'Mutlu': 'Rica ederim! Seninle çalışmak benim için bir zevk!',
      };

      const response = responses[detectedEmotion] || 'Anlıyorum. Devam et, seni dinliyorum.';
      setMessages(prev => [...prev, { sender: 'avatar', text: response, emotion: detectedEmotion }]);

      onMessage && onMessage({ text: response, emotion: detectedEmotion });
    }, 1500);
  };

  const EmotionIcon = emotionIcons[currentEmotion] || Smile;

  return (
    <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
      <div className="flex items-center gap-4 mb-6">
        <div className="relative">
          {/* Avatar Display */}
          <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-400 animate-pulse"></div>
            <EmotionIcon className="w-12 h-12 text-white z-10" />
          </div>

          {/* Emotion Indicator */}
          <div className="absolute -bottom-2 -right-2 px-3 py-1 bg-purple-600 rounded-full text-xs font-semibold text-white shadow-lg">
            {currentEmotion}
          </div>

          {isThinking && (
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center animate-bounce">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
          )}
        </div>

        <div className="flex-1">
          <h3 className="text-2xl font-bold text-white">{selectedPersonality.name}</h3>
          <p className="text-gray-300 text-sm">{selectedPersonality.type}</p>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-xs px-2 py-1 bg-green-500 bg-opacity-20 text-green-400 rounded">
              AI v{avatarConfig.version}
            </span>
            <span className="text-xs px-2 py-1 bg-blue-500 bg-opacity-20 text-blue-400 rounded">
              Aktif
            </span>
          </div>
        </div>
      </div>

      {/* Avatar Capabilities */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-gray-300">Yetenekler:</h4>
        <div className="grid grid-cols-2 gap-2">
          {[
            'Empatik İletişim',
            'Motivasyon Desteği',
            'Sokratik Sorgulama',
            'Kişiselleştirilmiş Rehberlik',
            'Duygu Analizi',
            'Adaptif Öğretim',
          ].map((capability, idx) => (
            <div key={idx} className="flex items-center gap-2 text-sm text-gray-300">
              <Star className="w-4 h-4 text-yellow-400" />
              <span>{capability}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 space-y-2">
        <h4 className="text-sm font-semibold text-gray-300">Hızlı Eylemler:</h4>
        <div className="flex flex-wrap gap-2">
          {[
            'Yardım Et',
            'Soru Sor',
            'Açıkla',
            'Örnekle',
            'Test Et',
          ].map((action, idx) => (
            <button
              key={idx}
              onClick={() => handleUserInteraction(action)}
              className="px-3 py-1 text-sm bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
            >
              {action}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
