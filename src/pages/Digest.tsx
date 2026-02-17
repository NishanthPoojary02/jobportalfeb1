import { useMemo, useState } from "react";
import { Mail, Copy, Check, Sparkles, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { hasMeaningfulPreferences, loadPreferences } from "@/lib/jobPreferences";
import {
  generateDigest,
  hydrateDigest,
  loadDigest,
  getTodayDateStr,
  digestToPlainText,
  type DigestEntry,
} from "@/lib/digestEngine";
import { loadStatusLog, type StatusLogEntry } from "@/hooks/useJobStatus";
import { jobs } from "@/data/jobs";

function scoreBadgeClass(score: number) {
  if (score >= 80) return "bg-success/10 text-success border-success/20";
  if (score >= 60) return "bg-warning/10 text-warning border-warning/20";
  if (score >= 40) return "bg-muted text-foreground border-muted/60";
  return "bg-muted/40 text-muted-foreground border-muted/60";
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

const Digest = () => {
  const { toast } = useToast();
  const prefs = loadPreferences();
  const prefsReady = hasMeaningfulPreferences(prefs);
  const [copied, setCopied] = useState(false);

  const jobMap = useMemo(() => new Map(jobs.map((j) => [j.id, j])), []);

  const recentStatusUpdates = useMemo(() => {
    const log = loadStatusLog();
    // Show last 10, newest first, exclude "Not Applied"
    return log
      .filter((e) => e.status !== "Not Applied")
      .slice(-10)
      .reverse()
      .map((entry) => ({
        ...entry,
        jobTitle: jobMap.get(entry.jobId)?.title ?? `Job #${entry.jobId}`,
        company: jobMap.get(entry.jobId)?.company ?? "",
      }));
  }, [jobMap]);

  // Try loading existing digest on mount
  const existingStored = loadDigest(getTodayDateStr());
  const [entries, setEntries] = useState<DigestEntry[]>(
    existingStored ? hydrateDigest(existingStored) : []
  );
  const [digestDate, setDigestDate] = useState(existingStored?.date ?? "");
  const [generated, setGenerated] = useState(!!existingStored);

  const handleGenerate = () => {
    const result = generateDigest();
    if (!result) return;
    setEntries(result.entries);
    setDigestDate(result.digest.date);
    setGenerated(true);

    toast({
      title: result.isExisting ? "Digest loaded" : "Digest generated",
      description: result.isExisting
        ? "Today's digest was already generated — loaded from storage."
        : "Your top 10 matched jobs are ready.",
    });
  };

  const handleCopy = async () => {
    const text = digestToPlainText(entries, digestDate);
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({ title: "Copied", description: "Digest copied to clipboard." });
  };

  const handleEmailDraft = () => {
    const text = digestToPlainText(entries, digestDate);
    const subject = encodeURIComponent("My 9AM Job Digest");
    const body = encodeURIComponent(text);
    window.open(`mailto:?subject=${subject}&body=${body}`, "_self");
  };

  // ── No preferences state ──
  if (!prefsReady) {
    return (
      <section className="px-space-4 pt-space-5 pb-space-4">
        <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground">
          Daily Digest
        </h1>
        <p className="mt-space-1 text-base text-muted-foreground">
          Your curated job summary, delivered every morning at 9AM.
        </p>
        <div className="mt-space-4 flex flex-col items-center justify-center rounded-md border border-dashed py-space-5 text-center">
          <Mail className="h-10 w-10 text-muted-foreground/40" />
          <p className="mt-space-2 text-sm text-muted-foreground">
            Set preferences to generate a personalized digest.
          </p>
        </div>
      </section>
    );
  }

  // ── Not yet generated ──
  if (!generated) {
    return (
      <section className="px-space-4 pt-space-5 pb-space-4">
        <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground">
          Daily Digest
        </h1>
        <p className="mt-space-1 text-base text-muted-foreground">
          Your curated job summary, delivered every morning at 9AM.
        </p>

        <div className="mt-space-4 flex flex-col items-center justify-center rounded-md border border-dashed py-space-5 text-center">
          <Sparkles className="h-10 w-10 text-primary/40" />
          <p className="mt-space-2 text-sm text-muted-foreground">
            Ready to generate today's digest based on your preferences.
          </p>
          <Button className="mt-space-3" onClick={handleGenerate}>
            Generate Today's 9AM Digest (Simulated)
          </Button>
        </div>

        <p className="mt-space-3 text-center text-xs text-muted-foreground/60">
          Demo Mode: Daily 9AM trigger simulated manually.
        </p>
      </section>
    );
  }

  // ── No matches ──
  if (entries.length === 0) {
    return (
      <section className="px-space-4 pt-space-5 pb-space-4">
        <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground">
          Daily Digest
        </h1>
        <div className="mt-space-4 flex flex-col items-center justify-center rounded-md border border-dashed py-space-5 text-center">
          <Mail className="h-10 w-10 text-muted-foreground/40" />
          <p className="mt-space-2 text-sm text-muted-foreground">
            No matching roles today. Check again tomorrow.
          </p>
        </div>
      </section>
    );
  }

  // ── Digest rendered ──
  return (
    <section className="px-space-4 pt-space-5 pb-space-4">
      <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground">
        Daily Digest
      </h1>
      <p className="mt-space-1 text-base text-muted-foreground">
        Your curated job summary, delivered every morning at 9AM.
      </p>

      {/* Email-style newsletter card */}
      <Card className="mt-space-3 max-w-3xl mx-auto">
        <CardContent className="p-space-4">
          {/* Header */}
          <div className="border-b pb-space-2 mb-space-3">
            <h2 className="font-heading text-2xl font-semibold text-foreground">
              Top 10 Jobs For You — 9AM Digest
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{formatDate(digestDate)}</p>
          </div>

          {/* Job list */}
          <ol className="space-y-space-2">
            {entries.map((entry, idx) => (
              <li
                key={entry.job.id}
                className="flex items-start gap-3 rounded-md border p-space-2 transition-colors hover:bg-accent/30"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  {idx + 1}
                </span>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-heading text-base font-semibold leading-snug text-foreground truncate">
                        {entry.job.title}
                      </p>
                      <p className="text-sm text-muted-foreground">{entry.job.company}</p>
                    </div>
                    <Badge
                      variant="outline"
                      className={`shrink-0 text-[11px] tabular-nums ${scoreBadgeClass(entry.matchScore)}`}
                    >
                      {entry.matchScore}%
                    </Badge>
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                    <span>
                      {entry.job.location} · {entry.job.mode}
                    </span>
                    <span>
                      {entry.job.experience === "Fresher"
                        ? "Fresher"
                        : `${entry.job.experience} yrs`}
                    </span>
                    <span className="font-medium text-foreground">{entry.job.salaryRange}</span>
                  </div>
                  <Button variant="secondary" size="sm" asChild>
                    <a href={entry.job.applyUrl} target="_blank" rel="noopener noreferrer">
                      Apply →
                    </a>
                  </Button>
                </div>
              </li>
            ))}
          </ol>

          {/* Footer */}
          <div className="mt-space-3 border-t pt-space-2">
            <p className="text-xs text-muted-foreground italic">
              This digest was generated based on your preferences.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Action buttons */}
      <div className="mt-space-3 flex flex-wrap items-center justify-center gap-space-2">
        <Button variant="secondary" onClick={handleCopy}>
          {copied ? (
            <Check className="mr-1 h-4 w-4" />
          ) : (
            <Copy className="mr-1 h-4 w-4" />
          )}
          {copied ? "Copied!" : "Copy Digest to Clipboard"}
        </Button>
        <Button variant="secondary" onClick={handleEmailDraft}>
          <Mail className="mr-1 h-4 w-4" />
          Create Email Draft
        </Button>
      </div>

      {/* Recent Status Updates */}
      {recentStatusUpdates.length > 0 && (
        <Card className="mt-space-3 max-w-3xl mx-auto">
          <CardContent className="p-space-4">
            <div className="flex items-center gap-2 border-b pb-space-2 mb-space-3">
              <Activity className="h-5 w-5 text-primary" />
              <h2 className="font-heading text-xl font-semibold text-foreground">
                Recent Status Updates
              </h2>
            </div>
            <ul className="space-y-2">
              {recentStatusUpdates.map((entry, idx) => {
                const statusClass =
                  entry.status === "Selected"
                    ? "bg-success/10 text-success border-success/20"
                    : entry.status === "Rejected"
                      ? "bg-destructive/10 text-destructive border-destructive/20"
                      : "bg-primary/10 text-primary border-primary/20";
                return (
                  <li key={idx} className="flex items-center justify-between rounded-md border p-space-2">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {entry.jobTitle}
                      </p>
                      <p className="text-xs text-muted-foreground">{entry.company}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Badge variant="outline" className={`text-[11px] ${statusClass}`}>
                        {entry.status}
                      </Badge>
                      <span className="text-[11px] text-muted-foreground tabular-nums">
                        {new Date(entry.changedAt).toLocaleDateString("en-IN")}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>
      )}

      <p className="mt-space-3 text-center text-xs text-muted-foreground/60">
        Demo Mode: Daily 9AM trigger simulated manually.
      </p>
    </section>
  );
};

export default Digest;
