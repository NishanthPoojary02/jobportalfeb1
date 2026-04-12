import { Bookmark, BookmarkCheck, ExternalLink, Eye, MapPin, Clock, Briefcase, IndianRupee } from "lucide-react";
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
  return `${days}d ago`;
}

const sourceBg: Record<Job["source"], string> = {
  LinkedIn: "bg-primary/10 text-primary border-primary/20",
  Naukri: "bg-success/10 text-success border-success/20",
  Indeed: "bg-warning/10 text-warning border-warning/20",
};

function scoreBadgeClass(score: number) {
  if (score >= 80) return "bg-success/15 text-success border-success/30 font-semibold";
  if (score >= 60) return "bg-warning/15 text-warning border-warning/30 font-semibold";
  if (score >= 40) return "bg-muted text-foreground border-border";
  return "bg-muted/40 text-muted-foreground border-border";
}

function scoreRingColor(score: number) {
  if (score >= 80) return "stroke-success";
  if (score >= 60) return "stroke-warning";
  if (score >= 40) return "stroke-foreground/40";
  return "stroke-muted-foreground/30";
}

const statusBadgeClass: Record<JobStatus, string> = {
  "Not Applied": "bg-muted text-muted-foreground border-border",
  Applied: "bg-primary/10 text-primary border-primary/20",
  Rejected: "bg-destructive/10 text-destructive border-destructive/20",
  Selected: "bg-success/10 text-success border-success/20",
};

function ScoreRing({ score }: { score: number }) {
  const r = 16;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  return (
    <div className="relative flex items-center justify-center w-11 h-11 shrink-0">
      <svg width="44" height="44" className="rotate-[-90deg]">
        <circle cx="22" cy="22" r={r} fill="none" strokeWidth="3" className="stroke-border" />
        <circle
          cx="22" cy="22" r={r} fill="none" strokeWidth="3"
          strokeDasharray={circ} strokeDashoffset={offset}
          strokeLinecap="round"
          className={`${scoreRingColor(score)} transition-all duration-normal`}
        />
      </svg>
      <span className="absolute text-[11px] font-bold tabular-nums text-foreground">{score}%</span>
    </div>
  );
}

const JobCard = ({ job, saved, onToggleSave, onView, matchScore, status, onStatusChange }: Props) => (
  <Card className="group flex flex-col justify-between transition-all duration-normal hover:border-primary/30 hover:shadow-md">
    <CardContent className="p-0">
      {/* Top section */}
      <div className="p-space-2 pb-0 space-y-3">
        {/* Header */}
        <div className="flex items-start gap-3">
          {typeof matchScore === "number" && <ScoreRing score={matchScore} />}
          <div className="min-w-0 flex-1">
            <h3 className="font-heading text-[15px] font-semibold leading-snug text-foreground line-clamp-2">
              {job.title}
            </h3>
            <p className="text-sm text-muted-foreground mt-0.5">{job.company}</p>
          </div>
          <Badge variant="outline" className={`text-[10px] tracking-wide uppercase font-semibold shrink-0 ${sourceBg[job.source]}`}>
            {job.source}
          </Badge>
        </div>

        {/* Meta pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-sm bg-muted/60 px-2 py-0.5 text-[11px] text-muted-foreground">
            <MapPin className="h-3 w-3" /> {job.location} · {job.mode}
          </span>
          <span className="inline-flex items-center gap-1 rounded-sm bg-muted/60 px-2 py-0.5 text-[11px] text-muted-foreground">
            <Briefcase className="h-3 w-3" /> {job.experience === "Fresher" ? "Fresher" : `${job.experience} yrs`}
          </span>
          <span className="inline-flex items-center gap-1 rounded-sm bg-muted/60 px-2 py-0.5 text-[11px] text-muted-foreground">
            <Clock className="h-3 w-3" /> {postedLabel(job.postedDaysAgo)}
          </span>
        </div>

        {/* Salary */}
        <div className="flex items-center gap-1.5">
          <IndianRupee className="h-3.5 w-3.5 text-foreground/70" />
          <span className="text-sm font-semibold text-foreground">{job.salaryRange}</span>
        </div>

        {/* Status row */}
        <div className="flex items-center gap-2">
          <Badge variant="outline" className={`text-[10px] uppercase tracking-wide ${statusBadgeClass[status]}`}>
            {status}
          </Badge>
          <Select value={status} onValueChange={(v) => onStatusChange(job.id, v as JobStatus)}>
            <SelectTrigger className="h-7 w-[7rem] text-[11px] shadow-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {JOB_STATUSES.map((s) => (
                <SelectItem key={s} value={s} className="text-xs">{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Actions bar */}
      <div className="flex items-center gap-1.5 px-space-2 py-2.5 mt-3 border-t border-border/60 bg-muted/20">
        <Button variant="ghost" size="sm" onClick={() => onView(job)} className="flex-1 h-8 text-[12px] hover:bg-accent">
          <Eye className="mr-1 h-3.5 w-3.5" /> View
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onToggleSave(job.id)}
          className={`flex-1 h-8 text-[12px] hover:bg-accent ${saved ? "text-primary" : ""}`}
        >
          {saved ? <BookmarkCheck className="mr-1 h-3.5 w-3.5" /> : <Bookmark className="mr-1 h-3.5 w-3.5" />}
          {saved ? "Saved" : "Save"}
        </Button>
        <Button variant="default" size="sm" asChild className="flex-1 h-8 text-[12px]">
          <a href={job.applyUrl} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="mr-1 h-3.5 w-3.5" /> Apply
          </a>
        </Button>
      </div>
    </CardContent>
  </Card>
);

export default JobCard;
