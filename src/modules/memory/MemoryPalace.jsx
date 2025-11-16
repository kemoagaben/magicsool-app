import React, { useState } from 'react';
import { PERFORMANCE_METRICS } from '../../config/constants';
import { Home, MapPin, Image, Brain, Plus, Check } from 'lucide-react';

export default function MemoryPalace({ topic = 'Matematik Formülleri' }) {
  const [palaceRooms, setPalaceRooms] = useState([
    {
      id: 1,
      name: 'Giriş Holü',
      description: 'Temel formüller buraya yerleştirildi',
      items: [
        { id: 1, concept: 'Pisagor Teoremi', visualization: '🔺 a² + b² = c²', position: 'Kapının yanında' },
        { id: 2, concept: 'Alan Formülü', visualization: '📐 A = ½ × taban × yükseklik', position: 'Duvarda tablo' },
      ],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      id: 2,
      name: 'Oturma Odası',
      description: 'Türev formülleri',
      items: [
        { id: 3, concept: 'Üslü Türev', visualization: '📈 (xⁿ)′ = n·xⁿ⁻¹', position: 'Kanepenin üstünde' },
        { id: 4, concept: 'Çarpım Türevi', visualization: '✖️ (u·v)′ = u′v + uv′', position: 'Sehpada' },
      ],
      color: 'from-purple-500 to-pink-500',
    },
    {
      id: 3,
      name: 'Çalışma Odası',
      description: 'İntegral formülleri',
      items: [
        { id: 5, concept: 'Temel İntegral', visualization: '∫ xⁿ dx = xⁿ⁺¹/(n+1) + C', position: 'Masanın üstünde' },
      ],
      color: 'from-green-500 to-emerald-500',
    },
  ]);

  const [selectedRoom, setSelectedRoom] = useState(null);
  const [isAddingItem, setIsAddingItem] = useState(false);

  const retentionRate = PERFORMANCE_METRICS.MEMORY_RETENTION.MEMORY_PALACE;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Hafıza Sarayı</h2>
            <p className="text-gray-200">{topic}</p>
          </div>
          <Home className="w-12 h-12 text-white opacity-80" />
        </div>

        <div className="mt-4 grid grid-cols-3 gap-4">
          <div className="bg-white bg-opacity-20 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-white">{retentionRate}%</p>
            <p className="text-xs text-gray-200">Kalıcılık Oranı</p>
          </div>
          <div className="bg-white bg-opacity-20 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-white">{palaceRooms.length}</p>
            <p className="text-xs text-gray-200">Oda Sayısı</p>
          </div>
          <div className="bg-white bg-opacity-20 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-white">
              {palaceRooms.reduce((sum, room) => sum + room.items.length, 0)}
            </p>
            <p className="text-xs text-gray-200">Kavram Sayısı</p>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
        <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
          <Brain className="w-5 h-5 text-purple-400" />
          Hafıza Sarayı Nasıl Çalışır?
        </h3>
        <div className="space-y-2 text-gray-300 text-sm">
          <p>1. Bildiğin bir mekan (ev, okul) hayal et</p>
          <p>2. Öğrenmek istediğin kavramları bu mekandaki nesnelerle ilişkilendir</p>
          <p>3. Her kavram için güçlü, abartılı görsel imgeler oluştur</p>
          <p>4. Mekanda zihinsel bir tur at ve kavramları gözden geçir</p>
          <p>5. Düzenli olarak tekrar et - {retentionRate}% kalıcılık garantisi!</p>
        </div>
      </div>

      {/* Palace Rooms */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {palaceRooms.map((room) => (
          <div
            key={room.id}
            onClick={() => setSelectedRoom(room.id === selectedRoom ? null : room.id)}
            className={`
              bg-gradient-to-br ${room.color} rounded-xl p-6 cursor-pointer
              transition-all duration-300 transform hover:scale-105
              ${selectedRoom === room.id ? 'ring-4 ring-white' : ''}
            `}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-xl font-bold text-white mb-1">{room.name}</h3>
                <p className="text-sm text-gray-100">{room.description}</p>
              </div>
              <MapPin className="w-6 h-6 text-white opacity-80" />
            </div>

            <div className="bg-white bg-opacity-20 rounded-lg p-3 mb-3">
              <p className="text-white font-semibold text-sm mb-2">
                {room.items.length} Kavram Yerleştirildi
              </p>
              {selectedRoom === room.id && (
                <div className="space-y-2 mt-3">
                  {room.items.map((item) => (
                    <div key={item.id} className="bg-white bg-opacity-20 rounded p-2">
                      <div className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-green-300 flex-shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <p className="text-white font-semibold text-sm">{item.concept}</p>
                          <p className="text-gray-100 text-xs">{item.visualization}</p>
                          <p className="text-gray-200 text-xs italic mt-1">📍 {item.position}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {selectedRoom === room.id && (
              <button className="w-full px-3 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white rounded-lg text-sm transition-all flex items-center justify-center gap-2">
                <Plus className="w-4 h-4" />
                Kavram Ekle
              </button>
            )}
          </div>
        ))}

        {/* Add New Room */}
        <div className="border-2 border-dashed border-white border-opacity-30 rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer hover:border-opacity-50 hover:bg-white hover:bg-opacity-5 transition-all">
          <Plus className="w-12 h-12 text-white opacity-50 mb-3" />
          <p className="text-white font-semibold">Yeni Oda Ekle</p>
          <p className="text-gray-300 text-sm text-center mt-2">
            Daha fazla kavram için yeni odalar oluştur
          </p>
        </div>
      </div>

      {/* Visualization Tips */}
      <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <Image className="w-5 h-5 text-yellow-400" />
          Görselleştirme İpuçları
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            '🎨 Renkli ve canlı imgeler kullan',
            '📏 Abartılı boyutlar hayal et',
            '🎭 Duygusal bağlantılar kur',
            '🎪 Komik veya absürt durumlar oluştur',
            '🎬 Hareketli sahneler canlandır',
            '🎵 Sesler ve müzik ekle',
          ].map((tip, idx) => (
            <div key={idx} className="flex items-center gap-2 text-gray-300 text-sm">
              <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
              <span>{tip}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
