import rateLimit from 'express-rate-limit';
export const aiRateLimit = rateLimit({ windowMs: 60 * 60 * 1000, limit: Number(process.env.RATE_LIMIT_REQUESTS || 20), standardHeaders: 'draft-7', legacyHeaders: false, message: { success: false, error: { code: 'RATE_LIMITED', message: 'You have reached the analysis limit for now. Please try again later.' } } });
