import React, { useState, useEffect } from 'react';
import { LIVE_STATS, PERFORMANCE_METRICS } from '../../config/constants';
import { Activity, Users, BookOpen, MessageSquare, Camera, Heart, TrendingUp } from 'lucide-react';

export default function LiveSystemDashboard() {
  const [stats, setStats] = useState(LIVE_STATS);
  const [uptime, setUptime] = useState(LIVE_STATS.TARGET_UPTIME);

  useEffect(() => {
    // Gerçek zamanlı istatistik güncelleme simülasyonu
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        ACTIVE_STUDENTS: prev.ACTIVE_STUDENTS + Math.floor(Math.random() * 10) - 5,
        ANSWERED_QUESTIONS: prev.ANSWERED_QUESTIONS + Math.floor(Math.random() * 50),
        AI_INTERACTIONS: prev.AI_INTERACTIONS + Math.floor(Math.random() * 30),
        SOLVED_PHOTOS: prev.SOLVED_PHOTOS + Math.floor(Math.random() * 5),
        AVATAR_SESSIONS: prev.AVATAR_SESSIONS + Math.floor(Math.random() * 8),
      }));

      // Uptime güncelleme (99.98% civarında)
      setUptime(99.98 + (Math.random() * 0.02 - 0.01));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const statCards = [
    {
      icon: Activity,
      label: 'Sistem Uptime',
      value: `${uptime.toFixed(2)}%`,
      color: 'from-green-500 to-emerald-600',
      trend: '+0.02%',
    },
    {
      icon: Users,
      label: 'Aktif Öğrenciler',
      value: stats.ACTIVE_STUDENTS.toLocaleString('tr-TR'),
      color: 'from-blue-500 to-cyan-600',
      trend: '+2.4K',
    },
    {
      icon: Users,
      label: 'Aktif Öğretmenler',
      value: stats.ACTIVE_TEACHERS.toLocaleString('tr-TR'),
      color: 'from-purple-500 to-pink-600',
      trend: '+180',
    },
    {
      icon: BookOpen,
      label: 'Tamamlanan Dersler',
      value: (stats.COMPLETED_LESSONS / 1000000).toFixed(1) + 'M',
      color: 'from-orange-500 to-red-600',
      trend: '+15K',
    },
    {
      icon: MessageSquare,
      label: 'Yanıtlanan Sorular',
      value: (stats.ANSWERED_QUESTIONS / 1000000).toFixed(1) + 'M',
      color: 'from-indigo-500 to-blue-600',
      trend: '+42K',
    },
    {
      icon: Heart,
      label: 'AI Etkileşimleri',
      value: (stats.AI_INTERACTIONS / 1000000).toFixed(1) + 'M',
      color: 'from-pink-500 to-rose-600',
      trend: '+28K',
    },
    {
      icon: Camera,
      label: 'Çözülen Fotoğraflar',
      value: (stats.SOLVED_PHOTOS / 1000000).toFixed(1) + 'M',
      color: 'from-teal-500 to-cyan-600',
      trend: '+3.2K',
    },
    {
      icon: TrendingUp,
      label: 'Avatar Oturumları',
      value: (stats.AVATAR_SESSIONS / 1000000).toFixed(1) + 'M',
      color: 'from-yellow-500 to-orange-600',
      trend: '+1.8K',
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white flex items-center gap-3">
            <Activity className="w-8 h-8 text-green-400 animate-pulse" />
            Canlı Sistem Durumu
          </h2>
          <p className="text-gray-300 mt-1">Gerçek zamanlı platform metrikleri ve performans göstergeleri</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-green-500 bg-opacity-20 rounded-lg">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-green-400 font-semibold">Sistem Aktif</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              className="relative overflow-hidden rounded-xl p-6 bg-white bg-opacity-10 backdrop-blur-sm hover:bg-opacity-15 transition-all duration-300"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${card.color} opacity-10 rounded-full -mr-16 -mt-16`}></div>

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-3">
                  <Icon className="w-8 h-8 text-white opacity-80" />
                  <span className="text-xs px-2 py-1 bg-green-500 bg-opacity-20 text-green-400 rounded">
                    {card.trend}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-1">{card.value}</h3>
                <p className="text-sm text-gray-300">{card.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Performance Metrics */}
      <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
        <h3 className="text-xl font-bold text-white mb-4">Performans Göstergeleri</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <MetricBar
            label="Yanıt Süresi"
            value={PERFORMANCE_METRICS.RESPONSE_TIME}
            max={1}
            unit="s"
            color="blue"
          />
          <MetricBar
            label="Duygu Analizi Doğruluğu"
            value={PERFORMANCE_METRICS.EMOTION_ACCURACY}
            max={100}
            unit="%"
            color="purple"
          />
          <MetricBar
            label="Fotoğraf Tanıma"
            value={PERFORMANCE_METRICS.PHOTO_RECOGNITION}
            max={100}
            unit="%"
            color="green"
          />
        </div>
      </div>

      {/* Improvements */}
      <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
        <h3 className="text-xl font-bold text-white mb-4">İyileştirmeler ve Başarılar</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {Object.entries(PERFORMANCE_METRICS.IMPROVEMENTS).map(([key, value]) => (
            <div key={key} className="text-center">
              <div className="text-3xl font-bold text-white mb-1">+{value}%</div>
              <div className="text-sm text-gray-300">{key.replace(/_/g, ' ')}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MetricBar({ label, value, max, unit, color }) {
  const percentage = (value / max) * 100;

  const colorClasses = {
    blue: 'bg-blue-500',
    purple: 'bg-purple-500',
    green: 'bg-green-500',
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm text-gray-300">{label}</span>
        <span className="text-sm font-semibold text-white">{value}{unit}</span>
      </div>
      <div className="w-full bg-gray-700 rounded-full h-2">
        <div
          className={`h-2 rounded-full ${colorClasses[color]} transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}
