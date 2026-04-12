import { Bookmark, BookmarkCheck, ExternalLink, Eye } from "lucide-react";
import type { Job } from "@/data/jobs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { type JobStatus, JOB_STATUSES } from "@/hooks/useJobStatus";

interface Props {
  job: Job;
  saved: boolean;
  onToggleSave: (id: number) => void;
  onView: (job: Job) => void;
  matchScore?: number;
  status: JobStatus;
  onStatusChange: (jobId: number, status: JobStatus) => void;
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

function scoreBadgeClass(score: number) {
  if (score >= 80) return "bg-success/10 text-success border-success/20";
  if (score >= 60) return "bg-warning/10 text-warning border-warning/20";
  if (score >= 40) return "bg-muted text-foreground border-muted/60";
  return "bg-muted/40 text-muted-foreground border-muted/60";
}

const statusBadgeClass: Record<JobStatus, string> = {
  "Not Applied": "bg-muted text-muted-foreground border-muted/60",
  Applied: "bg-primary/10 text-primary border-primary/20",
  Rejected: "bg-destructive/10 text-destructive border-destructive/20",
  Selected: "bg-success/10 text-success border-success/20",
};

const JobCard = ({ job, saved, onToggleSave, onView, matchScore, status, onStatusChange }: Props) => (
  <Card className="group flex flex-col justify-between transition-all duration-fast hover:border-primary/30 hover:shadow-sm">
    <CardContent className="p-space-3 space-y-3">
      {/* Header row */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-heading text-base font-semibold leading-snug text-foreground truncate">
            {job.title}
          </h3>
          <p className="text-sm text-muted-foreground">{job.company}</p>
        </div>
        <div className="flex flex-col items-end gap-1.5 shrink-0">
          <Badge variant="outline" className={`text-[11px] font-medium ${sourceBg[job.source]}`}>
            {job.source}
          </Badge>
          {typeof matchScore === "number" && (
            <Badge variant="outline" className={`text-[11px] font-medium tabular-nums ${scoreBadgeClass(matchScore)}`}>
              {matchScore}%
            </Badge>
          )}
        </div>
      </div>

      {/* Meta */}
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
        <span>{job.location} · {job.mode}</span>
        <span>{job.experience === "Fresher" ? "Fresher" : `${job.experience} yrs`}</span>
      </div>

      <p className="text-sm font-semibold text-foreground">{job.salaryRange}</p>

      <p className="text-xs text-muted-foreground">{postedLabel(job.postedDaysAgo)}</p>

      {/* Status row */}
      <div className="flex items-center gap-2 pt-0.5">
        <Badge variant="outline" className={`text-[11px] font-medium ${statusBadgeClass[status]}`}>
          {status}
        </Badge>
        <Select
          value={status}
          onValueChange={(v) => onStatusChange(job.id, v as JobStatus)}
        >
          <SelectTrigger className="h-8 w-[7.5rem] text-xs shadow-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {JOB_STATUSES.map((s) => (
              <SelectItem key={s} value={s} className="text-xs">
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 pt-1.5 border-t border-border/50">
        <Button variant="secondary" size="sm" onClick={() => onView(job)} className="flex-1">
          <Eye className="mr-1.5 h-3.5 w-3.5" /> View
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => onToggleSave(job.id)}
          className={`flex-1 ${saved ? "border-primary/40 text-primary bg-primary/5" : ""}`}
        >
          {saved ? <BookmarkCheck className="mr-1.5 h-3.5 w-3.5" /> : <Bookmark className="mr-1.5 h-3.5 w-3.5" />}
          {saved ? "Saved" : "Save"}
        </Button>
        <Button variant="default" size="sm" asChild className="flex-1">
          <a href={job.applyUrl} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="mr-1.5 h-3.5 w-3.5" /> Apply
          </a>
        </Button>
      </div>
    </CardContent>
  </Card>
);

export default JobCard;
