import { useMemo, useState } from "react";
import { CheckCircle2, Circle, CircleDot, Copy } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { areAllTestsPassed } from "@/lib/jtChecklist";
import {
  areAllLinksPresentAndValid,
  loadArtifacts,
  saveArtifacts,
  type JtProofArtifacts,
} from "@/lib/jtProof";

type ProjectStatus = "Not Started" | "In Progress" | "Shipped";

const steps = [
  "01 — Problem Framing",
  "02 — Preference Capture",
  "03 — Matching & Scoring",
  "04 — Dashboard & Saved",
  "05 — Digest Generation",
  "06 — Status Tracking",
  "07 — Test Checklist",
  "08 — Ship Gate",
] as const;

const JtProof = () => {
  const { toast } = useToast();
  const [artifacts, setArtifacts] = useState<JtProofArtifacts>(() => loadArtifacts());

  const testsPassed = useMemo(() => areAllTestsPassed(), []);
  const linksReady = useMemo(
    () => areAllLinksPresentAndValid(artifacts),
    [artifacts],
  );

  const status: ProjectStatus = useMemo(() => {
    if (!testsPassed && !linksReady) return "Not Started";
    if (testsPassed && linksReady) return "Shipped";
    return "In Progress";
  }, [testsPassed, linksReady]);

  const handleChange = (field: keyof JtProofArtifacts, value: string) => {
    setArtifacts((prev) => {
      const next = { ...prev, [field]: value };
      saveArtifacts(next);
      return next;
    });
  };

  const handleCopy = async () => {
    if (!linksReady) {
      toast({
        title: "Add valid links first",
        description: "Please provide valid URLs for all three fields before copying.",
        variant: "destructive",
      });
      return;
    }

    const text = [
      "Job Notification Tracker — Final Submission",
      "",
      `Lovable Project:`,
      artifacts.lovableUrl,
      "",
      `GitHub Repository:`,
      artifacts.githubUrl,
      "",
      `Live Deployment:`,
      artifacts.deployUrl,
      "",
      "Core Features:",
      "- Intelligent match scoring",
      "- Daily digest simulation",
      "- Status tracking",
      "- Test checklist enforced",
      "",
    ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
      toast({
        title: "Final submission copied",
        description: "You can now paste this into your submission form.",
      });
    } catch {
      toast({
        title: "Unable to copy",
        description: "Your browser blocked clipboard access. Please copy manually.",
        variant: "destructive",
      });
    }
  };

  const statusBadge = (() => {
    if (status === "Shipped") {
      return (
        <Badge variant="success" className="gap-1">
          <CheckCircle2 className="h-3_5 w-3_5" />
          Shipped
        </Badge>
      );
    }
    if (status === "In Progress") {
      return (
        <Badge variant="secondary" className="gap-1">
          <CircleDot className="h-3_5 w-3_5" />
          In Progress
        </Badge>
      );
    }
    return (
      <Badge variant="outline" className="gap-1">
        <Circle className="h-3_5 w-3_5" />
        Not Started
      </Badge>
    );
  })();

  return (
    <section className="px-space-4 pt-space-5 pb-space-4">
      <div className="flex items-start justify-between gap-space-3 flex-wrap">
        <div>
          <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground">
            Project 1 — Job Notification Tracker
          </h1>
          <p className="mt-space-1 text-base text-muted-foreground max-w-2xl">
            Final proof and submission hub for the Job Notification Tracker build.
          </p>
        </div>
        <div className="flex flex-col items-end gap-space-2">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            Project Status
          </span>
          {statusBadge}
          {status === "Shipped" && (
            <p className="mt-space-1 text-xs text-emerald-600 dark:text-emerald-400">
              Project 1 Shipped Successfully.
            </p>
          )}
        </div>
      </div>

      <div className="mt-space-5 grid gap-space-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)]">
        {/* Step Completion Summary */}
        <div className="rounded-lg border bg-card p-space-4">
          <h2 className="font-heading text-sm font-semibold tracking-tight text-foreground">
            Step Completion Summary
          </h2>
          <p className="mt-space-1 text-xs text-muted-foreground">
            High-level view of the eight build phases for this project.
          </p>

          <ul className="mt-space-3 space-y-2_5">
            {steps.map((label, index) => {
              // Treat first six as conceptually completed for this build;
              // last two tie into the checklist + ship gate.
              const isCompleted =
                index < 6 || (index === 6 && testsPassed) || (index === 7 && testsPassed && linksReady);

              return (
                <li
                  key={label}
                  className="flex items-center justify-between rounded-md border border-border/60 bg-background px-space-3 py-space-2"
                >
                  <span className="text-xs font-medium text-foreground">{label}</span>
                  <span
                    className={
                      isCompleted
                        ? "text-xs font-medium text-emerald-600 dark:text-emerald-400"
                        : "text-xs font-medium text-muted-foreground"
                    }
                  >
                    {isCompleted ? "Completed" : "Pending"}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Artifact Collection & Submission */}
        <div className="space-y-space-3">
          <div className="rounded-lg border bg-card p-space-4">
            <h2 className="font-heading text-sm font-semibold tracking-tight text-foreground">
              Artifact Collection
            </h2>
            <p className="mt-space-1 text-xs text-muted-foreground">
              Store the final links required for submission. Values are kept locally in your browser.
            </p>

            <div className="mt-space-3 space-y-space-2_5">
              <div className="space-y-1_5">
                <Label htmlFor="lovable-url" className="text-xs">
                  Lovable Project Link
                </Label>
                <Input
                  id="lovable-url"
                  value={artifacts.lovableUrl}
                  onChange={(e) => handleChange("lovableUrl", e.target.value)}
                  placeholder="https://lovable.dev/..."
                  type="url"
                  className="text-sm"
                />
              </div>

              <div className="space-y-1_5">
                <Label htmlFor="github-url" className="text-xs">
                  GitHub Repository Link
                </Label>
                <Input
                  id="github-url"
                  value={artifacts.githubUrl}
                  onChange={(e) => handleChange("githubUrl", e.target.value)}
                  placeholder="https://github.com/..."
                  type="url"
                  className="text-sm"
                />
              </div>

              <div className="space-y-1_5">
                <Label htmlFor="deploy-url" className="text-xs">
                  Deployed URL (Vercel or equivalent)
                </Label>
                <Input
                  id="deploy-url"
                  value={artifacts.deployUrl}
                  onChange={(e) => handleChange("deployUrl", e.target.value)}
                  placeholder="https://..."
                  type="url"
                  className="text-sm"
                />
              </div>

              {!linksReady && (
                <p className="pt-space-1 text-xs text-amber-600 dark:text-amber-400">
                  Provide valid URLs for all three fields to complete submission.
                </p>
              )}
            </div>
          </div>

          <div className="rounded-lg border bg-card p-space-4 flex items-center justify-between gap-space-3">
            <div>
              <h2 className="font-heading text-sm font-semibold tracking-tight text-foreground">
                Final Submission Export
              </h2>
              <p className="mt-space-1 text-xs text-muted-foreground max-w-xs">
                Copy a formatted summary with all links and core features for your submission form.
              </p>
            </div>
            <Button type="button" size="sm" className="gap-1_5" onClick={handleCopy}>
              <Copy className="h-3_5 w-3_5" />
              Copy Final Submission
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JtProof;

