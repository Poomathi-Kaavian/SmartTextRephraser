import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import swaggerDoc from './docs/swagger.json' assert { type: 'json' };

import config from './config/index.js';
import logger from './utils/logger.js';
import rephraseRoutes from './routes/rephraseRoutes.js';
import { errorHandler, notFoundHandler, setupErrorHandling } from './middlewares/errorHandler.js';

// TODO: Add request ID middleware for tracking
// TODO: Add rate limiting middleware
// TODO: Add compression middleware for responses
// TODO: Add security headers middleware
// TODO: Add request/response logging middleware

const app = express();

// Setup error handling for unhandled rejections
setupErrorHandling();

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
  crossOriginEmbedderPolicy: false,
}));

// CORS configuration
app.use(cors({
  origin: config.nodeEnv === 'production' 
    ? ['https://yourdomain.com'] // TODO: Configure allowed origins
    : true,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

// Request logging middleware
app.use(morgan('combined', {
  stream: {
    write: (message) => logger.info(message.trim())
  }
}));

// Body parsing middleware
app.use(express.json({ 
  limit: '10mb' // TODO: Make configurable
}));
app.use(express.urlencoded({ 
  extended: true, 
  limit: '10mb' 
}));

// TODO: Add request ID middleware
// app.use((req, res, next) => {
//   req.id = generateRequestId();
//   next();
// });

// TODO: Add response time middleware
// app.use((req, res, next) => {
//   const start = Date.now();
//   res.on('finish', () => {
//     const duration = Date.now() - start;
//     logger.logRequest(req, res, duration);
//   });
//   next();
// });

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: config.nodeEnv
  });
});

// API documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDoc, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'Text Rephraser API Documentation',
  customfavIcon: '/favicon.ico',
  swaggerOptions: {
    docExpansion: 'list',
    filter: true,
    showRequestHeaders: true,
    tryItOutEnabled: true
  }
}));

// API routes
app.use(config.apiPrefix, rephraseRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Text Rephraser API',
    version: '1.0.0',
    documentation: '/api-docs',
    health: '/health',
    endpoints: {
      rephrase: `${config.apiPrefix}/rephrase`,
      polish: `${config.apiPrefix}/polish`,
      shorten: `${config.apiPrefix}/shorten`,
      elaborate: `${config.apiPrefix}/elaborate`,
      batch: `${config.apiPrefix}/batch`
    }
  });
});

// 404 handler for undefined routes
app.use(notFoundHandler);

// Global error handling middleware (must be last)
app.use(errorHandler);

// TODO: Add graceful shutdown handling
// process.on('SIGTERM', () => {
//   logger.info('SIGTERM received, shutting down gracefully');
//   server.close(() => {
//     logger.info('Process terminated');
//     process.exit(0);
//   });
// });

export default app;
