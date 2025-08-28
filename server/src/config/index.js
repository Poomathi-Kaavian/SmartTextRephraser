import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// TODO: Add validation for required environment variables
const config = {
  // Server configuration
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  
  // Gemini API configuration
  geminiApiKey: process.env.GEMINI_API_KEY,
  geminiApiUrl: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent',
  
  // Logging configuration
  logLevel: process.env.LOG_LEVEL || 'info',
  
  // Optional: MongoDB configuration for future use
  mongodbUri: process.env.MONGODB_URI,
  
  // Paths
  rootDir: path.join(__dirname, '..'),
  
  // API configuration
  apiPrefix: '/api',
  docsPath: '/api-docs'
};

// Validate required configuration
if (!config.geminiApiKey) {
  console.warn('⚠️  GEMINI_API_KEY is not set. Text processing features will not work.');
}

export default config;
