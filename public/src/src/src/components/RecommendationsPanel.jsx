import React from 'react';

/**
 * RecommendationsPanel - Displays actionable recommendations
 */
export default function RecommendationsPanel({ recommendations }) {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-400 bg-red-900';
      case 'medium': return 'text-yellow-400 bg-yellow-900';
      case 'low': return 'text-green-400 bg-green-900';
      default: return 'text-gray-400 bg-gray-800';
    }
  };

  const getPriorityLabel = (priority) => {
    switch (priority) {
      case 'high': return 'High Priority';
      case 'medium': return 'Medium Priority';
      case 'low': return 'Low Priority';
      default: return 'Info';
    }
  };

  return (
    <div className="bg-gray-800 bg-opacity-50 rounded-lg p-6 border border-gray-700">
      <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
        <span className="mr-3">💡</span>
        Recommendations for Improvement
      </h2>

      <div className="space-y-4">
        {recommendations.map((rec, idx) => (
          <div
            key={idx}
            className="bg-gray-700 bg-opacity-50 rounded-lg p-4 border border-gray-600"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{rec.icon}</span>
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {rec.category}
                  </h3>
                  <span
                    className={`text-xs px-2 py-1 rounded ${getPriorityColor(rec.priority)}`}
                  >
                    {getPriorityLabel(rec.priority)}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-gray-300 mt-2 ml-11">
              {rec.recommendation}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-indigo-900 bg-opacity-30 rounded-lg border border-indigo-700">
        <p className="text-sm text-gray-300">
          <strong className="text-indigo-400">Note:</strong> These recommendations are based on
          universal moral principles and aim to guide towards greater alignment with absolute justice.
          They are offered as conscience-based guidance, not legal advice.
        </p>
      </div>
    </div>
  );
}
