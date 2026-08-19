import type {
  AIProvider,
  ResumeAnalysisInput,
  ResumeAnalysis,
  BulletInput,
  BulletImprovement,
  SummaryInput,
  SummaryImprovement,
} from "../types/resume.js";

const baseSections = (resume: string) => {
  const hasProjects = /project/i.test(resume);
  return [
    {
      name: "Professional Summary",
      score: 74,
      strengths: [
        "The profile is easy to scan.",
        "The candidate direction is identifiable.",
      ],
      issues: [
        "The value proposition could be more specific to the target role.",
      ],
      suggestions: [
        "Lead with role-specific strengths and the tools used.",
        "Keep the summary focused on evidence from the resume.",
      ],
      examples: [],
    },
    {
      name: "Work Experience",
      score: 68,
      strengths: [
        "Experience entries provide a foundation for impact-focused editing.",
      ],
      issues: ["Several bullets describe responsibilities without outcomes."],
      suggestions: [
        "Start bullets with precise action verbs.",
        "Add measurable results where the resume has supporting evidence.",
      ],
      examples: [
        {
          original: "Created dashboards for the company.",
          improved:
            "Built dashboards for the company, with room to add the reporting workflow, tools, and measurable result if available.",
        },
      ],
    },
    {
      name: "Skills",
      score: 87,
      strengths: ["Technical skills are clearly grouped."],
      issues: [
        "Skills should mirror the strongest evidence in experience and projects.",
      ],
      suggestions: [
        "Prioritize skills that match the target role and appear in the resume body.",
      ],
      examples: [],
    },
    {
      name: hasProjects ? "Projects" : "Education",
      score: 76,
      strengths: ["This section adds useful context to the profile."],
      issues: ["Descriptions can better connect work to outcomes."],
      suggestions: [
        "Use one concise result-oriented sentence for each relevant entry.",
      ],
      examples: [],
    },
  ];
};

export class DemoProvider implements AIProvider {
  async analyzeResume(input: ResumeAnalysisInput): Promise<ResumeAnalysis> {
    const hasJob = Boolean(input.jobDescription?.trim());
    return {
      demoMode: true,
      scores: {
        overall: 78,
        ats: hasJob ? 82 : 75,
        content: 76,
        impact: 69,
        keywords: hasJob ? 84 : 71,
      },
      summary: hasJob
        ? "Your resume has a solid foundation and relevant skills. The biggest opportunity is to make experience bullets more outcome-oriented and align terminology with the target role without adding claims you cannot support."
        : "Your resume has a clear foundation. Strengthen the professional summary and turn responsibility-based bullets into concise evidence of what you built, improved, or supported.",
      topPriorities: [
        {
          priority: 1,
          title: "Strengthen achievement statements",
          description:
            "Add outcomes or scope to experience bullets when those details are available.",
        },
        {
          priority: 2,
          title: hasJob
            ? "Improve job-specific alignment"
            : "Clarify your target role",
          description: hasJob
            ? "Use relevant terms from the job description only where they accurately describe your experience."
            : "Add a target job description to get more precise keyword guidance.",
        },
        {
          priority: 3,
          title: "Sharpen the professional summary",
          description:
            "Lead with your role, strongest capabilities, and the type of work you want to do next.",
        },
      ],
      sections: baseSections(input.resume),
      keywords: {
        matching: hasJob
          ? ["communication", "analysis", "problem solving"]
          : [],
        missing: hasJob
          ? ["Add only role-specific terms supported by your experience"]
          : [],
        suggested: hasJob
          ? ["data analysis", "stakeholder communication", "reporting"]
          : ["Target role terminology"],
      },
      warnings: [
        "AI-generated heuristic scores are directional and are not a guarantee of ATS acceptance.",
        "Add measurable outcomes only when you can verify them from your experience.",
      ],
    };
  }
  async improveBullet(input: BulletInput): Promise<BulletImprovement> {
    return {
      demoMode: true,
      original: input.bullet,
      improved: `Developed ${input.bullet.replace(/^(created|worked on|helped with|responsible for)\s*/i, "").replace(/[.]$/, "")}, using a clear action and context${input.context ? ` relevant to ${input.context}` : ""}.`,
      reasoning: [
        "Uses a stronger opening action.",
        "Preserves the original meaning instead of adding unsupported claims.",
        "Keeps room for a verified outcome or metric.",
      ],
      missingInformation: [
        "Consider adding the tool used, scope, or measurable result if available.",
      ],
    };
  }
  async improveSummary(input: SummaryInput): Promise<SummaryImprovement> {
    const base = input.summary.trim();
    return {
      demoMode: true,
      improved: `${base} Focused on clear, evidence-based contributions${input.targetRole ? ` relevant to ${input.targetRole}` : ""}.`,
      shortVersion: base.length > 180 ? `${base.slice(0, 177)}...` : base,
      detailedVersion: `${base} Highlight your strongest capabilities, the work you have actually completed, and the role direction you are pursuing. Add measurable evidence only when you can support it.`,
    };
  }
}
