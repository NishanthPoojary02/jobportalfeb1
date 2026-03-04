export const RB_ARTIFACT_PREFIX = "rb_step_" as const;

export interface RbStepConfig {
  step: number;
  slug: string;
  title: string;
  description: string;
  prompt: string;
}

export const RB_STEPS: RbStepConfig[] = [
  {
    step: 1,
    slug: "01-problem",
    title: "Problem Framing",
    description:
      "Define the core problem the AI Resume Builder solves. Identify the target user, their pain points, and how your solution differentiates from existing tools.",
    prompt:
      "Define the problem statement for an AI Resume Builder. Include target audience, key pain points, and how AI-powered resume generation solves them better than manual tools.",
  },
  {
    step: 2,
    slug: "02-market",
    title: "Market Research",
    description:
      "Analyze competitors, market size, and positioning. Identify gaps in existing resume builders that your AI-powered approach can exploit.",
    prompt:
      "Conduct market research for an AI Resume Builder. List top 5 competitors, identify feature gaps, and define your unique value proposition with AI-driven content generation.",
  },
  {
    step: 3,
    slug: "03-architecture",
    title: "Architecture Design",
    description:
      "Design the system architecture including frontend components, state management, AI integration points, and data flow between modules.",
    prompt:
      "Design the system architecture for an AI Resume Builder. Include component hierarchy, state management strategy, AI API integration points, and data flow diagrams.",
  },
  {
    step: 4,
    slug: "04-hld",
    title: "High-Level Design",
    description:
      "Create the high-level design covering major modules: template engine, AI content generator, export system, and user profile management.",
    prompt:
      "Create a high-level design document for an AI Resume Builder covering: template engine, AI content generation module, PDF/DOCX export system, and user profile management.",
  },
  {
    step: 5,
    slug: "05-lld",
    title: "Low-Level Design",
    description:
      "Detail the low-level design for individual components, data models, API contracts, and the AI prompt engineering strategy for resume content.",
    prompt:
      "Write a low-level design for the AI Resume Builder. Define data models for resume sections, API contracts for AI generation, component props/state interfaces, and prompt templates.",
  },
  {
    step: 6,
    slug: "06-build",
    title: "Build Phase",
    description:
      "Implement the core features: resume form, AI-powered content suggestions, template rendering, and live preview functionality.",
    prompt:
      "Build the AI Resume Builder with: multi-section resume form, AI-powered bullet point suggestions, professional template rendering, and real-time preview. Use React + Tailwind CSS.",
  },
  {
    step: 7,
    slug: "07-test",
    title: "Test Phase",
    description:
      "Verify all features work correctly: form validation, AI content generation, template rendering, export functionality, and responsive design.",
    prompt:
      "Create a test checklist for the AI Resume Builder covering: form validation, AI suggestion quality, template rendering accuracy, export to PDF/DOCX, and mobile responsiveness.",
  },
  {
    step: 8,
    slug: "08-ship",
    title: "Ship Phase",
    description:
      "Deploy the AI Resume Builder. Set up hosting, configure environment variables, run final smoke tests, and prepare the submission artifacts.",
    prompt:
      "Deploy the AI Resume Builder to production. Configure Vercel hosting, set up environment variables for AI API, run smoke tests, and prepare GitHub + live URL for submission.",
  },
];

export const RB_TOTAL_STEPS = RB_STEPS.length;

/* ── Artifact persistence ── */

export function getArtifactKey(step: number): string {
  return `${RB_ARTIFACT_PREFIX}${step}_artifact`;
}

export function loadArtifact(step: number): string {
  try {
    return localStorage.getItem(getArtifactKey(step)) ?? "";
  } catch {
    return "";
  }
}

export function saveArtifact(step: number, value: string) {
  localStorage.setItem(getArtifactKey(step), value);
}

export function isStepComplete(step: number): boolean {
  return loadArtifact(step).trim().length > 0;
}

export function canAccessStep(step: number): boolean {
  if (step <= 1) return true;
  // All previous steps must have artifacts
  for (let i = 1; i < step; i++) {
    if (!isStepComplete(i)) return false;
  }
  return true;
}

export function getCompletedCount(): number {
  return RB_STEPS.filter((_, i) => isStepComplete(i + 1)).length;
}
