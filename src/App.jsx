import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Menu, X, Home as HomeIcon, BookOpen, Brain, Trophy, Calendar, Settings, BarChart3 } from 'lucide-react';

// Components
import LiveSystemDashboard from './components/dashboard/LiveSystemDashboard';
import ExamSelector from './modules/exams/ExamSelector';
import AvatarModule from './modules/ai/AvatarModule';
import PersonalizationEngine from './modules/ai/PersonalizationEngine';
import SocraticGuidance from './modules/ai/SocraticGuidance';
import PhotoSolver from './modules/ai/PhotoSolver';
import QuestionBankSystem from './modules/questionBank/QuestionBankSystem';
import ReflexMath from './modules/gamification/ReflexMath';
import ProblemRPG from './modules/gamification/ProblemRPG';
import MemoryPalace from './modules/memory/MemoryPalace';
import SpacedRepetition from './modules/memory/SpacedRepetition';

import { PLATFORM_CONFIG } from './config/constants';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedExam, setSelectedExam] = useState(null);

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 text-white">
        {/* Header */}
        <header className="bg-black bg-opacity-30 backdrop-blur-md border-b border-white border-opacity-10 sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                  className="lg:hidden p-2 hover:bg-white hover:bg-opacity-10 rounded-lg transition-all"
                >
                  {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>

                <Link to="/" className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                    <Brain className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold">{PLATFORM_CONFIG.NAME}</h1>
                    <p className="text-xs text-gray-300">v{PLATFORM_CONFIG.VERSION}</p>
                  </div>
                </Link>
              </div>

              <nav className="hidden lg:flex items-center gap-6">
                <Link to="/" className="hover:text-purple-300 transition-colors">Ana Sayfa</Link>
                <Link to="/exams" className="hover:text-purple-300 transition-colors">Sınavlar</Link>
                <Link to="/ai-tools" className="hover:text-purple-300 transition-colors">AI Araçlar</Link>
                <Link to="/games" className="hover:text-purple-300 transition-colors">Oyunlar</Link>
                <Link to="/memory" className="hover:text-purple-300 transition-colors">Hafıza</Link>
              </nav>

              <div className="flex items-center gap-3">
                <div className="hidden md:block text-right">
                  <p className="font-semibold">Hoş Geldin, Efe 👋</p>
                  <p className="text-xs text-gray-300">Hedef: YKS 2024</p>
                </div>
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full"></div>
              </div>
            </div>
          </div>
        </header>

        {/* Sidebar (Mobile) */}
        {isSidebarOpen && (
          <div className="lg:hidden fixed inset-0 z-40 bg-black bg-opacity-50" onClick={() => setIsSidebarOpen(false)}>
            <div className="absolute left-0 top-0 bottom-0 w-64 bg-gray-900 p-6" onClick={(e) => e.stopPropagation()}>
              <nav className="space-y-4">
                <Link to="/" className="flex items-center gap-3 p-3 hover:bg-white hover:bg-opacity-10 rounded-lg">
                  <HomeIcon className="w-5 h-5" />
                  <span>Ana Sayfa</span>
                </Link>
                <Link to="/exams" className="flex items-center gap-3 p-3 hover:bg-white hover:bg-opacity-10 rounded-lg">
                  <BookOpen className="w-5 h-5" />
                  <span>Sınavlar</span>
                </Link>
                <Link to="/ai-tools" className="flex items-center gap-3 p-3 hover:bg-white hover:bg-opacity-10 rounded-lg">
                  <Brain className="w-5 h-5" />
                  <span>AI Araçlar</span>
                </Link>
                <Link to="/games" className="flex items-center gap-3 p-3 hover:bg-white hover:bg-opacity-10 rounded-lg">
                  <Trophy className="w-5 h-5" />
                  <span>Oyunlar</span>
                </Link>
                <Link to="/memory" className="flex items-center gap-3 p-3 hover:bg-white hover:bg-opacity-10 rounded-lg">
                  <Calendar className="w-5 h-5" />
                  <span>Hafıza</span>
                </Link>
              </nav>
            </div>
          </div>
        )}

        {/* Main Content */}
        <main className="container mx-auto px-4 py-6">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/exams" element={<ExamSelector onSelectExam={setSelectedExam} />} />
            <Route path="/ai-tools" element={<AIToolsPage />} />
            <Route path="/games" element={<GamesPage />} />
            <Route path="/memory" element={<MemoryPage />} />
            <Route path="/questions" element={<QuestionBankSystem />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-black bg-opacity-30 backdrop-blur-md border-t border-white border-opacity-10 mt-12">
          <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <h3 className="font-bold mb-3">Magicsool</h3>
                <p className="text-sm text-gray-300">{PLATFORM_CONFIG.DESCRIPTION}</p>
              </div>
              <div>
                <h3 className="font-bold mb-3">Sınavlar</h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>YKS (TYT/AYT)</li>
                  <li>LGS</li>
                  <li>KPSS</li>
                  <li>DGS</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold mb-3">AI Özellikler</h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>Ayşe Öğretmen</li>
                  <li>Foto Çözücü</li>
                  <li>Sokratik Rehberlik</li>
                  <li>Kişiselleştirme</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold mb-3">İletişim</h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>info@magicsool.com</li>
                  <li>Destek Merkezi</li>
                  <li>SSS</li>
                </ul>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-white border-opacity-10 text-center text-sm text-gray-300">
              <p>© 2024 Magicsool. Tüm hakları saklıdır. • v{PLATFORM_CONFIG.VERSION}</p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

// Home Page Component
function HomePage() {
  return (
    <div className="space-y-6">
      <LiveSystemDashboard />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AvatarModule personality="ayse" />
        <QuickAccessCard />
      </div>

      <FeaturesShowcase />
    </div>
  );
}

// AI Tools Page
function AIToolsPage() {
  const [selectedTool, setSelectedTool] = useState('personalization');

  return (
    <div className="space-y-6">
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setSelectedTool('personalization')}
          className={`px-4 py-2 rounded-lg transition-all ${selectedTool === 'personalization' ? 'bg-purple-600' : 'bg-white bg-opacity-10'}`}
        >
          Kişiselleştirme
        </button>
        <button
          onClick={() => setSelectedTool('socratic')}
          className={`px-4 py-2 rounded-lg transition-all ${selectedTool === 'socratic' ? 'bg-purple-600' : 'bg-white bg-opacity-10'}`}
        >
          Sokratik Rehberlik
        </button>
        <button
          onClick={() => setSelectedTool('photo')}
          className={`px-4 py-2 rounded-lg transition-all ${selectedTool === 'photo' ? 'bg-purple-600' : 'bg-white bg-opacity-10'}`}
        >
          Foto Çözücü
        </button>
      </div>

      {selectedTool === 'personalization' && <PersonalizationEngine studentId="12345" />}
      {selectedTool === 'socratic' && <SocraticGuidance problem="f(x) = x² + 2x + 1 fonksiyonunun türevi nedir?" />}
      {selectedTool === 'photo' && <PhotoSolver />}
    </div>
  );
}

// Games Page
function GamesPage() {
  const [selectedGame, setSelectedGame] = useState('reflex');

  return (
    <div className="space-y-6">
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setSelectedGame('reflex')}
          className={`px-4 py-2 rounded-lg transition-all ${selectedGame === 'reflex' ? 'bg-yellow-600' : 'bg-white bg-opacity-10'}`}
        >
          Refleks Matematik
        </button>
        <button
          onClick={() => setSelectedGame('rpg')}
          className={`px-4 py-2 rounded-lg transition-all ${selectedGame === 'rpg' ? 'bg-yellow-600' : 'bg-white bg-opacity-10'}`}
        >
          Problem RPG
        </button>
      </div>

      {selectedGame === 'reflex' && <ReflexMath />}
      {selectedGame === 'rpg' && <ProblemRPG />}
    </div>
  );
}

// Memory Page
function MemoryPage() {
  const [selectedMethod, setSelectedMethod] = useState('palace');

  return (
    <div className="space-y-6">
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setSelectedMethod('palace')}
          className={`px-4 py-2 rounded-lg transition-all ${selectedMethod === 'palace' ? 'bg-green-600' : 'bg-white bg-opacity-10'}`}
        >
          Hafıza Sarayı
        </button>
        <button
          onClick={() => setSelectedMethod('spaced')}
          className={`px-4 py-2 rounded-lg transition-all ${selectedMethod === 'spaced' ? 'bg-green-600' : 'bg-white bg-opacity-10'}`}
        >
          Aralıklı Tekrar
        </button>
      </div>

      {selectedMethod === 'palace' && <MemoryPalace />}
      {selectedMethod === 'spaced' && <SpacedRepetition />}
    </div>
  );
}

// Quick Access Card
function QuickAccessCard() {
  return (
    <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
      <h3 className="text-xl font-bold mb-4">Hızlı Erişim</h3>
      <div className="grid grid-cols-2 gap-3">
        {[
          { icon: BookOpen, label: 'Soru Bankası', path: '/questions' },
          { icon: Brain, label: 'AI Asistan', path: '/ai-tools' },
          { icon: Trophy, label: 'Oyunlar', path: '/games' },
          { icon: BarChart3, label: 'İstatistikler', path: '/' },
        ].map((item, idx) => (
          <Link
            key={idx}
            to={item.path}
            className="flex flex-col items-center gap-2 p-4 bg-white bg-opacity-5 hover:bg-opacity-10 rounded-lg transition-all"
          >
            <item.icon className="w-8 h-8 text-purple-400" />
            <span className="text-sm">{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

// Features Showcase
function FeaturesShowcase() {
  return (
    <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
      <h3 className="text-2xl font-bold mb-6">Platform Özellikleri</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: '7 Sınav Türü', desc: 'YKS, LGS, KPSS, DGS, ALES, YDT, MSÜ', color: 'from-blue-500 to-cyan-500' },
          { title: '2.1M Soru', desc: 'Kapsamlı soru bankası ve video çözümleri', color: 'from-purple-500 to-pink-500' },
          { title: 'AI Avatarı', desc: 'Ayşe Öğretmen ile kişisel rehberlik', color: 'from-green-500 to-emerald-500' },
          { title: '%97 Kalıcılık', desc: 'Gelişmiş hafıza teknikleri', color: 'from-orange-500 to-red-500' },
        ].map((feature, idx) => (
          <div key={idx} className={`bg-gradient-to-br ${feature.color} rounded-lg p-6 text-center`}>
            <h4 className="text-2xl font-bold mb-2">{feature.title}</h4>
            <p className="text-sm text-gray-100">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
