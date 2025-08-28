# Development Workflow & Git Strategy

## Git Branching Strategy

We follow a **Git Flow** approach with the following main branches:

### Main Branches
- **`main`** - Production-ready code (stable releases)
- **`develop`** - Integration branch for features (pre-release)

### Feature Branches
- **`feature/feature-name`** - Individual feature development
- **`hotfix/hotfix-name`** - Critical production fixes
- **`release/release-name`** - Release preparation

## Team Work Distribution

### Dev A (Backend) - Routes, Controllers, Swagger Docs
**Branch:** `feature/routes-controllers`

**Responsibilities:**
- ✅ Express routes setup (`src/routes/rephraseRoutes.js`)
- ✅ Controller implementation (`src/controllers/rephraseController.js`)
- ✅ Swagger documentation (`src/docs/swagger.json`)
- ✅ API endpoint testing
- ✅ Route validation integration

**Files to work on:**
- `src/routes/rephraseRoutes.js` - Add rate limiting, authentication
- `src/controllers/rephraseController.js` - Add request ID generation, caching
- `src/docs/swagger.json` - Enhance API documentation

### Dev B (Integrations) - Gemini API Service
**Branch:** `feature/gemini-integration`

**Responsibilities:**
- ✅ Gemini API service implementation (`src/services/rephraseService.js`)
- ✅ API key configuration and validation
- ✅ Error handling for external API calls
- ✅ Rate limiting and caching
- ✅ Mock response removal

**Files to work on:**
- `src/services/rephraseService.js` - Remove mock responses, add real API integration
- `src/config/index.js` - Add API configuration validation
- Add retry logic and fallback strategies

### Dev C (Validation & Middleware) - AJV, Error Handling, Logging
**Branch:** `feature/validation-middleware`

**Responsibilities:**
- ✅ AJV validation schemas (`src/validations/rephraseSchema.js`)
- ✅ Validation middleware (`src/middlewares/validateRequest.js`)
- ✅ Error handling (`src/middlewares/errorHandler.js`)
- ✅ Logging system (`src/utils/logger.js`)
- ✅ Request/response middleware

**Files to work on:**
- `src/middlewares/validateRequest.js` - Add custom validation keywords
- `src/middlewares/errorHandler.js` - Add error tracking integration
- `src/utils/logger.js` - Extend with Winston/Pino

## Development Workflow

### 1. Initial Setup
```bash
# Clone the repository
git clone <your-repo-url>
cd text-rephraser-app

# Install dependencies
npm install

# Copy environment file
cp env.example .env

# Edit .env with your GEMINI_API_KEY
# GEMINI_API_KEY=your_actual_api_key_here

# Start development server
npm run dev
```

### 2. Feature Development
```bash
# Create feature branch from develop
git checkout develop
git pull origin develop
git checkout -b feature/your-feature-name

# Make your changes
# ... edit files ...

# Commit your changes
git add .
git commit -m "feat: implement your feature description"

# Push to remote
git push origin feature/your-feature-name
```

### 3. Code Quality
```bash
# Lint your code
npm run lint

# Fix linting issues
npm run lint:fix

# Format your code
npm run format

# Check for any remaining issues
npm run lint
```

### 4. Testing Your Changes
```bash
# Start the development server
npm run dev

# Test your endpoints
curl -X POST http://localhost:3000/api/rephrase \
  -H "Content-Type: application/json" \
  -d '{"text": "Hello world"}'

# Check API documentation
# Open http://localhost:3000/api-docs in your browser
```

### 5. Pull Request Process
1. **Create PR** from your feature branch to `develop`
2. **Add description** of your changes
3. **Request review** from team lead
4. **Address feedback** and make changes if needed
5. **Get approval** and merge to `develop`

### 6. Release Process
```bash
# Create release branch from develop
git checkout develop
git pull origin develop
git checkout -b release/v1.0.0

# Make any final adjustments
# Update version numbers, changelog, etc.

# Merge to main and develop
git checkout main
git merge release/v1.0.0
git tag v1.0.0

git checkout develop
git merge release/v1.0.0

# Delete release branch
git branch -d release/v1.0.0
```

## Code Standards

### Naming Conventions
- **Files:** `camelCase.js` (e.g., `rephraseController.js`)
- **Functions:** `camelCase` (e.g., `rephraseText`)
- **Constants:** `UPPER_SNAKE_CASE` (e.g., `MAX_TEXT_LENGTH`)
- **Classes:** `PascalCase` (e.g., `RephraseService`)

### Commit Message Format
```
type(scope): description

feat: add new feature
fix: bug fix
docs: documentation changes
style: formatting changes
refactor: code refactoring
test: adding tests
chore: maintenance tasks
```

### File Structure
```
src/
├── config/          # Configuration files
├── controllers/     # Request handlers
├── routes/          # Express routes
├── services/        # Business logic
├── validations/     # AJV schemas
├── middlewares/     # Custom middleware
├── utils/           # Helper functions
├── docs/            # Swagger documentation
├── app.js           # Express app setup
└── server.js        # Server entry point
```

## Testing Guidelines

### Manual Testing
- Test all endpoints with various input types
- Test error scenarios (invalid input, missing fields)
- Test with and without Gemini API key
- Verify Swagger documentation accuracy

### API Testing Examples
```bash
# Health check
curl http://localhost:3000/health

# Rephrase text
curl -X POST http://localhost:3000/api/rephrase \
  -H "Content-Type: application/json" \
  -d '{"text": "The quick brown fox jumps over the lazy dog."}'

# Polish text
curl -X POST http://localhost:3000/api/polish \
  -H "Content-Type: application/json" \
  -d '{"text": "This text has some grammar issues."}'

# Shorten text
curl -X POST http://localhost:3000/api/shorten \
  -H "Content-Type: application/json" \
  -d '{"text": "This is a very long text that should be shortened."}'

# Elaborate text
curl -X POST http://localhost:3000/api/elaborate \
  -H "Content-Type: application/json" \
  -d '{"text": "AI is transforming technology."}'
```

## Common Issues & Solutions

### Port Already in Use
```bash
# Find process using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>

# Or use a different port
PORT=3001 npm run dev
```

### Gemini API Key Issues
- Ensure `.env` file exists and contains `GEMINI_API_KEY`
- Verify API key is valid and has proper permissions
- Check API quota limits

### Validation Errors
- Check request body format matches schema
- Ensure required fields are present
- Verify field types and constraints

## Next Steps After Implementation

1. **Remove TODO comments** as features are completed
2. **Add comprehensive error handling** for edge cases
3. **Implement rate limiting** per user/IP
4. **Add authentication** if required
5. **Set up monitoring** and alerting
6. **Add unit tests** for critical functions
7. **Performance optimization** for high-traffic scenarios
8. **Database integration** for history persistence

## Team Communication

- **Daily standups** to discuss progress and blockers
- **Code review sessions** for knowledge sharing
- **Documentation updates** as features evolve
- **Regular retrospectives** to improve workflow

## Resources

- [Express.js Documentation](https://expressjs.com/)
- [AJV Validation](https://ajv.js.org/)
- [Swagger/OpenAPI](https://swagger.io/)
- [Google Gemini API](https://ai.google.dev/)
- [Git Flow Workflow](https://nvie.com/posts/a-successful-git-branching-model/)
