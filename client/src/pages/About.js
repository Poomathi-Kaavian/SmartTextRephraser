import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Code, Zap, Shield, ArrowRight } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Sparkles className="h-8 w-8 text-blue-600" />,
      title: 'AI-Powered Processing',
      description: 'Leveraging Google\'s Gemini AI for intelligent text transformation and improvement.'
    },
    {
      icon: <Code className="h-8 w-8 text-green-600" />,
      title: 'Modern Technology',
      description: 'Built with React, Node.js, and Express for a fast, responsive user experience.'
    },
    {
      icon: <Zap className="h-8 w-8 text-purple-600" />,
      title: 'Real-time Processing',
      description: 'Get instant results with our optimized API endpoints and efficient processing.'
    },
    {
      icon: <Shield className="h-8 w-8 text-orange-600" />,
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security with input validation and error handling.'
    }
  ];

  const techStack = [
    { name: 'Frontend', technologies: ['React 18', 'Tailwind CSS', 'Lucide Icons'] },
    { name: 'Backend', technologies: ['Node.js', 'Express.js', 'AJV Validation'] },
    { name: 'AI Integration', technologies: ['Google Gemini API', 'RESTful APIs'] },
    { name: 'Development', technologies: ['ESLint', 'Prettier', 'Swagger Docs'] }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            About Text Rephraser
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A modern, AI-powered text processing application designed to help writers, 
            students, and professionals improve their content with advanced natural language processing.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Text Rephraser was created to democratize access to high-quality writing tools. 
                We believe that everyone deserves the ability to create clear, engaging, and 
                professional content, regardless of their writing experience.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                By combining cutting-edge AI technology with an intuitive user interface, 
                we've made text improvement accessible to everyone. Whether you're writing 
                an email, crafting a report, or working on creative content, our tools 
                help you communicate more effectively.
              </p>
              <Link
                to="/process"
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                Try It Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-indigo-200 p-8 rounded-2xl">
              <div className="text-center">
                <Sparkles className="h-24 w-24 text-blue-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-blue-900 mb-2">
                  AI-Powered Writing Assistant
                </h3>
                <p className="text-blue-800">
                  Transform your writing with the power of artificial intelligence
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose Text Rephraser?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our platform combines cutting-edge technology with user-friendly design 
              to deliver exceptional text processing capabilities.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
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

      {/* Technology Stack */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Technology Stack
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Built with modern, reliable technologies to ensure performance, 
              security, and scalability.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {techStack.map((stack, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
                  {stack.name}
                </h3>
                <ul className="space-y-2">
                  {stack.technologies.map((tech, techIndex) => (
                    <li key={techIndex} className="text-gray-600 text-center">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our text processing pipeline is designed for simplicity and effectiveness.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Input Your Text</h3>
              <p className="text-gray-600">
                Paste or type your text into our intuitive interface. 
                Choose from four processing modes based on your needs.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">2</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">AI Processing</h3>
              <p className="text-gray-600">
                Our AI analyzes your text and applies the selected transformation, 
                maintaining context and meaning while improving quality.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-purple-600">3</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Get Results</h3>
              <p className="text-gray-600">
                Receive your improved text instantly. Copy, edit, or process 
                further as needed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Writing?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of users who are already improving their content with AI-powered tools.
          </p>
          <Link
            to="/process"
            className="inline-flex items-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-50 transition-colors duration-200 text-lg"
          >
            Start Processing Text
            <ArrowRight className="ml-2 h-6 w-6" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
