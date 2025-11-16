import React, { useState, useEffect, useRef } from 'react';
import { GAMIFICATION } from '../../config/constants';
import { Zap, Trophy, Timer, Target, Star } from 'lucide-react';

export default function ReflexMath({ onGameComplete }) {
  const [gameState, setGameState] = useState('ready'); // ready, playing, finished
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [streak, setStreak] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const inputRef = useRef(null);

  const reflexMathConfig = GAMIFICATION.REFLEX_MATH;

  useEffect(() => {
    if (gameState === 'playing' && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (gameState === 'playing' && timeLeft === 0) {
      endGame();
    }
  }, [gameState, timeLeft]);

  useEffect(() => {
    if (gameState === 'playing' && !currentQuestion) {
      generateQuestion();
    }
  }, [gameState, currentQuestion]);

  const generateQuestion = () => {
    const operations = ['+', '-', '×', '÷'];
    const maxNum = 10 + level * 5;

    const operation = operations[Math.floor(Math.random() * operations.length)];
    let num1 = Math.floor(Math.random() * maxNum) + 1;
    let num2 = Math.floor(Math.random() * maxNum) + 1;

    if (operation === '÷') {
      num1 = num2 * (Math.floor(Math.random() * 10) + 1);
    }

    let answer;
    switch (operation) {
      case '+': answer = num1 + num2; break;
      case '-': answer = num1 - num2; break;
      case '×': answer = num1 * num2; break;
      case '÷': answer = num1 / num2; break;
    }

    setCurrentQuestion({ num1, num2, operation, answer });
  };

  const startGame = () => {
    setGameState('playing');
    setScore(0);
    setLevel(1);
    setTimeLeft(60);
    setStreak(0);
    setCurrentQuestion(null);
  };

  const checkAnswer = (userAnswer) => {
    if (parseInt(userAnswer) === currentQuestion.answer) {
      const points = 10 + (streak * 2) + (level * 5);
      setScore(score + points);
      setStreak(streak + 1);

      // Level up every 10 correct answers
      if ((score + points) % 100 === 0) {
        setLevel(level + 1);
      }

      setCurrentQuestion(null);
      generateQuestion();
    } else {
      setStreak(0);
    }
  };

  const endGame = () => {
    setGameState('finished');
    if (score > highScore) {
      setHighScore(score);
    }
    onGameComplete && onGameComplete({ score, level, streak });
  };

  if (gameState === 'ready') {
    return (
      <div className="bg-gradient-to-br from-yellow-600 to-orange-600 rounded-xl p-8">
        <div className="text-center">
          <Zap className="w-20 h-20 text-white mx-auto mb-6 animate-bounce" />
          <h2 className="text-3xl font-bold text-white mb-4">{reflexMathConfig.name}</h2>
          <p className="text-white text-lg mb-6">{reflexMathConfig.description}</p>

          <div className="bg-white bg-opacity-20 rounded-lg p-6 mb-6">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-3xl font-bold text-white">{reflexMathConfig.levels}</p>
                <p className="text-white text-sm">Seviye</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">{reflexMathConfig.improvement}</p>
                <p className="text-white text-sm">Hız Artışı</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">{highScore}</p>
                <p className="text-white text-sm">En Yüksek Skor</p>
              </div>
            </div>
          </div>

          <button
            onClick={startGame}
            className="px-8 py-4 bg-white text-orange-600 font-bold text-lg rounded-xl hover:bg-opacity-90 transition-all transform hover:scale-105"
          >
            Oyunu Başlat
          </button>
        </div>
      </div>
    );
  }

  if (gameState === 'playing') {
    return (
      <div className="bg-gradient-to-br from-yellow-600 to-orange-600 rounded-xl p-8">
        {/* Game Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="bg-white bg-opacity-20 rounded-lg px-4 py-2">
              <p className="text-sm text-white">Seviye</p>
              <p className="text-2xl font-bold text-white">{level}</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg px-4 py-2">
              <p className="text-sm text-white">Skor</p>
              <p className="text-2xl font-bold text-white">{score}</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg px-4 py-2">
              <p className="text-sm text-white">Seri</p>
              <p className="text-2xl font-bold text-white">{streak}🔥</p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-white bg-opacity-20 rounded-lg px-4 py-2">
            <Timer className="w-6 h-6 text-white" />
            <p className="text-3xl font-bold text-white">{timeLeft}s</p>
          </div>
        </div>

        {/* Question */}
        {currentQuestion && (
          <div className="bg-white bg-opacity-20 rounded-xl p-12 text-center mb-6">
            <p className="text-6xl font-bold text-white mb-8">
              {currentQuestion.num1} {currentQuestion.operation} {currentQuestion.num2} = ?
            </p>

            <input
              ref={inputRef}
              type="number"
              autoFocus
              className="w-64 px-6 py-4 text-4xl font-bold text-center bg-white rounded-xl focus:outline-none focus:ring-4 focus:ring-yellow-300"
              onKeyPress={(e) => {
                if (e.key === 'Enter' && e.target.value) {
                  checkAnswer(e.target.value);
                  e.target.value = '';
                }
              }}
            />
          </div>
        )}

        {/* Streak Indicator */}
        {streak > 0 && (
          <div className="text-center">
            <p className="text-white text-lg animate-pulse">
              🔥 {streak} Seri! {streak >= 5 ? 'Harika gidiyorsun!' : 'Devam et!'}
            </p>
          </div>
        )}
      </div>
    );
  }

  if (gameState === 'finished') {
    return (
      <div className="bg-gradient-to-br from-yellow-600 to-orange-600 rounded-xl p-8 text-center">
        <Trophy className="w-20 h-20 text-white mx-auto mb-6" />
        <h2 className="text-3xl font-bold text-white mb-4">Oyun Bitti!</h2>

        <div className="bg-white bg-opacity-20 rounded-lg p-6 mb-6">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-4xl font-bold text-white">{score}</p>
              <p className="text-white">Son Skor</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white">{level}</p>
              <p className="text-white">Ulaşılan Seviye</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white">{streak}</p>
              <p className="text-white">En Uzun Seri</p>
            </div>
          </div>
        </div>

        {score > highScore && (
          <p className="text-2xl font-bold text-white mb-4">🎉 Yeni Rekor!</p>
        )}

        <button
          onClick={startGame}
          className="px-8 py-4 bg-white text-orange-600 font-bold text-lg rounded-xl hover:bg-opacity-90 transition-all"
        >
          Tekrar Oyna
        </button>
      </div>
    );
  }
}
