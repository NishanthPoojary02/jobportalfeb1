import { useMemo, useState } from "react";
import { jobs, type Job } from "@/data/jobs";
import FilterBar, { type Filters } from "@/components/FilterBar";
import JobCard from "@/components/JobCard";
import JobDetailModal from "@/components/JobDetailModal";
import { useSavedJobs } from "@/hooks/useSavedJobs";

const defaultFilters: Filters = {
  keyword: "",
  location: "all",
  mode: "all",
  experience: "all",
  source: "all",
  sort: "latest",
};

const Dashboard = () => {
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [viewJob, setViewJob] = useState<Job | null>(null);
  const { toggle, isSaved } = useSavedJobs();

  const filtered = useMemo(() => {
    let list = [...jobs];

    if (filters.keyword) {
      const kw = filters.keyword.toLowerCase();
      list = list.filter(
        (j) =>
          j.title.toLowerCase().includes(kw) ||
          j.company.toLowerCase().includes(kw),
      );
    }
    if (filters.location !== "all") list = list.filter((j) => j.location === filters.location);
    if (filters.mode !== "all") list = list.filter((j) => j.mode === filters.mode);
    if (filters.experience !== "all") list = list.filter((j) => j.experience === filters.experience);
    if (filters.source !== "all") list = list.filter((j) => j.source === filters.source);

    if (filters.sort === "latest") list.sort((a, b) => a.postedDaysAgo - b.postedDaysAgo);
    else if (filters.sort === "oldest") list.sort((a, b) => b.postedDaysAgo - a.postedDaysAgo);
    else if (filters.sort === "company") list.sort((a, b) => a.company.localeCompare(b.company));

    return list;
  }, [filters]);

  return (
    <section className="px-space-4 pt-space-5 pb-space-4">
      <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground">
        Dashboard
      </h1>
      <p className="mt-space-1 text-base text-muted-foreground">
        Your daily matched jobs appear here.
      </p>

      <div className="mt-space-3">
        <FilterBar filters={filters} onChange={setFilters} />
      </div>

      <p className="mt-space-3 text-sm text-muted-foreground">
        {filtered.length} job{filtered.length !== 1 && "s"} found
      </p>

      <div className="mt-space-2 grid gap-space-2 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            saved={isSaved(job.id)}
            onToggleSave={toggle}
            onView={setViewJob}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-space-4 flex flex-col items-center justify-center rounded-md border border-dashed py-space-5 text-center">
          <p className="text-sm text-muted-foreground">
            No jobs match your current filters. Try adjusting your criteria.
          </p>
        </div>
      )}

      <JobDetailModal job={viewJob} open={!!viewJob} onClose={() => setViewJob(null)} />
    </section>
  );
};

export default Dashboard;
