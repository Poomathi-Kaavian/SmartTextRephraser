import React, { useState } from 'react';
import { Edit3, Sparkles, Scissors, Zap, Copy, RotateCcw, Loader2 } from 'lucide-react';
import axios from 'axios';

const TextProcessor = () => {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [processingMode, setProcessingMode] = useState('rephrase');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const processingModes = [
    {
      id: 'rephrase',
      name: 'Rephrase',
      icon: <Edit3 className="h-5 w-5" />,
      description: 'Rephrase while maintaining meaning',
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    {
      id: 'polish',
      name: 'Polish',
      icon: <Sparkles className="h-5 w-5" />,
      description: 'Improve grammar and style',
      color: 'bg-green-500 hover:bg-green-600'
    },
    {
      id: 'shorten',
      name: 'Shorten',
      icon: <Scissors className="h-5 w-5" />,
      description: 'Condense while preserving key info',
      color: 'bg-purple-500 hover:bg-purple-600'
    },
    {
      id: 'elaborate',
      name: 'Elaborate',
      icon: <Zap className="h-5 w-5" />,
      description: 'Expand with more details',
      color: 'bg-orange-500 hover:bg-orange-600'
    }
  ];

  const processText = async () => {
    if (!inputText.trim()) {
      setError('Please enter some text to process.');
      return;
    }

    setIsProcessing(true);
    setError('');
    setSuccess('');

    try {
      const response = await axios.post(`/api/${processingMode}`, {
        text: inputText
      });

      if (response.data.success) {
        const result = response.data.data;
        let processedText = '';
        
        switch (processingMode) {
          case 'rephrase':
            processedText = result.rephrasedText;
            break;
          case 'polish':
            processedText = result.polishedText;
            break;
          case 'shorten':
            processedText = result.shortenedText;
            break;
          case 'elaborate':
            processedText = result.elaboratedText;
            break;
          default:
            processedText = result.rephrasedText;
        }

        setOutputText(processedText);
        setSuccess(`Text ${processingMode}d successfully!`);
      }
    } catch (err) {
      console.error('Processing error:', err);
      setError(err.response?.data?.message || 'An error occurred while processing the text.');
    } finally {
      setIsProcessing(false);
    }
  };

  const copyToClipboard = () => {
    if (outputText) {
      navigator.clipboard.writeText(outputText);
      setSuccess('Text copied to clipboard!');
      setTimeout(() => setSuccess(''), 2000);
    }
  };

  const resetForm = () => {
    setInputText('');
    setOutputText('');
    setError('');
    setSuccess('');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Text Processor
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Transform your text using AI-powered tools. Choose a processing mode and watch your content improve instantly.
          </p>
        </div>

        {/* Processing Modes */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {processingModes.map((mode) => (
            <button
              key={mode.id}
              onClick={() => setProcessingMode(mode.id)}
              className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                processingMode === mode.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${mode.color} text-white`}>
                  {mode.icon}
                </div>
                <div className="text-left">
                  <div className="font-semibold text-gray-900">{mode.name}</div>
                  <div className="text-sm text-gray-500">{mode.description}</div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Main Processing Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Input Text</h2>
              <button
                onClick={resetForm}
                className="text-gray-500 hover:text-gray-700 transition-colors duration-200"
                title="Reset form"
              >
                <RotateCcw className="h-5 w-5" />
              </button>
            </div>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Enter your text here..."
              className="w-full h-64 p-4 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={isProcessing}
            />
            <div className="flex items-center justify-between mt-4">
              <span className="text-sm text-gray-500">
                {inputText.length} characters
              </span>
              <button
                onClick={processText}
                disabled={isProcessing || !inputText.trim()}
                className={`px-6 py-2 rounded-lg font-semibold transition-all duration-200 ${
                  isProcessing || !inputText.trim()
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg'
                }`}
              >
                {isProcessing ? (
                  <div className="flex items-center space-x-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Processing...</span>
                  </div>
                ) : (
                  `Process as ${processingMode}`
                )}
              </button>
            </div>
          </div>

          {/* Output Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Processed Text</h2>
              {outputText && (
                <button
                  onClick={copyToClipboard}
                  className="text-blue-600 hover:text-blue-700 transition-colors duration-200"
                  title="Copy to clipboard"
                >
                  <Copy className="h-5 w-5" />
                </button>
              )}
            </div>
            <div className="w-full h-64 p-4 border border-gray-300 rounded-lg bg-gray-50 overflow-y-auto">
              {outputText ? (
                <p className="text-gray-900 whitespace-pre-wrap">{outputText}</p>
              ) : (
                <p className="text-gray-400 italic">
                  Processed text will appear here...
                </p>
              )}
            </div>
            {outputText && (
              <div className="mt-4 text-sm text-gray-500">
                {outputText.length} characters
              </div>
            )}
          </div>
        </div>

        {/* Status Messages */}
        {error && (
          <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700">{error}</p>
          </div>
        )}
        {success && (
          <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-green-700">{success}</p>
          </div>
        )}

        {/* Tips Section */}
        <div className="mt-12 bg-blue-50 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">
            💡 Tips for Best Results
          </h3>
          <ul className="text-blue-800 space-y-2">
            <li>• For <strong>rephrase</strong>: Provide clear, well-structured text</li>
            <li>• For <strong>polish</strong>: Include text with minor grammar or style issues</li>
            <li>• For <strong>shorten</strong>: Use longer text that can be condensed</li>
            <li>• For <strong>elaborate</strong>: Start with concise text that needs expansion</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default TextProcessor;
