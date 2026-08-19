import type { RequestHandler } from "express";
import { analyzeRequestSchema } from "../schemas/resumeSchemas.js";
import { ZodError } from "zod";
import { getAIProvider } from "../services/aiService.js";
import { AppError } from "../middleware/errorHandler.js";
export const analyzeController: RequestHandler = async (req, res, next) => {
  try {
    const input = analyzeRequestSchema.parse(req.body);
    // console.log(input);
    const data = await getAIProvider().analyzeResume(input);
    console.log(data);
    console.log(data);
    return res.json({ success: true, data });
  } catch (error) {
    if (error instanceof ZodError) return next(error);
    return next(
      error instanceof Error && error.message.includes("GEMINI_API_KEY")
        ? new AppError(
            503,
            "AI_NOT_CONFIGURED",
            "Gemini AI is not configured. Enable Demo Mode or add a Gemini API key.",
          )
        : new AppError(
            503,
            "AI_SERVICE_ERROR",
            "We could not analyze the resume right now. Please try again.",
          ),
    );
  }
};
