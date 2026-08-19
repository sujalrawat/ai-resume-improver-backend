import type { RequestHandler } from 'express';
import { summaryRequestSchema } from '../schemas/resumeSchemas.js';
import { ZodError } from 'zod';
import { getAIProvider } from '../services/aiService.js';
import { AppError } from '../middleware/errorHandler.js';
export const summaryController: RequestHandler = async (req, res, next) => { try { const input = summaryRequestSchema.parse(req.body); return res.json({ success: true, data: await getAIProvider().improveSummary(input) }); } catch (error) { if (error instanceof ZodError) return next(error); return next(error instanceof Error && error.message.includes('GEMINI_API_KEY') ? new AppError(503, 'AI_NOT_CONFIGURED', 'Gemini AI is not configured. Enable Demo Mode or add a Gemini API key.') : new AppError(503, 'AI_SERVICE_ERROR', 'We could not improve that summary right now. Please try again.')); } };
