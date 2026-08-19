import { z } from "zod";
import type {
  ResumeAnalysis,
  BulletImprovement,
  SummaryImprovement,
} from "../types/resume.js";

const envNumber = (key: string, fallback: number) => {
  const value = Number(process.env[key]);
  return Number.isFinite(value) && value > 0 ? value : fallback;
};

export const toneSchema = z.enum([
  "professional",
  "concise",
  "confident",
  "creative",
  "technical",
]);
export const analyzeRequestSchema = z.object({
  resume: z
    .string()
    .trim()
    .min(80, "Please provide at least 80 characters of resume content.")
    .max(envNumber("MAX_RESUME_LENGTH", 18000)),
  jobDescription: z
    .string()
    .trim()
    .max(envNumber("MAX_JOB_DESCRIPTION_LENGTH", 12000))
    .optional()
    .default(""),
  tone: toneSchema.default("professional"),
});
export const bulletRequestSchema = z.object({
  bullet: z
    .string()
    .trim()
    .min(10, "Please provide a complete bullet point.")
    .max(envNumber("MAX_BULLET_LENGTH", 1200)),
  tone: toneSchema.default("professional"),
  context: z.string().trim().max(240).optional().default(""),
});
export const summaryRequestSchema = z.object({
  summary: z
    .string()
    .trim()
    .min(20, "Please provide a summary to improve.")
    .max(envNumber("MAX_SUMMARY_LENGTH", 4000)),
  targetRole: z.string().trim().max(160).optional().default(""),
  tone: toneSchema.default("professional"),
});

const score = z.number().int().min(0).max(100);
const cleanList = z.array(z.string().trim().min(1)).max(20);
export const analysisResponseSchema = z.object({
  scores: z.object({
    overall: score,
    ats: score,
    content: score,
    impact: score,
    keywords: score,
  }),
  summary: z.string().trim().min(1).max(2000),
  topPriorities: z
    .array(
      z.object({
        priority: z.number().int().min(1).max(5),
        title: z.string().trim().min(1),
        description: z.string().trim().min(1),
      }),
    )
    .max(5),
  sections: z
    .array(
      z.object({
        name: z.string().trim().min(1),
        score,
        strengths: cleanList,
        issues: cleanList,
        suggestions: cleanList,
        examples: z
          .array(z.object({ original: z.string(), improved: z.string() }))
          .max(5),
      }),
    )
    .max(12),
  keywords: z.object({
    matching: cleanList,
    missing: cleanList,
    suggested: cleanList,
  }),
  warnings: cleanList,
  demoMode: z.boolean().optional(),
});
export const bulletResponseSchema = z.object({
  original: z.string(),
  improved: z.string().min(1),
  reasoning: cleanList,
  missingInformation: cleanList,
  demoMode: z.boolean().optional(),
});
export const summaryResponseSchema = z.object({
  improved: z.string().min(1),
  shortVersion: z.string().min(1),
  detailedVersion: z.string().min(1),
  demoMode: z.boolean().optional(),
});

export function validateAnalysis(value: unknown): ResumeAnalysis {
  return analysisResponseSchema.parse(value) as ResumeAnalysis;
}
export function validateBullet(value: unknown): BulletImprovement {
  return bulletResponseSchema.parse(value) as BulletImprovement;
}
export function validateSummary(value: unknown): SummaryImprovement {
  return summaryResponseSchema.parse(value) as SummaryImprovement;
}
