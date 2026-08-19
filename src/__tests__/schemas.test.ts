import { describe, expect, it } from 'vitest';
import { analyzeRequestSchema } from '../schemas/resumeSchemas.js';
describe('request validation', () => { it('rejects short resumes', () => expect(() => analyzeRequestSchema.parse({ resume: 'too short', tone: 'professional' })).toThrow()); it('defaults optional fields', () => expect(analyzeRequestSchema.parse({ resume: 'a'.repeat(100) }).tone).toBe('professional')); });
