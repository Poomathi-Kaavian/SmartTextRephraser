import logger from '../utils/logger.js';
import config from '../config/index.js';

// TODO: Add more specific error types and handling
// TODO: Add error tracking integration (e.g., Sentry)
// TODO: Add rate limiting error handling
// TODO: Add validation error formatting

export const errorHandler = (err, req, res, next) => {
  // Log the error
  logger.logError(err, req);
  
  // Default error response
  let statusCode = 500;
  let message = 'Internal server error';
  let details = null;
  
  // Handle specific error types
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation error';
    details = err.details || err.message;
  } else if (err.name === 'UnauthorizedError') {
    statusCode = 401;
    message = 'Unauthorized';
  } else if (err.name === 'ForbiddenError') {
    statusCode = 403;
    message = 'Forbidden';
  } else if (err.name === 'NotFoundError') {
    statusCode = 404;
    message = 'Resource not found';
  } else if (err.name === 'ConflictError') {
    statusCode = 409;
    message = 'Conflict';
  } else if (err.name === 'RateLimitError') {
    statusCode = 429;
    message = 'Too many requests';
  } else if (err.code === 'ECONNREFUSED') {
    statusCode = 503;
    message = 'Service temporarily unavailable';
  } else if (err.code === 'ENOTFOUND') {
    statusCode = 503;
    message = 'External service unavailable';
  }
  
  // Handle Gemini API specific errors
  if (err.message && err.message.includes('Gemini API')) {
    statusCode = 502;
    message = 'AI service temporarily unavailable';
    details = 'The text processing service is currently experiencing issues. Please try again later.';
  }
  
  // Build error response
  const errorResponse = {
    error: true,
    message,
    timestamp: new Date().toISOString(),
    path: req.path,
    method: req.method
  };
  
  // Add details in development mode
  if (config.nodeEnv === 'development' && details) {
    errorResponse.details = details;
  }
  
  // Add stack trace in development mode
  if (config.nodeEnv === 'development' && err.stack) {
    errorResponse.stack = err.stack;
  }
  
  // Add request ID if available
  if (req.id) {
    errorResponse.requestId = req.id;
  }
  
  // Send error response
  res.status(statusCode).json(errorResponse);
};

// TODO: Add 404 handler for undefined routes
export const notFoundHandler = (req, res) => {
  logger.warn('Route not found', {
    url: req.url,
    method: req.method,
    ip: req.ip
  });
  
  res.status(404).json({
    error: true,
    message: 'Route not found',
    path: req.path,
    method: req.method,
    timestamp: new Date().toISOString()
  });
};

// TODO: Add async error wrapper for controllers
export const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

// TODO: Add error boundary for unhandled rejections
export const setupErrorHandling = () => {
  process.on('unhandledRejection', (reason, promise) => {
    logger.error('Unhandled Rejection', {
      reason: reason?.message || reason,
      promise: promise.toString()
    });
  });
  
  process.on('uncaughtException', (error) => {
    logger.error('Uncaught Exception', {
      message: error.message,
      stack: error.stack
    });
    
    // Gracefully shutdown the process
    process.exit(1);
  });
};
