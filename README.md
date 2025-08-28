# Text Rephraser App

A full-stack smart text rephraser application built with React frontend and Node.js backend, powered by Google's Gemini AI API. The app provides multiple text transformation options including rephrase, polish, shorten, and elaborate.

## 🏗️ Project Structure

```
text-rephraser-app/
├── server/                 # Backend API (Node.js + Express)
│   ├── src/               # Server source code
│   ├── package.json       # Server dependencies
│   └── ...                # Server configuration files
├── client/                 # Frontend (React + Tailwind CSS)
│   ├── src/               # React source code
│   ├── public/            # Static assets
│   ├── package.json       # Client dependencies
│   └── ...                # Client configuration files
├── package.json            # Root package.json (monorepo)
└── README.md              # This file
```

## ✨ Features

- **Text Rephrasing**: Rephrase text while maintaining meaning
- **Text Polishing**: Improve grammar and style
- **Text Shortening**: Condense text while preserving key information
- **Text Elaboration**: Expand and elaborate on text content
- **Modern UI**: Beautiful React interface with Tailwind CSS
- **RESTful API**: Clean, documented API endpoints
- **Input Validation**: AJV schema validation for all requests
- **API Documentation**: Swagger UI at `/api-docs`
- **Error Handling**: Centralized error handling and logging

## 🚀 Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **Lucide React** - Beautiful icons

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Google Gemini API** - AI text processing
- **AJV** - JSON schema validation
- **Swagger/OpenAPI** - API documentation

## 📋 Prerequisites

- Node.js 18.0.0 or higher
- npm or yarn
- Google Gemini API key

## 🛠️ Installation

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd text-rephraser-app
```

### 2. Install all dependencies
```bash
npm run install:all
```

### 3. Set up environment variables
```bash
cd server
cp env.example .env
# Edit .env and add your GEMINI_API_KEY
cd ..
```

### 4. Start both server and client
```bash
npm run dev
```

This will start:
- **Backend API** at `http://localhost:3000`
- **Frontend** at `http://localhost:3001`
- **API Documentation** at `http://localhost:3000/api-docs`

## 🎯 Available Scripts

### Root Level (Monorepo)
- `npm run dev` - Start both server and client in development mode
- `npm run dev:server` - Start only the backend server
- `npm run dev:client` - Start only the React frontend
- `npm run install:all` - Install dependencies for all packages
- `npm run lint` - Lint both server and client code
- `npm run format` - Format both server and client code

### Server Only
- `npm run dev:server` - Start development server with nodemon
- `npm run start:server` - Start production server
- `npm run lint:server` - Lint server code
- `npm run format:server` - Format server code

### Client Only
- `npm run dev:client` - Start React development server
- `npm run start:client` - Start React production server
- `npm run build:client` - Build React app for production
- `npm run lint:client` - Lint client code
- `npm run format:client` - Format client code

## 🌐 API Endpoints

- `POST /api/rephrase` - Rephrase text
- `POST /api/polish` - Polish text
- `POST /api/shorten` - Shorten text
- `POST /api/elaborate` - Elaborate text
- `GET /api/health` - Health check
- `GET /api/stats` - Service statistics

## 📱 Frontend Routes

- `/` - Home page with feature overview
- `/process` - Main text processing interface
- `/about` - About page with technology details

## 🔧 Development Workflow

### For Backend Development
```bash
cd server
npm run dev
# Make changes to server code
# Server will auto-restart on file changes
```

### For Frontend Development
```bash
cd client
npm run dev
# Make changes to React code
# Browser will auto-refresh on file changes
```

### For Full-Stack Development
```bash
# From root directory
npm run dev
# Both server and client will run simultaneously
```

## 🧪 Testing

### Test Backend API
```bash
# Health check
curl http://localhost:3000/health

# Test rephrase endpoint
curl -X POST http://localhost:3000/api/rephrase \
  -H "Content-Type: application/json" \
  -d '{"text": "Hello, how are you today?"}'
```

### Test Frontend
- Open `http://localhost:3001` in your browser
- Navigate through different pages
- Test the text processing functionality
- Check responsive design on different screen sizes

## 📚 Documentation

- **API Documentation**: Available at `/api-docs` when server is running
- **Server Development**: See `server/DEVELOPMENT.md` for detailed backend workflow
- **Server Quick Start**: See `server/quick-start.md` for backend setup

## 🚀 Deployment

### Backend Deployment
```bash
cd server
npm run build  # If you have build scripts
npm start      # Start production server
```

### Frontend Deployment
```bash
cd client
npm run build  # Build for production
# Deploy the 'build' folder to your hosting service
```

## 🤝 Contributing

1. Create a feature branch from `develop`
2. Implement your feature with proper error handling
3. Add tests if applicable
4. Submit a pull request to `develop`
5. Code review and merge

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Need Help?

- Check the **server/DEVELOPMENT.md** for detailed backend workflow
- Review **server/README.md** for backend project overview
- Use **Swagger docs** at `/api-docs` for API reference
- Check console logs for debugging information
- Frontend code is in the `client/` directory
- Backend code is in the `server/` directory
