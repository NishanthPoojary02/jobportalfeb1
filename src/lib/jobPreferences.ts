import type { Job } from "@/data/jobs";

export const JOB_PREFS_STORAGE_KEY = "jobTrackerPreferences" as const;
export const DEFAULT_MIN_MATCH_SCORE = 40;

export type PreferredMode = Job["mode"];
export type ExperienceLevel = Job["experience"];

export interface JobTrackerPreferences {
  roleKeywords: string;
  preferredLocations: string[];
  preferredMode: PreferredMode[];
  experienceLevel: ExperienceLevel | "";
  skills: string;
  minMatchScore: number; // 0-100
}

export const defaultPreferences: JobTrackerPreferences = {
  roleKeywords: "",
  preferredLocations: [],
  preferredMode: [],
  experienceLevel: "",
  skills: "",
  minMatchScore: DEFAULT_MIN_MATCH_SCORE,
};

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

export function loadPreferences(): JobTrackerPreferences | null {
  try {
    const raw = localStorage.getItem(JOB_PREFS_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<JobTrackerPreferences>;

    return {
      roleKeywords: typeof parsed.roleKeywords === "string" ? parsed.roleKeywords : "",
      preferredLocations: Array.isArray(parsed.preferredLocations)
        ? parsed.preferredLocations.filter((x): x is string => typeof x === "string")
        : [],
      preferredMode: Array.isArray(parsed.preferredMode)
        ? parsed.preferredMode.filter((x): x is PreferredMode => x === "Remote" || x === "Hybrid" || x === "Onsite")
        : [],
      experienceLevel:
        parsed.experienceLevel === "Fresher" ||
        parsed.experienceLevel === "0-1" ||
        parsed.experienceLevel === "1-3" ||
        parsed.experienceLevel === "3-5"
          ? parsed.experienceLevel
          : "",
      skills: typeof parsed.skills === "string" ? parsed.skills : "",
      minMatchScore:
        typeof parsed.minMatchScore === "number" && Number.isFinite(parsed.minMatchScore)
          ? clamp(Math.round(parsed.minMatchScore), 0, 100)
          : DEFAULT_MIN_MATCH_SCORE,
    };
  } catch {
    return null;
  }
}

export function savePreferences(prefs: JobTrackerPreferences) {
  localStorage.setItem(JOB_PREFS_STORAGE_KEY, JSON.stringify(prefs));
}

export function hasMeaningfulPreferences(prefs: JobTrackerPreferences | null): boolean {
  if (!prefs) return false;
  return (
    prefs.roleKeywords.trim().length > 0 ||
    prefs.skills.trim().length > 0 ||
    prefs.preferredLocations.length > 0 ||
    prefs.preferredMode.length > 0 ||
    prefs.experienceLevel !== ""
  );
}

function splitCsv(input: string): string[] {
  return input
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function normalize(s: string) {
  return s.trim().toLowerCase();
}

export function computeMatchScore(job: Job, prefs: JobTrackerPreferences | null): number {
  if (!prefs) return 0;

  const roleKeywords = splitCsv(prefs.roleKeywords).map(normalize);
  const userSkills = splitCsv(prefs.skills).map(normalize);

  const title = job.title.toLowerCase();
  const description = job.description.toLowerCase();

  let score = 0;

  // +25 if any roleKeyword appears in job.title (case-insensitive)
  if (roleKeywords.length > 0 && roleKeywords.some((kw) => title.includes(kw))) score += 25;

  // +15 if any roleKeyword appears in job.description
  if (roleKeywords.length > 0 && roleKeywords.some((kw) => description.includes(kw))) score += 15;

  // +15 if job.location matches preferredLocations
  if (prefs.preferredLocations.length > 0 && prefs.preferredLocations.includes(job.location)) score += 15;

  // +10 if job.mode matches preferredMode
  if (prefs.preferredMode.length > 0 && prefs.preferredMode.includes(job.mode)) score += 10;

  // +10 if job.experience matches experienceLevel
  if (prefs.experienceLevel && job.experience === prefs.experienceLevel) score += 10;

  // +15 if overlap between job.skills and user.skills (any match)
  if (userSkills.length > 0) {
    const jobSkills = job.skills.map(normalize);
    if (jobSkills.some((s) => userSkills.includes(s))) score += 15;
  }

  // +5 if postedDaysAgo <= 2
  if (job.postedDaysAgo <= 2) score += 5;

  // +5 if source is LinkedIn
  if (job.source === "LinkedIn") score += 5;

  // Cap score at 100.
  return Math.min(100, score);
}

