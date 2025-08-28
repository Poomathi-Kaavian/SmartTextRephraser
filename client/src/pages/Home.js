import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Edit3, Scissors, Zap, ArrowRight } from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: <Edit3 className="h-8 w-8 text-blue-600" />,
      title: 'Rephrase Text',
      description: 'Transform your text while maintaining its original meaning and context.',
      color: 'bg-blue-50'
    },
    {
      icon: <Sparkles className="h-8 w-8 text-green-600" />,
      title: 'Polish Grammar',
      description: 'Improve grammar, spelling, punctuation, and overall writing style.',
      color: 'bg-green-50'
    },
    {
      icon: <Scissors className="h-8 w-8 text-purple-600" />,
      title: 'Shorten Content',
      description: 'Condense text while preserving key information and main points.',
      color: 'bg-purple-50'
    },
    {
      icon: <Zap className="h-8 w-8 text-orange-600" />,
      title: 'Elaborate Ideas',
      description: 'Expand and elaborate on text with more details and context.',
      color: 'bg-orange-50'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-white p-4 rounded-full shadow-lg">
              <Sparkles className="h-12 w-12 text-blue-600" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Transform Your Text with
            <span className="text-blue-600"> AI Power</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Rephrase, polish, shorten, and elaborate your content using advanced AI technology. 
            Make your writing more engaging, clear, and effective in seconds.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/process"
              className="inline-flex items-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              Start Processing
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center px-8 py-4 bg-white text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors duration-200 border border-gray-300"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Powerful Text Processing Tools
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Choose from four different processing modes to transform your text exactly how you need it.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`${feature.color} p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-200`}
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Text?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of users who are already improving their writing with AI-powered tools.
          </p>
          <Link
            to="/process"
            className="inline-flex items-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200 text-lg"
          >
            Get Started Now
            <ArrowRight className="ml-2 h-6 w-6" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
