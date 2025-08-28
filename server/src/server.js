import app from './app.js';
import config from './config/index.js';
import logger from './utils/logger.js';

// TODO: Add graceful shutdown handling
// TODO: Add process monitoring
// TODO: Add cluster mode for production
// TODO: Add health check monitoring

const server = app.listen(config.port, () => {
  logger.info(`🚀 Text Rephraser API server started successfully`, {
    port: config.port,
    environment: config.nodeEnv,
    timestamp: new Date().toISOString(),
    nodeVersion: process.version,
    platform: process.platform,
    memory: process.memoryUsage()
  });

  logger.info(`📚 API Documentation available at: http://localhost:${config.port}/api-docs`);
  logger.info(`🏥 Health check available at: http://localhost:${config.port}/health`);
  logger.info(`🔗 API endpoints available at: http://localhost:${config.port}/api`);
  
  if (!config.geminiApiKey) {
    logger.warn('⚠️  GEMINI_API_KEY not configured - using mock responses');
  }
});

// Handle server errors
server.on('error', (error) => {
  if (error.syscall !== 'listen') {
    throw error;
  }

  const bind = typeof config.port === 'string' ? 'Pipe ' + config.port : 'Port ' + config.port;

  switch (error.code) {
    case 'EACCES':
      logger.error(`${bind} requires elevated privileges`);
      process.exit(1);
      break;
    case 'EADDRINUSE':
      logger.error(`${bind} is already in use`);
      process.exit(1);
      break;
    default:
      throw error;
  }
});

// Graceful shutdown handling
process.on('SIGINT', () => {
  logger.info('SIGINT received, shutting down gracefully...');
  
  server.close(() => {
    logger.info('HTTP server closed');
    process.exit(0);
  });

  // Force shutdown after 10 seconds
  setTimeout(() => {
    logger.error('Could not close connections in time, forcefully shutting down');
    process.exit(1);
  }, 10000);
});

process.on('SIGTERM', () => {
  logger.info('SIGTERM received, shutting down gracefully...');
  
  server.close(() => {
    logger.info('HTTP server closed');
    process.exit(0);
  });

  // Force shutdown after 10 seconds
  setTimeout(() => {
    logger.error('Could not close connections in time, forcefully shutting down');
    process.exit(1);
  }, 10000);
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  logger.error('Uncaught Exception:', error);
  process.exit(1);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

// Export server for testing purposes
export default server;
