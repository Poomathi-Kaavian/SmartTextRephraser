# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment
```bash
# Copy environment template
cp env.example .env

# Edit .env and add your Gemini API key
# GEMINI_API_KEY=your_actual_api_key_here
```

### 3. Start Development Server
```bash
npm run dev
```

### 4. Test the API
Open your browser and visit:
- **API Documentation**: http://localhost:3000/api-docs
- **Health Check**: http://localhost:3000/health
- **API Info**: http://localhost:3000/

### 5. Try the Endpoints
```bash
# Test rephrase endpoint
curl -X POST http://localhost:3000/api/rephrase \
  -H "Content-Type: application/json" \
  -d '{"text": "Hello, how are you today?"}'

# Test polish endpoint  
curl -X POST http://localhost:3000/api/polish \
  -H "Content-Type: application/json" \
  -d '{"text": "This text need some polish."}'

# Test shorten endpoint
curl -X POST http://localhost:3000/api/shorten \
  -H "Content-Type: application/json" \
  -d '{"text": "This is a very long text that should be shortened to be more concise."}'

# Test elaborate endpoint
curl -X POST http://localhost:3000/api/elaborate \
  -H "Content-Type: application/json" \
  -d '{"text": "AI is powerful."}'
```

## 📁 Project Structure
```
text-rephraser-app/
├── src/
│   ├── config/          # App configuration
│   ├── controllers/     # Request handlers
│   ├── routes/          # Express routes
│   ├── services/        # Business logic + Gemini API
│   ├── validations/     # AJV schemas
│   ├── middlewares/     # Error handling, validation
│   ├── utils/           # Logger utility
│   ├── docs/            # Swagger documentation
│   ├── app.js           # Express app setup
│   └── server.js        # Server entry point
├── .env.example         # Environment template
├── package.json         # Dependencies & scripts
├── README.md            # Project overview
├── DEVELOPMENT.md       # Development workflow
└── quick-start.md       # This file
```

## 🔧 Available Scripts
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server
- `npm run lint` - Check code quality
- `npm run lint:fix` - Fix linting issues
- `npm run format` - Format code with Prettier

## 🌟 Features Ready to Use
- ✅ Express server with proper middleware
- ✅ AJV validation for all endpoints
- ✅ Swagger API documentation
- ✅ Error handling middleware
- ✅ Logging system
- ✅ CORS and security headers
- ✅ Health check endpoints
- ✅ Mock responses (when no API key)

## 🚧 What's Next?
1. **Add your Gemini API key** to `.env`
2. **Remove mock responses** in `src/services/rephraseService.js`
3. **Customize validation rules** in `src/validations/`
4. **Add authentication** if needed
5. **Implement rate limiting**
6. **Add database integration**

## 🆘 Need Help?
- Check the **DEVELOPMENT.md** for detailed workflow
- Review **README.md** for project overview
- Use **Swagger docs** at `/api-docs` for API reference
- Check console logs for debugging information

## 🎯 Quick Test
Visit http://localhost:3000/api-docs and try the "Try it out" feature for any endpoint!
