import { Router } from 'express';
import { analyzeController } from '../controllers/analyzeController.js';
import { aiRateLimit } from '../middleware/rateLimit.js';
export const analyzeRoutes = Router();
analyzeRoutes.post('/', aiRateLimit, analyzeController);
