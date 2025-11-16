import React, { useState } from 'react';
import { EXAM_TYPES } from '../../config/constants';
import { BookOpen, GraduationCap, Briefcase, TrendingUp, Globe, Shield } from 'lucide-react';

const examIcons = {
  yks: GraduationCap,
  lgs: BookOpen,
  kpss: Briefcase,
  dgs: TrendingUp,
  ales: GraduationCap,
  ydt: Globe,
  msu: Shield,
};

export default function ExamSelector({ onSelectExam }) {
  const [selectedExam, setSelectedExam] = useState(null);

  const handleExamClick = (examKey) => {
    setSelectedExam(examKey);
    onSelectExam && onSelectExam(EXAM_TYPES[examKey]);
  };

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-2 text-white">Sınav Seç</h2>
      <p className="text-gray-300 mb-6">
        Hazırlanmak istediğin sınavı seç ve yolculuğuna başla
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {Object.entries(EXAM_TYPES).map(([key, exam]) => {
          const Icon = examIcons[exam.id];
          const isSelected = selectedExam === key;

          return (
            <div
              key={key}
              onClick={() => handleExamClick(key)}
              className={`
                relative overflow-hidden rounded-xl p-6 cursor-pointer
                transition-all duration-300 transform hover:scale-105
                ${isSelected
                  ? 'bg-gradient-to-br from-purple-600 to-blue-600 shadow-2xl'
                  : 'bg-white bg-opacity-10 backdrop-blur-sm hover:bg-opacity-20'
                }
              `}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-1">{exam.name}</h3>
                  <p className="text-sm text-gray-300">{exam.description}</p>
                </div>
                <Icon className="w-8 h-8 text-white opacity-80" />
              </div>

              <div className="space-y-2">
                {exam.subjects && (
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Dersler:</p>
                    <div className="flex flex-wrap gap-1">
                      {exam.subjects.slice(0, 3).map((subject, idx) => (
                        <span key={idx} className="text-xs px-2 py-1 bg-white bg-opacity-20 rounded">
                          {subject}
                        </span>
                      ))}
                      {exam.subjects.length > 3 && (
                        <span className="text-xs px-2 py-1 bg-white bg-opacity-20 rounded">
                          +{exam.subjects.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {exam.tests && (
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Testler:</p>
                    <div className="flex flex-wrap gap-1">
                      {exam.tests.map((test, idx) => (
                        <span key={idx} className="text-xs px-2 py-1 bg-white bg-opacity-20 rounded">
                          {test}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {exam.languages && (
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Diller:</p>
                    <div className="flex flex-wrap gap-1">
                      {exam.languages.map((lang, idx) => (
                        <span key={idx} className="text-xs px-2 py-1 bg-white bg-opacity-20 rounded">
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-3 pt-3 border-t border-white border-opacity-20">
                  <p className="text-xs text-gray-300">
                    <span className="font-semibold text-white">
                      {exam.totalQuestions.toLocaleString('tr-TR')}
                    </span> soru bankası
                  </p>
                </div>
              </div>

              {isSelected && (
                <div className="absolute top-2 right-2">
                  <div className="w-6 h-6 bg-green-400 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
