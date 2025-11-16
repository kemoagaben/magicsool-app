import React, { useState } from 'react';
import { GAMIFICATION } from '../../config/constants';
import { Sword, Heart, Star, Award, Map, BookOpen } from 'lucide-react';

export default function ProblemRPG({ onChapterComplete }) {
  const [character, setCharacter] = useState({
    name: 'Matematik Kahramanı',
    level: 5,
    hp: 80,
    maxHp: 100,
    xp: 350,
    xpToNextLevel: 500,
    skills: ['Hızlı Hesaplama', 'Denklem Çözme', 'Geometri Ustası'],
  });

  const [currentChapter, setCurrentChapter] = useState(1);
  const [currentQuest, setCurrentQuest] = useState({
    title: 'Kayıp Formülü Bul',
    description: 'Antik tapınakta kayıp olan türev formülünü bulmalısın!',
    difficulty: 'Orta',
    xpReward: 150,
    goldReward: 50,
    problem: 'f(x) = x³ + 2x² - 5x + 1 fonksiyonunun türevi nedir?',
    options: [
      { text: '3x² + 4x - 5', correct: true },
      { text: '3x² + 2x - 5', correct: false },
      { text: 'x² + 4x - 5', correct: false },
      { text: '3x³ + 4x - 5', correct: false },
    ],
  });

  const problemRPGConfig = GAMIFICATION.PROBLEM_RPG;

  const handleAnswer = (option) => {
    if (option.correct) {
      // Correct answer - gain XP and gold
      setCharacter(prev => ({
        ...prev,
        xp: prev.xp + currentQuest.xpReward,
        hp: Math.min(prev.hp + 10, prev.maxHp),
      }));

      // Level up check
      if (character.xp + currentQuest.xpReward >= character.xpToNextLevel) {
        setCharacter(prev => ({
          ...prev,
          level: prev.level + 1,
          maxHp: prev.maxHp + 20,
          hp: prev.maxHp + 20,
          xp: 0,
          xpToNextLevel: prev.xpToNextLevel + 200,
        }));
      }
    } else {
      // Wrong answer - lose HP
      setCharacter(prev => ({
        ...prev,
        hp: Math.max(prev.hp - 15, 0),
      }));
    }
  };

  return (
    <div className="space-y-6">
      {/* Game Header */}
      <div className="bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">{problemRPGConfig.name}</h2>
            <p className="text-gray-200">{problemRPGConfig.description}</p>
          </div>
          <Sword className="w-12 h-12 text-white opacity-80" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
          <div className="bg-white bg-opacity-20 rounded-lg p-3">
            <p className="text-2xl font-bold text-white">{problemRPGConfig.chapters}</p>
            <p className="text-xs text-gray-200">Bölüm</p>
          </div>
          <div className="bg-white bg-opacity-20 rounded-lg p-3">
            <p className="text-2xl font-bold text-white">{problemRPGConfig.improvement}</p>
            <p className="text-xs text-gray-200">Doğruluk Artışı</p>
          </div>
          <div className="bg-white bg-opacity-20 rounded-lg p-3">
            <p className="text-2xl font-bold text-white">{currentChapter}/{problemRPGConfig.chapters}</p>
            <p className="text-xs text-gray-200">İlerleme</p>
          </div>
          <div className="bg-white bg-opacity-20 rounded-lg p-3">
            <p className="text-2xl font-bold text-white">{character.level}</p>
            <p className="text-xs text-gray-200">Seviye</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Character Panel */}
        <div className="lg:col-span-1 bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-400" />
            Karakter
          </h3>

          <div className="text-center mb-4">
            <div className="w-24 h-24 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full mx-auto mb-3 flex items-center justify-center">
              <Sword className="w-12 h-12 text-white" />
            </div>
            <h4 className="text-xl font-bold text-white">{character.name}</h4>
            <p className="text-sm text-gray-300">Seviye {character.level}</p>
          </div>

          {/* HP Bar */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-gray-300 flex items-center gap-1">
                <Heart className="w-4 h-4 text-red-400" />
                Sağlık
              </span>
              <span className="text-sm text-white">{character.hp}/{character.maxHp}</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-red-500 to-pink-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${(character.hp / character.maxHp) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* XP Bar */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-gray-300 flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-400" />
                Deneyim
              </span>
              <span className="text-sm text-white">{character.xp}/{character.xpToNextLevel}</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-yellow-500 to-orange-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${(character.xp / character.xpToNextLevel) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Skills */}
          <div>
            <h4 className="text-sm font-semibold text-gray-300 mb-2">Yetenekler:</h4>
            <div className="space-y-2">
              {character.skills.map((skill, idx) => (
                <div key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                  <Award className="w-4 h-4 text-purple-400" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quest Panel */}
        <div className="lg:col-span-2 bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Map className="w-5 h-5 text-blue-400" />
            <h3 className="text-lg font-bold text-white">Görev: {currentQuest.title}</h3>
          </div>

          <div className="bg-white bg-opacity-5 rounded-lg p-4 mb-6">
            <p className="text-gray-300 mb-2">{currentQuest.description}</p>
            <div className="flex items-center gap-2 text-sm">
              <span className="px-2 py-1 bg-purple-500 bg-opacity-20 text-purple-400 rounded">
                {currentQuest.difficulty}
              </span>
              <span className="text-gray-300">
                +{currentQuest.xpReward} XP • +{currentQuest.goldReward} Altın
              </span>
            </div>
          </div>

          {/* Problem */}
          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl p-6 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="w-5 h-5 text-white" />
              <h4 className="text-lg font-bold text-white">Problem</h4>
            </div>
            <p className="text-white text-lg">{currentQuest.problem}</p>
          </div>

          {/* Options */}
          <div className="space-y-3">
            {currentQuest.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(option)}
                className="w-full text-left px-6 py-4 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-xl text-white transition-all border-2 border-transparent hover:border-purple-400"
              >
                <span className="font-semibold">{String.fromCharCode(65 + idx)})</span> {option.text}
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex gap-3 mt-6">
            <button className="flex-1 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all">
              İpucu Kullan
            </button>
            <button className="flex-1 px-4 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-all">
              Görevi Atla
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
