import React from 'react';

/**
 * JusticeGauge - Visual representation of justice score
 * Displays a circular gauge with color-coded score
 */
export default function JusticeGauge({ score, justiceLevel }) {
  // Calculate gauge fill percentage
  const percentage = score;
  const circumference = 2 * Math.PI * 90; // radius = 90
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className="relative w-64 h-64">
        {/* Background circle */}
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="128"
            cy="128"
            r="90"
            stroke="#e5e7eb"
            strokeWidth="20"
            fill="none"
          />
          {/* Progress circle */}
          <circle
            cx="128"
            cy="128"
            r="90"
            stroke={justiceLevel.color}
            strokeWidth="20"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-6xl font-bold" style={{ color: justiceLevel.color }}>
            {score}
          </div>
          <div className="text-sm text-gray-400 mt-2">out of 100</div>
        </div>
      </div>

      {/* Justice level label */}
      <div className="mt-6 text-center">
        <div
          className="text-2xl font-bold mb-2"
          style={{ color: justiceLevel.color }}
        >
          {justiceLevel.level}
        </div>
        <div className="text-sm text-gray-400 max-w-xs">
          {justiceLevel.description}
        </div>
      </div>
    </div>
  );
}
