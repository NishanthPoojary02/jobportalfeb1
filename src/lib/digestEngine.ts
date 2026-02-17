import { jobs, type Job } from "@/data/jobs";
import {
  computeMatchScore,
  hasMeaningfulPreferences,
  loadPreferences,
  type JobTrackerPreferences,
} from "@/lib/jobPreferences";

export interface DigestEntry {
  job: Job;
  matchScore: number;
}

export interface StoredDigest {
  date: string;
  entries: { jobId: number; matchScore: number }[];
  generatedAt: string;
}

function digestKey(date: string) {
  return `jobTrackerDigest_${date}`;
}

function todayStr() {
  const d = new Date();
  return d.toISOString().slice(0, 10); // YYYY-MM-DD
}

export function getTodayDateStr() {
  return todayStr();
}

export function loadDigest(date?: string): StoredDigest | null {
  try {
    const raw = localStorage.getItem(digestKey(date ?? todayStr()));
    if (!raw) return null;
    return JSON.parse(raw) as StoredDigest;
  } catch {
    return null;
  }
}

export function hydrateDigest(stored: StoredDigest): DigestEntry[] {
  const jobMap = new Map(jobs.map((j) => [j.id, j]));
  return stored.entries
    .map((e) => {
      const job = jobMap.get(e.jobId);
      return job ? { job, matchScore: e.matchScore } : null;
    })
    .filter((x): x is DigestEntry => x !== null);
}

export function generateDigest(): {
  digest: StoredDigest;
  entries: DigestEntry[];
  isExisting: boolean;
} | null {
  const prefs = loadPreferences();
  if (!hasMeaningfulPreferences(prefs)) return null;

  const date = todayStr();

  // Return existing digest if already generated today
  const existing = loadDigest(date);
  if (existing) {
    return { digest: existing, entries: hydrateDigest(existing), isExisting: true };
  }

  // Score all jobs
  const scored: DigestEntry[] = jobs
    .map((job) => ({ job, matchScore: computeMatchScore(job, prefs) }))
    .sort((a, b) => {
      if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore;
      return a.job.postedDaysAgo - b.job.postedDaysAgo;
    })
    .slice(0, 10);

  const stored: StoredDigest = {
    date,
    entries: scored.map((e) => ({ jobId: e.job.id, matchScore: e.matchScore })),
    generatedAt: new Date().toISOString(),
  };

  localStorage.setItem(digestKey(date), JSON.stringify(stored));

  return { digest: stored, entries: scored, isExisting: false };
}

export function digestToPlainText(entries: DigestEntry[], date: string): string {
  const lines = [
    `Top 10 Jobs For You — 9AM Digest`,
    `Date: ${new Date(date).toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}`,
    ``,
  ];

  entries.forEach((e, i) => {
    lines.push(`${i + 1}. ${e.job.title} — ${e.job.company}`);
    lines.push(`   📍 ${e.job.location} · ${e.job.mode} · ${e.job.experience === "Fresher" ? "Fresher" : e.job.experience + " yrs"}`);
    lines.push(`   💰 ${e.job.salaryRange}  |  Match: ${e.matchScore}%`);
    lines.push(`   🔗 ${e.job.applyUrl}`);
    lines.push(``);
  });

  lines.push(`---`);
  lines.push(`This digest was generated based on your preferences.`);
  return lines.join("\n");
}
