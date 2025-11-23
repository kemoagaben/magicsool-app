import React, { useState } from 'react';
import JusticeInputForm from './JusticeInputForm';
import JusticeGauge from './JusticeGauge';
import CategoryScore from './CategoryScore';
import RecommendationsPanel from './RecommendationsPanel';
import analyzeJustice from '../utils/justiceAnalyzer';
import { JUSTICE_CATEGORIES } from '../constants/justiceCategories';

/**
 * JusticeMeter - Main component integrating all justice analysis features
 */
export default function JusticeMeter() {
  const [analysis, setAnalysis] = useState(null);
  const [showResults, setShowResults] = useState(false);
  const [history, setHistory] = useState([]);

  const handleAnalyze = (input) => {
    // Perform analysis
    const result = analyzeJustice(input);

    if (result.error) {
      alert(result.errorLocal || result.error);
      return;
    }

    // Set analysis results
    setAnalysis(result);
    setShowResults(true);

    // Add to history
    setHistory(prev => [
      {
        timestamp: new Date().toISOString(),
        score: result.overallScore,
        input: input.text || input.category || 'File upload'
      },
      ...prev.slice(0, 9) // Keep last 10
    ]);

    // Scroll to results
    setTimeout(() => {
      document.getElementById('results-section')?.scrollIntoView({
        behavior: 'smooth'
      });
    }, 100);
  };

  const handleNewAnalysis = () => {
    setShowResults(false);
    setAnalysis(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 text-white">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
            ⚖️ Universal Justice Meter
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A conscience-based evaluation system measuring alignment with absolute moral principles.
            Independent of any legal framework, philosophy, or cultural bias.
          </p>
          <div className="mt-4 flex items-center justify-center space-x-6 text-sm text-gray-400">
            <div className="flex items-center">
              <span className="mr-2">👥</span>
              <span>Human Rights</span>
            </div>
            <div className="flex items-center">
              <span className="mr-2">🦋</span>
              <span>All Living Beings</span>
            </div>
            <div className="flex items-center">
              <span className="mr-2">🌍</span>
              <span>Environment</span>
            </div>
            <div className="flex items-center">
              <span className="mr-2">👶</span>
              <span>Future Generations</span>
            </div>
          </div>
        </header>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left sidebar - Input form */}
          <div className="lg:col-span-1">
            <JusticeInputForm onAnalyze={handleAnalyze} />

            {/* History */}
            {history.length > 0 && (
              <div className="mt-6 bg-gray-800 bg-opacity-50 rounded-lg p-4 border border-gray-700">
                <h3 className="text-lg font-semibold text-white mb-3">Recent Analyses</h3>
                <div className="space-y-2">
                  {history.slice(0, 5).map((item, idx) => (
                    <div
                      key={idx}
                      className="text-sm p-2 bg-gray-700 bg-opacity-50 rounded border border-gray-600"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-gray-400 text-xs">
                          {new Date(item.timestamp).toLocaleString()}
                        </span>
                        <span className="font-bold" style={{
                          color: item.score >= 70 ? '#22c55e' :
                                 item.score >= 50 ? '#eab308' :
                                 item.score >= 30 ? '#f97316' : '#ef4444'
                        }}>
                          {item.score}
                        </span>
                      </div>
                      <p className="text-gray-300 text-xs truncate">
                        {item.input.substring(0, 50)}...
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right content area - Results */}
          <div className="lg:col-span-2">
            {!showResults ? (
              <div className="bg-gray-800 bg-opacity-30 rounded-lg p-12 border border-gray-700 text-center">
                <div className="text-6xl mb-4">⚖️</div>
                <h2 className="text-2xl font-bold text-white mb-4">
                  Submit Content for Analysis
                </h2>
                <p className="text-gray-400 max-w-md mx-auto">
                  Enter a situation, law, policy, decision, or any matter you'd like
                  evaluated through the lens of universal moral principles.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-4 max-w-lg mx-auto">
                  <div className="bg-gray-700 bg-opacity-50 rounded-lg p-4">
                    <div className="text-3xl mb-2">💎</div>
                    <p className="text-sm text-gray-300">Truth-based evaluation</p>
                  </div>
                  <div className="bg-gray-700 bg-opacity-50 rounded-lg p-4">
                    <div className="text-3xl mb-2">🛡️</div>
                    <p className="text-sm text-gray-300">Harm prevention focus</p>
                  </div>
                  <div className="bg-gray-700 bg-opacity-50 rounded-lg p-4">
                    <div className="text-3xl mb-2">🕊️</div>
                    <p className="text-sm text-gray-300">Universal compassion</p>
                  </div>
                  <div className="bg-gray-700 bg-opacity-50 rounded-lg p-4">
                    <div className="text-3xl mb-2">⚖️</div>
                    <p className="text-sm text-gray-300">No discrimination</p>
                  </div>
                </div>
              </div>
            ) : (
              <div id="results-section" className="space-y-8">
                {/* Overall score */}
                <div className="bg-gray-800 bg-opacity-50 rounded-lg p-8 border border-gray-700">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-white">Analysis Results</h2>
                    <button
                      onClick={handleNewAnalysis}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors"
                    >
                      New Analysis
                    </button>
                  </div>

                  <JusticeGauge
                    score={analysis.overallScore}
                    justiceLevel={analysis.justiceLevel}
                  />

                  {/* Overall analysis text */}
                  <div className="mt-6 p-4 bg-gray-700 bg-opacity-50 rounded-lg">
                    <h3 className="text-lg font-semibold text-white mb-3">
                      Conscience-Based Assessment
                    </h3>
                    <div className="text-gray-300 text-sm whitespace-pre-line">
                      {analysis.overallAnalysis}
                    </div>
                  </div>
                </div>

                {/* Category scores */}
                <div>
                  <h2 className="text-2xl font-bold text-white mb-4">
                    Category Breakdown
                  </h2>
                  <p className="text-gray-400 text-sm mb-6">
                    Each category is evaluated independently based on universal moral principles.
                    Click to expand details.
                  </p>

                  {JUSTICE_CATEGORIES.map(category => {
                    const result = analysis.categoryScores[category.id];
                    if (!result) return null;

                    return (
                      <CategoryScore
                        key={category.id}
                        category={category}
                        result={result}
                      />
                    );
                  })}
                </div>

                {/* Recommendations */}
                {analysis.recommendations && analysis.recommendations.length > 0 && (
                  <RecommendationsPanel recommendations={analysis.recommendations} />
                )}

                {/* Universal principles reference */}
                <div className="bg-gradient-to-r from-purple-900 to-indigo-900 bg-opacity-50 rounded-lg p-6 border border-purple-700">
                  <h3 className="text-xl font-bold text-white mb-4">
                    📜 Universal Principles Applied
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-start space-x-3">
                      <span className="text-2xl">🚫</span>
                      <div>
                        <h4 className="font-semibold text-purple-300">Non-Discrimination</h4>
                        <p className="text-sm text-gray-400">Equal consideration regardless of species, status, or origin</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <span className="text-2xl">💝</span>
                      <div>
                        <h4 className="font-semibold text-purple-300">Universal Compassion</h4>
                        <p className="text-sm text-gray-400">Empathy for all sentient beings</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <span className="text-2xl">💎</span>
                      <div>
                        <h4 className="font-semibold text-purple-300">Truth Over Power</h4>
                        <p className="text-sm text-gray-400">Moral truth transcends authority</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <span className="text-2xl">🔊</span>
                      <div>
                        <h4 className="font-semibold text-purple-300">Voice for Voiceless</h4>
                        <p className="text-sm text-gray-400">Advocacy for those who cannot speak</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Timestamp */}
                <div className="text-center text-gray-500 text-sm">
                  Analysis completed at {new Date(analysis.timestamp).toLocaleString()}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-gray-700 text-center">
          <p className="text-gray-400 text-sm mb-2">
            Universal Justice Meter - A conscience-based evaluation system
          </p>
          <p className="text-gray-500 text-xs max-w-2xl mx-auto">
            This system operates independently of any legal framework, cultural norm, or institutional
            bias. It evaluates situations based on absolute moral principles that protect and respect
            all beings. The analysis represents conscience-based guidance, not legal advice.
          </p>
          <div className="mt-4 text-gray-500 text-xs">
            Open Source • MIT License • Made with conscience
          </div>
        </footer>
      </div>
    </div>
  );
}
