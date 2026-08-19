import { Router } from 'express';
import { summaryController } from '../controllers/summaryController.js';
import { aiRateLimit } from '../middleware/rateLimit.js';
export const summaryRoutes = Router();
summaryRoutes.post('/', aiRateLimit, summaryController);
