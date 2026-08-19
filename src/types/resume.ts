export type Tone =
  | "professional"
  | "concise"
  | "confident"
  | "creative"
  | "technical";

export interface ResumeAnalysisInput {
  resume: string;
  jobDescription?: string;
  tone: Tone;
}
export interface BulletInput {
  bullet: string;
  tone: Tone;
  context?: string;
}
export interface SummaryInput {
  summary: string;
  targetRole?: string;
  tone: Tone;
}

export interface ResumeScores {
  overall: number;
  ats: number;
  content: number;
  impact: number;
  keywords: number;
}
export interface Priority {
  priority: number;
  title: string;
  description: string;
}
export interface SectionExample {
  original: string;
  improved: string;
}
export interface SectionAnalysis {
  name: string;
  score: number;
  strengths: string[];
  issues: string[];
  suggestions: string[];
  examples: SectionExample[];
}
export interface KeywordAnalysis {
  matching: string[];
  missing: string[];
  suggested: string[];
}
export interface ResumeAnalysis {
  scores: ResumeScores;
  summary: string;
  topPriorities: Priority[];
  sections: SectionAnalysis[];
  keywords: KeywordAnalysis;
  warnings: string[];
  demoMode?: boolean;
}
export interface BulletImprovement {
  original: string;
  improved: string;
  reasoning: string[];
  missingInformation: string[];
  demoMode?: boolean;
}
export interface SummaryImprovement {
  improved: string;
  shortVersion: string;
  detailedVersion: string;
  demoMode?: boolean;
}

export interface AIProvider {
  analyzeResume(input: ResumeAnalysisInput): Promise<ResumeAnalysis>;
  improveBullet(input: BulletInput): Promise<BulletImprovement>;
  improveSummary(input: SummaryInput): Promise<SummaryImprovement>;
}
