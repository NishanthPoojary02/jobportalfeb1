import { Bookmark, BookmarkCheck, ExternalLink, Eye } from "lucide-react";
import type { Job } from "@/data/jobs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface Props {
  job: Job;
  saved: boolean;
  onToggleSave: (id: number) => void;
  onView: (job: Job) => void;
}

function postedLabel(days: number) {
  if (days === 0) return "Today";
  if (days === 1) return "1 day ago";
  return `${days} days ago`;
}

const sourceBg: Record<Job["source"], string> = {
  LinkedIn: "bg-primary/10 text-primary border-primary/20",
  Naukri: "bg-success/10 text-success border-success/20",
  Indeed: "bg-warning/10 text-warning border-warning/20",
};

const JobCard = ({ job, saved, onToggleSave, onView }: Props) => (
  <Card className="flex flex-col justify-between transition-all duration-fast hover:border-primary/30">
    <CardContent className="p-space-3 space-y-3">
      {/* Header row */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-heading text-lg font-semibold leading-snug text-foreground truncate">
            {job.title}
          </h3>
          <p className="text-sm text-muted-foreground">{job.company}</p>
        </div>
        <Badge variant="outline" className={`shrink-0 text-[11px] ${sourceBg[job.source]}`}>
          {job.source}
        </Badge>
      </div>

      {/* Meta */}
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
        <span>{job.location} · {job.mode}</span>
        <span>{job.experience === "Fresher" ? "Fresher" : `${job.experience} yrs`}</span>
      </div>

      <p className="text-sm font-medium text-foreground">{job.salaryRange}</p>

      <p className="text-xs text-muted-foreground">{postedLabel(job.postedDaysAgo)}</p>

      {/* Actions */}
      <div className="flex items-center gap-2 pt-1">
        <Button variant="secondary" size="sm" onClick={() => onView(job)}>
          <Eye className="mr-1 h-3.5 w-3.5" /> View
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => onToggleSave(job.id)}
          className={saved ? "border-primary/40 text-primary" : ""}
        >
          {saved ? <BookmarkCheck className="mr-1 h-3.5 w-3.5" /> : <Bookmark className="mr-1 h-3.5 w-3.5" />}
          {saved ? "Saved" : "Save"}
        </Button>
        <Button variant="secondary" size="sm" asChild>
          <a href={job.applyUrl} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="mr-1 h-3.5 w-3.5" /> Apply
          </a>
        </Button>
      </div>
    </CardContent>
  </Card>
);

export default JobCard;
