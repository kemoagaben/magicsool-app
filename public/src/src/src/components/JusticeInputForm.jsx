import React, { useState } from 'react';
import { analyzeFile } from '../utils/justiceAnalyzer';

/**
 * JusticeInputForm - Input interface for submitting cases for justice analysis
 */
export default function JusticeInputForm({ onAnalyze }) {
  const [formData, setFormData] = useState({
    text: '',
    category: '',
    context: ''
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [file, setFile] = useState(null);

  const categories = [
    'Law/Legislation',
    'Court Decision',
    'Government Policy',
    'Corporate Action',
    'Social Issue',
    'Environmental Issue',
    'Personal Situation',
    'Historical Event',
    'Philosophical Question',
    'Other'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.text && !file) {
      alert('Please provide either text or upload a file');
      return;
    }

    setIsAnalyzing(true);

    try {
      let analysisInput = { ...formData };

      // If file is provided, read its content
      if (file) {
        const fileAnalysis = await analyzeFile(file);
        onAnalyze(fileAnalysis);
      } else {
        onAnalyze(analysisInput);
      }

      // Reset form
      setFormData({ text: '', category: '', context: '' });
      setFile(null);
    } catch (error) {
      console.error('Analysis error:', error);
      alert('Error analyzing content. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      // Accept text files, PDFs, etc.
      if (selectedFile.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
        return;
      }
      setFile(selectedFile);
    }
  };

  return (
    <div className="bg-gray-800 bg-opacity-50 rounded-lg p-6 border border-gray-700">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-2">
          ⚖️ Universal Justice Meter
        </h2>
        <p className="text-gray-400 text-sm">
          Submit any situation, law, decision, document, or question for conscience-based
          evaluation through universal moral principles. This system evaluates justice
          independently of any legal framework, philosophy, or institutional bias.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Main text input */}
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">
            Content to Analyze *
          </label>
          <textarea
            value={formData.text}
            onChange={(e) => setFormData({ ...formData, text: e.target.value })}
            placeholder="Describe the situation, paste text from a law/policy, share a case, or ask a moral question... (English or Turkish)"
            className="w-full h-40 px-4 py-3 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 focus:outline-none resize-none"
            disabled={isAnalyzing || file !== null}
          />
        </div>

        {/* File upload */}
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">
            Or Upload Document
          </label>
          <div className="flex items-center space-x-3">
            <input
              type="file"
              onChange={handleFileChange}
              accept=".txt,.pdf,.doc,.docx,.md"
              className="hidden"
              id="file-upload"
              disabled={isAnalyzing || formData.text.trim() !== ''}
            />
            <label
              htmlFor="file-upload"
              className={`px-4 py-2 bg-gray-700 text-white rounded-lg border border-gray-600 cursor-pointer hover:bg-gray-600 transition-colors ${
                isAnalyzing || formData.text.trim() !== '' ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              📄 Choose File
            </label>
            {file && (
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-300">{file.name}</span>
                <button
                  type="button"
                  onClick={() => setFile(null)}
                  className="text-red-400 hover:text-red-300"
                  disabled={isAnalyzing}
                >
                  ✕
                </button>
              </div>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Supported formats: TXT, PDF, DOC, MD (max 5MB)
          </p>
        </div>

        {/* Category selection */}
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">
            Category (Optional)
          </label>
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            className="w-full px-4 py-3 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            disabled={isAnalyzing}
          >
            <option value="">Select a category...</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Additional context */}
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">
            Additional Context (Optional)
          </label>
          <textarea
            value={formData.context}
            onChange={(e) => setFormData({ ...formData, context: e.target.value })}
            placeholder="Provide any additional background, circumstances, or context that might be relevant..."
            className="w-full h-24 px-4 py-3 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 focus:outline-none resize-none"
            disabled={isAnalyzing}
          />
        </div>

        {/* Submit button */}
        <button
          type="submit"
          disabled={isAnalyzing || (!formData.text && !file)}
          className={`w-full py-3 px-6 rounded-lg font-semibold text-white transition-all ${
            isAnalyzing || (!formData.text && !file)
              ? 'bg-gray-600 cursor-not-allowed'
              : 'bg-indigo-600 hover:bg-indigo-700 active:scale-95'
          }`}
        >
          {isAnalyzing ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              Analyzing through conscience lens...
            </span>
          ) : (
            '⚖️ Analyze Justice'
          )}
        </button>
      </form>

      {/* Disclaimer */}
      <div className="mt-6 p-4 bg-purple-900 bg-opacity-30 rounded-lg border border-purple-700">
        <p className="text-xs text-gray-400">
          <strong className="text-purple-400">Universal Principles:</strong> This analysis is based
          on absolute moral values including non-discrimination, universal compassion, truth over power,
          harm prevention, and respect for all beings. It operates independently of any specific legal
          system, cultural norm, or institutional framework. The evaluation represents a conscience-based
          judgment focused on fundamental ethical truths.
        </p>
      </div>
    </div>
  );
}
