import { useMemo, useState } from "react";
import { jobs, type Job } from "@/data/jobs";
import FilterBar, { type Filters } from "@/components/FilterBar";
import JobCard from "@/components/JobCard";
import JobDetailModal from "@/components/JobDetailModal";
import { useSavedJobs } from "@/hooks/useSavedJobs";
import { useJobStatus } from "@/hooks/useJobStatus";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Alert } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import {
  computeMatchScore,
  hasMeaningfulPreferences,
  loadPreferences,
  type JobTrackerPreferences,
} from "@/lib/jobPreferences";
import type { JobStatus } from "@/hooks/useJobStatus";

const defaultFilters: Filters = {
  keyword: "",
  location: "all",
  mode: "all",
  experience: "all",
  source: "all",
  sort: "latest",
  status: "all",
};

function parseSalaryToNumber(s: string): number | null {
  const raw = s.toLowerCase();
  const nums = [...raw.matchAll(/(\d+(?:\.\d+)?)(\s*)?(k)?/g)].map((m) => ({
    n: Number(m[1]),
    k: Boolean(m[3]),
  }));
  if (nums.length === 0) return null;
  const maxToken = nums.reduce((a, b) => (b.n > a.n ? b : a));
  let value = maxToken.n;
  if (maxToken.k) value *= 1000;
  if (raw.includes("lpa")) value *= 100000;
  if (raw.includes("month")) value *= 12;
  return Number.isFinite(value) ? value : null;
}

const Dashboard = () => {
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [viewJob, setViewJob] = useState<Job | null>(null);
  const { toggle, isSaved } = useSavedJobs();
  const { getStatus, setStatus } = useJobStatus();
  const { toast } = useToast();
  const [showOnlyMatches, setShowOnlyMatches] = useState(false);

  const prefs = useMemo<JobTrackerPreferences | null>(() => loadPreferences(), []);
  const prefsReady = hasMeaningfulPreferences(prefs);

  const scoredJobs = useMemo(() => {
    return jobs.map((job) => ({
      job,
      matchScore: computeMatchScore(job, prefs),
    }));
  }, [prefs]);

  const handleStatusChange = (jobId: number, status: JobStatus) => {
    setStatus(jobId, status);
    if (status !== "Not Applied") {
      toast({ title: `Status updated: ${status}` });
    }
  };

  const filtered = useMemo(() => {
    let list = [...scoredJobs];

    if (filters.keyword) {
      const kw = filters.keyword.toLowerCase();
      list = list.filter(
        ({ job }) =>
          job.title.toLowerCase().includes(kw) ||
          job.company.toLowerCase().includes(kw) ||
          job.description.toLowerCase().includes(kw),
      );
    }
    if (filters.location !== "all") list = list.filter(({ job }) => job.location === filters.location);
    if (filters.mode !== "all") list = list.filter(({ job }) => job.mode === filters.mode);
    if (filters.experience !== "all") list = list.filter(({ job }) => job.experience === filters.experience);
    if (filters.source !== "all") list = list.filter(({ job }) => job.source === filters.source);

    if (filters.status !== "all") {
      list = list.filter(({ job }) => getStatus(job.id) === filters.status);
    }

    if (showOnlyMatches && prefs && typeof prefs.minMatchScore === "number") {
      list = list.filter(({ matchScore }) => matchScore >= prefs.minMatchScore);
    }

    if (filters.sort === "latest") list.sort((a, b) => a.job.postedDaysAgo - b.job.postedDaysAgo);
    else if (filters.sort === "match") list.sort((a, b) => b.matchScore - a.matchScore);
    else if (filters.sort === "salary")
      list.sort((a, b) => {
        const an = parseSalaryToNumber(a.job.salaryRange) ?? -1;
        const bn = parseSalaryToNumber(b.job.salaryRange) ?? -1;
        return bn - an;
      });

    return list;
  }, [filters, scoredJobs, showOnlyMatches, prefs, getStatus]);

  return (
    <section className="px-space-4 pt-space-5 pb-space-4">
      <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground">
        Dashboard
      </h1>
      <p className="mt-space-1 text-base text-muted-foreground">
        Your daily matched jobs appear here.
      </p>

      {!prefsReady && (
        <div className="mt-space-3 max-w-3xl">
          <Alert>
            <span className="text-sm text-muted-foreground">
              Set your preferences to activate intelligent matching.
            </span>
          </Alert>
        </div>
      )}

      <div className="mt-space-3">
        <FilterBar filters={filters} onChange={setFilters} />
      </div>

      <div className="mt-space-3 flex items-center gap-3">
        <Switch
          checked={showOnlyMatches}
          onCheckedChange={setShowOnlyMatches}
          disabled={!prefsReady}
          aria-label="Show only jobs above my threshold"
        />
        <Label className={!prefsReady ? "text-muted-foreground" : ""}>
          Show only jobs above my threshold
        </Label>
        {prefsReady && prefs && (
          <span className="text-xs text-muted-foreground">
            Threshold: {prefs.minMatchScore}
          </span>
        )}
      </div>

      <p className="mt-space-3 text-sm text-muted-foreground">
        {filtered.length} job{filtered.length !== 1 && "s"} found
      </p>

      <div className="mt-space-2 grid gap-space-2 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map(({ job, matchScore }) => (
          <JobCard
            key={job.id}
            job={job}
            saved={isSaved(job.id)}
            onToggleSave={toggle}
            onView={setViewJob}
            matchScore={matchScore}
            status={getStatus(job.id)}
            onStatusChange={handleStatusChange}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-space-4 flex flex-col items-center justify-center rounded-md border border-dashed py-space-5 text-center">
          <p className="text-sm text-muted-foreground">
            {showOnlyMatches && prefsReady
              ? "No roles match your criteria. Adjust filters or lower threshold."
              : "No jobs match your current filters. Try adjusting your criteria."}
          </p>
        </div>
      )}

      <JobDetailModal job={viewJob} open={!!viewJob} onClose={() => setViewJob(null)} />
    </section>
  );
};

export default Dashboard;
