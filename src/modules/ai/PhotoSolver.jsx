import React, { useState, useRef } from 'react';
import { AI_MODULES } from '../../config/constants';
import { Camera, Upload, Scan, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';

export default function PhotoSolver({ onSolutionFound }) {
  const [image, setImage] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [solution, setSolution] = useState(null);
  const [confidence, setConfidence] = useState(0);
  const fileInputRef = useRef(null);

  const photoSolverConfig = AI_MODULES.PHOTO_SOLVER;

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target.result);
        processImage(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const processImage = (imageData) => {
    setIsProcessing(true);
    setSolution(null);

    // Simülasyon: Görüntü işleme ve OCR
    setTimeout(() => {
      const mockSolution = {
        detectedType: 'Matematiksel İfade',
        problem: '∫(2x + 3)dx',
        steps: [
          {
            step: 1,
            description: 'İntegral almak için power rule kullanıyoruz',
            formula: '∫(ax + b)dx = (a/2)x² + bx + C',
          },
          {
            step: 2,
            description: 'Formülü uyguluyoruz (a=2, b=3)',
            formula: '∫(2x + 3)dx = (2/2)x² + 3x + C',
          },
          {
            step: 3,
            description: 'Sadeleştirme',
            formula: 'x² + 3x + C',
          },
        ],
        finalAnswer: 'x² + 3x + C',
        relatedTopics: ['İntegral', 'Belirsiz İntegral', 'Power Rule'],
        difficulty: 'Orta',
        estimatedSolveTime: '2-3 dakika',
      };

      const mockConfidence = photoSolverConfig.accuracy + (Math.random() * 2 - 1);

      setSolution(mockSolution);
      setConfidence(mockConfidence);
      setIsProcessing(false);

      onSolutionFound && onSolutionFound(mockSolution);
    }, 2500);
  };

  return (
    <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold text-white mb-1">Gelişmiş Foto Çözücü</h3>
          <p className="text-sm text-gray-300">AI v{photoSolverConfig.version} • Doğruluk: {photoSolverConfig.accuracy}%</p>
        </div>
        <Camera className="w-10 h-10 text-blue-400" />
      </div>

      {/* Supported Types */}
      <div>
        <h4 className="text-sm font-semibold text-gray-300 mb-3">Desteklenen Türler:</h4>
        <div className="flex flex-wrap gap-2">
          {photoSolverConfig.supportedTypes.map((type, idx) => (
            <span key={idx} className="px-3 py-1 text-xs bg-blue-500 bg-opacity-20 text-blue-400 rounded">
              {type}
            </span>
          ))}
        </div>
      </div>

      {/* Upload Area */}
      {!image && (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-white border-opacity-30 rounded-xl p-12 text-center cursor-pointer hover:border-opacity-50 hover:bg-white hover:bg-opacity-5 transition-all"
        >
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-white font-semibold mb-2">Fotoğraf Yükle veya Çek</p>
          <p className="text-sm text-gray-400">
            Sorunun fotoğrafını çek veya galerinden seç
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleImageUpload}
            className="hidden"
          />
        </div>
      )}

      {/* Image Preview & Processing */}
      {image && (
        <div className="space-y-4">
          <div className="relative">
            <img src={image} alt="Uploaded problem" className="w-full rounded-xl" />
            {isProcessing && (
              <div className="absolute inset-0 bg-black bg-opacity-70 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <Scan className="w-12 h-12 text-blue-400 mx-auto mb-4 animate-pulse" />
                  <p className="text-white font-semibold">Görüntü Analiz Ediliyor...</p>
                  <p className="text-sm text-gray-300 mt-2">OCR ve AI işleme devam ediyor</p>
                </div>
              </div>
            )}
          </div>

          {/* Confidence Score */}
          {!isProcessing && solution && (
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-6 h-6 text-white" />
                  <span className="text-white font-semibold">Tanıma Başarılı</span>
                </div>
                <span className="text-white font-bold">{confidence.toFixed(1)}% Güven</span>
              </div>
            </div>
          )}

          {/* Solution */}
          {solution && !isProcessing && (
            <div className="space-y-4">
              {/* Detected Problem */}
              <div className="bg-white bg-opacity-5 rounded-lg p-4">
                <h4 className="text-sm font-semibold text-gray-300 mb-2">Tespit Edilen Problem:</h4>
                <p className="text-2xl font-bold text-white text-center py-4">
                  {solution.problem}
                </p>
                <div className="flex items-center justify-center gap-4 text-sm text-gray-300 mt-3">
                  <span className="px-3 py-1 bg-purple-500 bg-opacity-20 text-purple-400 rounded">
                    {solution.detectedType}
                  </span>
                  <span className="px-3 py-1 bg-yellow-500 bg-opacity-20 text-yellow-400 rounded">
                    {solution.difficulty}
                  </span>
                  <span className="px-3 py-1 bg-blue-500 bg-opacity-20 text-blue-400 rounded">
                    {solution.estimatedSolveTime}
                  </span>
                </div>
              </div>

              {/* Solution Steps */}
              <div className="bg-white bg-opacity-5 rounded-lg p-4">
                <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-yellow-400" />
                  Adım Adım Çözüm
                </h4>
                <div className="space-y-4">
                  {solution.steps.map((step, idx) => (
                    <div key={idx} className="flex gap-4">
                      <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                        {step.step}
                      </div>
                      <div className="flex-1">
                        <p className="text-white font-semibold mb-1">{step.description}</p>
                        <div className="bg-black bg-opacity-30 rounded px-3 py-2">
                          <code className="text-blue-300">{step.formula}</code>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Final Answer */}
              <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl p-6 text-center">
                <h4 className="text-sm font-semibold text-gray-200 mb-2">Son Cevap:</h4>
                <p className="text-3xl font-bold text-white">{solution.finalAnswer}</p>
              </div>

              {/* Related Topics */}
              <div className="bg-white bg-opacity-5 rounded-lg p-4">
                <h4 className="text-sm font-semibold text-gray-300 mb-3">İlgili Konular:</h4>
                <div className="flex flex-wrap gap-2">
                  {solution.relatedTopics.map((topic, idx) => (
                    <span key={idx} className="px-3 py-1 text-sm bg-indigo-500 bg-opacity-20 text-indigo-400 rounded">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setImage(null);
                    setSolution(null);
                  }}
                  className="flex-1 px-4 py-3 bg-white bg-opacity-10 hover:bg-opacity-20 text-white rounded-lg transition-all"
                >
                  Yeni Fotoğraf
                </button>
                <button className="flex-1 px-4 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-all">
                  Daha Fazla Pratik
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
