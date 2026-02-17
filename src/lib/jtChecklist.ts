export const JT_CHECKLIST_STORAGE_KEY = "jtTestChecklist_v1" as const;

export interface JtChecklistItem {
  id: string;
  label: string;
  tooltip?: string;
}

export const JT_CHECKLIST_ITEMS: JtChecklistItem[] = [
  {
    id: "prefs-persist",
    label: "Preferences persist after refresh",
    tooltip:
      "On Settings, update your role, locations, mode, etc. Refresh the page — your inputs should still be there and match the last saved values.",
  },
  {
    id: "match-score-correct",
    label: "Match score calculates correctly",
    tooltip:
      "On Dashboard, set meaningful preferences, then verify that jobs closer to your profile have higher match % than unrelated roles.",
  },
  {
    id: "show-only-matches-toggle",
    label: '"Show only matches" toggle works',
    tooltip:
      "On Dashboard, enable 'Show only jobs above my threshold'. Only jobs at or above your threshold should be visible; disabling should restore the full list.",
  },
  {
    id: "save-job-persists",
    label: "Save job persists after refresh",
    tooltip:
      "On any job card, click Save. Refresh the page and confirm the job still appears as saved and is visible in the Saved view.",
  },
  {
    id: "apply-opens-new-tab",
    label: "Apply opens in new tab",
    tooltip:
      "On a job card or detail view, click Apply. The application URL should open in a new browser tab without navigating away from the tracker.",
  },
  {
    id: "status-persists",
    label: "Status update persists after refresh",
    tooltip:
      "Change a job's status (e.g., Applied/Rejected). Refresh the Dashboard and confirm the status remains updated for that job.",
  },
  {
    id: "status-filter-works",
    label: "Status filter works correctly",
    tooltip:
      "Use filters to show only jobs with a specific status (e.g., Applied). Only jobs with that status should be listed until the filter is cleared.",
  },
  {
    id: "digest-top-10",
    label: "Digest generates top 10 by score",
    tooltip:
      "Generate the daily digest. Confirm it contains exactly 10 jobs and that they are ordered by match score (and recency when scores tie).",
  },
  {
    id: "digest-persists",
    label: "Digest persists for the day",
    tooltip:
      "Generate the digest, then refresh and regenerate. You should get the same set for that calendar day instead of a new random list.",
  },
  {
    id: "no-console-errors",
    label: "No console errors on main pages",
    tooltip:
      "Open browser dev tools and navigate through Dashboard, Saved, Digest, Settings, and Proof. There should be no red error logs in the console.",
  },
];

export type JtChecklistState = Record<string, boolean>;

function ensureAllKeys(raw: Partial<JtChecklistState> | null): JtChecklistState {
  const base: JtChecklistState = {};
  for (const item of JT_CHECKLIST_ITEMS) {
    base[item.id] = Boolean(raw?.[item.id]);
  }
  return base;
}

export function loadChecklistState(): JtChecklistState {
  try {
    const raw = localStorage.getItem(JT_CHECKLIST_STORAGE_KEY);
    if (!raw) return ensureAllKeys(null);
    const parsed = JSON.parse(raw) as Partial<JtChecklistState>;
    return ensureAllKeys(parsed);
  } catch {
    return ensureAllKeys(null);
  }
}

export function saveChecklistState(state: JtChecklistState) {
  localStorage.setItem(JT_CHECKLIST_STORAGE_KEY, JSON.stringify(state));
}

export function getPassedCount(state: JtChecklistState): number {
  return JT_CHECKLIST_ITEMS.filter((item) => state[item.id]).length;
}

export function areAllTestsPassedFromState(state: JtChecklistState): boolean {
  return JT_CHECKLIST_ITEMS.every((item) => state[item.id]);
}

export function areAllTestsPassed(): boolean {
  const state = loadChecklistState();
  return areAllTestsPassedFromState(state);
}

export function resetChecklistState(): JtChecklistState {
  const blank: JtChecklistState = {};
  for (const item of JT_CHECKLIST_ITEMS) {
    blank[item.id] = false;
  }
  saveChecklistState(blank);
  return blank;
}

