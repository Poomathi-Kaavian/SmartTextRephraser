import express from 'express';
import { validateRequest } from '../middlewares/validateRequest.js';
import {
  rephraseSchema,
  polishSchema,
  shortenSchema,
  elaborateSchema
} from '../validations/rephraseSchema.js';
import {
  rephrase,
  polish,
  shorten,
  elaborate,
  processBatch,
  healthCheck,
  getStats
} from '../controllers/rephraseController.js';

const router = express.Router();

// TODO: Add rate limiting middleware
// TODO: Add authentication middleware (if needed)
// TODO: Add request logging middleware
// TODO: Add CORS configuration for specific origins

// Health check endpoint
router.get('/health', healthCheck);

// Statistics endpoint
router.get('/stats', getStats);

// Text processing endpoints
router.post('/rephrase', validateRequest(rephraseSchema), rephrase);
router.post('/polish', validateRequest(polishSchema), polish);
router.post('/shorten', validateRequest(shortenSchema), shorten);
router.post('/elaborate', validateRequest(elaborateSchema), elaborate);

// TODO: Add batch processing endpoint with proper validation
router.post('/batch', processBatch);

// TODO: Add additional utility endpoints
// router.get('/languages', getSupportedLanguages);
// router.post('/translate', validateRequest(translateSchema), translate);
// router.get('/history/:userId', getProcessingHistory);

// TODO: Add admin endpoints (if needed)
// router.get('/admin/users', adminAuth, getUsers);
// router.get('/admin/analytics', adminAuth, getAnalytics);

export default router;
