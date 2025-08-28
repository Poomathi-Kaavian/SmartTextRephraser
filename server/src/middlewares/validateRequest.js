import Ajv from 'ajv';
import logger from '../utils/logger.js';

// TODO: Add custom AJV keywords for advanced validation
// TODO: Add validation error formatting for better user experience
// TODO: Add validation caching for performance

const ajv = new Ajv({
  allErrors: true,
  verbose: true,
  // TODO: Add custom formats if needed
  // formats: { ... }
});

// TODO: Add custom keywords for business logic validation
// ajv.addKeyword('customKeyword', { ... });

export const validateRequest = (schema) => {
  const validate = ajv.compile(schema);
  
  return (req, res, next) => {
    try {
      const valid = validate(req.body);
      
      if (!valid) {
        logger.warn('Validation failed', {
          url: req.url,
          method: req.method,
          errors: validate.errors
        });
        
        // TODO: Format validation errors for better user experience
        const formattedErrors = validate.errors.map(error => ({
          field: error.instancePath || error.schemaPath,
          message: error.message,
          value: error.data
        }));
        
        return res.status(400).json({
          error: 'Validation failed',
          message: 'Request body validation failed',
          details: formattedErrors
        });
      }
      
      next();
    } catch (error) {
      logger.error('Validation middleware error', { error: error.message });
      return res.status(500).json({
        error: 'Internal server error',
        message: 'Validation processing failed'
      });
    }
  };
};

// TODO: Add middleware for validating query parameters
export const validateQuery = (schema) => {
  const validate = ajv.compile(schema);
  
  return (req, res, next) => {
    try {
      const valid = validate(req.query);
      
      if (!valid) {
        logger.warn('Query validation failed', {
          url: req.url,
          method: req.method,
          errors: validate.errors
        });
        
        return res.status(400).json({
          error: 'Validation failed',
          message: 'Query parameters validation failed',
          details: validate.errors
        });
      }
      
      next();
    } catch (error) {
      logger.error('Query validation middleware error', { error: error.message });
      return res.status(500).json({
        error: 'Internal server error',
        message: 'Query validation processing failed'
      });
    }
  };
};

// TODO: Add middleware for validating URL parameters
export const validateParams = (schema) => {
  const validate = ajv.compile(schema);
  
  return (req, res, next) => {
    try {
      const valid = validate(req.params);
      
      if (!valid) {
        logger.warn('Params validation failed', {
          url: req.url,
          method: req.method,
          errors: validate.errors
        });
        
        return res.status(400).json({
          error: 'Validation failed',
          message: 'URL parameters validation failed',
          details: validate.errors
        });
      }
      
      next();
    } catch (error) {
      logger.error('Params validation middleware error', { error: error.message });
      return res.status(500).json({
        error: 'Internal server error',
        message: 'URL parameters validation processing failed'
      });
    }
  };
};
