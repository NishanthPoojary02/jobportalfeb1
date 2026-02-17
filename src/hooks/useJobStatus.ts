import { useCallback, useSyncExternalStore } from "react";

export type JobStatus = "Not Applied" | "Applied" | "Rejected" | "Selected";
export const JOB_STATUSES: JobStatus[] = ["Not Applied", "Applied", "Rejected", "Selected"];

const STATUS_KEY = "jobTrackerStatus";
const LOG_KEY = "jobTrackerStatusLog";

export interface StatusLogEntry {
  jobId: number;
  status: JobStatus;
  changedAt: string; // ISO
}

// ── Storage helpers ──

function readStatuses(): Record<number, JobStatus> {
  try {
    const raw = localStorage.getItem(STATUS_KEY);
    return raw ? (JSON.parse(raw) as Record<number, JobStatus>) : {};
  } catch {
    return {};
  }
}

function writeStatuses(map: Record<number, JobStatus>) {
  localStorage.setItem(STATUS_KEY, JSON.stringify(map));
}

function readLog(): StatusLogEntry[] {
  try {
    const raw = localStorage.getItem(LOG_KEY);
    return raw ? (JSON.parse(raw) as StatusLogEntry[]) : [];
  } catch {
    return [];
  }
}

function appendLog(entry: StatusLogEntry) {
  const log = readLog();
  // Keep last 100 entries
  log.push(entry);
  if (log.length > 100) log.splice(0, log.length - 100);
  localStorage.setItem(LOG_KEY, JSON.stringify(log));
}

// ── External store for cross-component reactivity ──

let snapshot = readStatuses();
const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function getSnapshot() {
  return snapshot;
}

function notify() {
  snapshot = readStatuses();
  listeners.forEach((cb) => cb());
}

// ── Hook ──

export function useJobStatus() {
  const statuses = useSyncExternalStore(subscribe, getSnapshot);

  const getStatus = useCallback(
    (jobId: number): JobStatus => statuses[jobId] ?? "Not Applied",
    [statuses],
  );

  const setStatus = useCallback((jobId: number, status: JobStatus) => {
    const map = readStatuses();
    if (status === "Not Applied") {
      delete map[jobId];
    } else {
      map[jobId] = status;
    }
    writeStatuses(map);
    appendLog({ jobId, status, changedAt: new Date().toISOString() });
    notify();
  }, []);

  return { getStatus, setStatus };
}

export function loadStatusLog(): StatusLogEntry[] {
  return readLog();
}
