import { useState } from "react";
import { Bookmark } from "lucide-react";
import { jobs, type Job } from "@/data/jobs";
import JobCard from "@/components/JobCard";
import JobDetailModal from "@/components/JobDetailModal";
import { useSavedJobs } from "@/hooks/useSavedJobs";
import { useJobStatus } from "@/hooks/useJobStatus";
import { useToast } from "@/hooks/use-toast";
import type { JobStatus } from "@/hooks/useJobStatus";

const Saved = () => {
  const { savedIds, toggle, isSaved } = useSavedJobs();
  const { getStatus, setStatus } = useJobStatus();
  const { toast } = useToast();
  const [viewJob, setViewJob] = useState<Job | null>(null);

  const savedJobs = jobs.filter((j) => savedIds.includes(j.id));

  const handleStatusChange = (jobId: number, status: JobStatus) => {
    setStatus(jobId, status);
    if (status !== "Not Applied") {
      toast({ title: `Status updated: ${status}` });
    }
  };

  return (
    <section className="px-space-4 pt-space-5 pb-space-4">
      <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground">
        Saved Jobs
      </h1>
      <p className="mt-space-1 text-base text-muted-foreground">
        Jobs you've bookmarked for later review.
      </p>

      {savedJobs.length > 0 ? (
        <>
          <p className="mt-space-3 text-sm text-muted-foreground">
            {savedJobs.length} saved job{savedJobs.length !== 1 && "s"}
          </p>
          <div className="mt-space-2 grid gap-space-2 sm:grid-cols-2 lg:grid-cols-3">
            {savedJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                saved={isSaved(job.id)}
                onToggleSave={toggle}
                onView={setViewJob}
                status={getStatus(job.id)}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        </>
      ) : (
        <div className="mt-space-4 flex flex-col items-center justify-center rounded-md border border-dashed py-space-5 text-center">
          <Bookmark className="h-10 w-10 text-muted-foreground/40" />
          <p className="mt-space-2 text-sm text-muted-foreground">
            No saved jobs yet. Browse the dashboard and bookmark roles that interest you.
          </p>
        </div>
      )}

      <JobDetailModal job={viewJob} open={!!viewJob} onClose={() => setViewJob(null)} />
    </section>
  );
};

export default Saved;
