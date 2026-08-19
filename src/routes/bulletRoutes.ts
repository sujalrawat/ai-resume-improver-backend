import { Router } from 'express';
import { bulletController } from '../controllers/bulletController.js';
import { aiRateLimit } from '../middleware/rateLimit.js';
export const bulletRoutes = Router();
bulletRoutes.post('/', aiRateLimit, bulletController);
