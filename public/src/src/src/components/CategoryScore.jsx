import React, { useState } from 'react';

/**
 * CategoryScore - Displays individual category analysis
 */
export default function CategoryScore({ category, result }) {
  const [expanded, setExpanded] = useState(false);

  // Determine color based on score
  const getScoreColor = (score) => {
    if (score >= 70) return '#22c55e';
    if (score >= 50) return '#eab308';
    if (score >= 30) return '#f97316';
    return '#ef4444';
  };

  const scoreColor = getScoreColor(result.score);
  const barWidth = `${result.score}%`;

  return (
    <div className="bg-gray-800 bg-opacity-50 rounded-lg p-4 mb-4 border border-gray-700 hover:border-gray-600 transition-all">
      <div
        className="cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            <span className="text-3xl">{category.icon}</span>
            <div>
              <h3 className="text-lg font-semibold text-white">
                {category.name}
              </h3>
              <p className="text-sm text-gray-400">{category.nameLocal}</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div
              className="text-3xl font-bold"
              style={{ color: scoreColor }}
            >
              {result.score}
            </div>
            <button className="text-gray-400 hover:text-white transition-colors">
              {expanded ? '▼' : '▶'}
            </button>
          </div>
        </div>

        {/* Score bar */}
        <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-1000 ease-out"
            style={{
              width: barWidth,
              backgroundColor: scoreColor
            }}
          />
        </div>
      </div>

      {/* Expanded details */}
      {expanded && (
        <div className="mt-4 pt-4 border-t border-gray-700 space-y-3">
          {/* Analysis */}
          <div>
            <h4 className="text-sm font-semibold text-gray-300 mb-2">Analysis:</h4>
            <p className="text-sm text-gray-400">{result.analysis}</p>
          </div>

          {/* Violations */}
          {result.violations && result.violations.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-red-400 mb-2">⚠️ Concerns:</h4>
              <ul className="space-y-1">
                {result.violations.map((violation, idx) => (
                  <li key={idx} className="text-sm text-gray-400 flex items-start">
                    <span className="text-red-400 mr-2">•</span>
                    {violation}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Upheld principles */}
          {result.upheld && result.upheld.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-green-400 mb-2">✓ Positive Aspects:</h4>
              <ul className="space-y-1">
                {result.upheld.map((principle, idx) => (
                  <li key={idx} className="text-sm text-gray-400 flex items-start">
                    <span className="text-green-400 mr-2">•</span>
                    {principle}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Principles */}
          <div>
            <h4 className="text-sm font-semibold text-gray-300 mb-2">Key Principles:</h4>
            <div className="flex flex-wrap gap-2">
              {category.principles.slice(0, 3).map((principle, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded"
                >
                  {principle}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
