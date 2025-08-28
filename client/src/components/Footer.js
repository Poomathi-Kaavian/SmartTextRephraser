import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Mail, Sparkles } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Sparkles className="h-6 w-6 text-blue-400" />
              <span className="text-lg font-bold">Text Rephraser</span>
            </div>
            <p className="text-gray-300 mb-4">
              Transform your text with AI-powered tools. Rephrase, polish, shorten, 
              and elaborate your content to make it more engaging and effective.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="mailto:contact@textrephraser.com"
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/process" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Text Processor
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-white transition-colors duration-200">
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Features */}
          <div>
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
              Features
            </h3>
            <ul className="space-y-2">
              <li className="text-gray-300">Rephrase Text</li>
              <li className="text-gray-300">Polish Grammar</li>
              <li className="text-gray-300">Shorten Content</li>
              <li className="text-gray-300">Elaborate Ideas</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-300 text-sm">
            © 2024 Text Rephraser. Built with React and powered by Google Gemini AI.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
