import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Copy, ExternalLink, CheckCircle, AlertCircle, Camera, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  RB_STEPS,
  RB_TOTAL_STEPS,
  canAccessStep,
  isStepComplete,
  loadArtifact,
  saveArtifact,
} from "@/lib/rbSteps";

const statusLabel = (step: number) => {
  const allDone = RB_STEPS.every((_, i) => isStepComplete(i + 1));
  if (allDone) return { text: "Shipped", cls: "status-badge status-badge--success" };
  if (isStepComplete(step)) return { text: "In Progress", cls: "status-badge status-badge--active" };
  return { text: "Not Started", cls: "status-badge status-badge--default" };
};

const RbStep = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();

  const config = RB_STEPS.find((s) => s.slug === slug);
  const stepNum = config ? config.step : 0;

  const [artifact, setArtifact] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!config) return;
    if (!canAccessStep(config.step)) {
      // Find last accessible step
      let target = 1;
      for (let i = config.step - 1; i >= 1; i--) {
        if (canAccessStep(i)) { target = i; break; }
      }
      toast({
        title: "Complete previous steps first",
        description: `Step ${config.step} is locked. Redirecting to Step ${target}.`,
        variant: "destructive",
      });
      navigate(`/rb/${RB_STEPS[target - 1].slug}`, { replace: true });
      return;
    }
    setArtifact(loadArtifact(config.step));
  }, [config, navigate, toast]);

  if (!config) {
    return (
      <section className="px-space-4 pt-space-5 pb-space-4">
        <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground">
          Step Not Found
        </h1>
      </section>
    );
  }

  const status = statusLabel(stepNum);
  const hasArtifact = artifact.trim().length > 0;
  const nextStep = stepNum < RB_TOTAL_STEPS ? RB_STEPS[stepNum] : null;
  const prevStep = stepNum > 1 ? RB_STEPS[stepNum - 2] : null;

  const handleSave = () => {
    saveArtifact(stepNum, artifact);
    toast({ title: "Artifact saved", description: `Step ${stepNum} artifact stored locally.` });
  };

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(config.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({ title: "Copy failed", variant: "destructive" });
    }
  };

  return (
    <section className="px-space-4 pt-space-5 pb-space-4">
      {/* Top Bar */}
      <header className="flex items-center justify-between border-b pb-space-2 mb-space-4">
        <span className="font-heading text-base font-semibold tracking-tight text-foreground">
          AI Resume Builder
        </span>
        <span className="text-xs font-medium tracking-widest uppercase text-muted-foreground">
          Project 3 — Step {stepNum} of {RB_TOTAL_STEPS}
        </span>
        <span className={status.cls}>{status.text}</span>
      </header>

      {/* Context Header */}
      <div className="mb-space-4">
        <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground">
          Step {stepNum} — {config.title}
        </h1>
        <p className="mt-space-1 text-base text-muted-foreground max-w-2xl">
          {config.description}
        </p>
      </div>

      {/* Main workspace + secondary panel */}
      <div className="grid gap-space-4 lg:grid-cols-[7fr_3fr]">
        {/* Primary workspace */}
        <div className="space-y-space-3">
          <div className="rounded-lg border bg-card p-space-4">
            <label className="mb-space-1 block text-xs font-medium uppercase tracking-widest text-muted-foreground">
              Step {stepNum} Artifact
            </label>
            <Textarea
              value={artifact}
              onChange={(e) => setArtifact(e.target.value)}
              placeholder={`Paste or write your artifact for "${config.title}" here…`}
              className="min-h-[240px] text-sm"
            />
            <div className="mt-space-2 flex items-center gap-2">
              <Button size="sm" onClick={handleSave}>
                Save Artifact
              </Button>
              {hasArtifact && (
                <span className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <CheckCircle className="h-3.5 w-3.5" /> Saved
                </span>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            {prevStep ? (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => navigate(`/rb/${prevStep.slug}`)}
              >
                ← Step {stepNum - 1}
              </Button>
            ) : <div />}

            {nextStep ? (
              <Button
                size="sm"
                disabled={!hasArtifact}
                onClick={() => navigate(`/rb/${nextStep.slug}`)}
                className="gap-1.5"
              >
                {!hasArtifact && <Lock className="h-3.5 w-3.5" />}
                Step {stepNum + 1} →
              </Button>
            ) : (
              <Button
                size="sm"
                disabled={!hasArtifact}
                onClick={() => navigate("/rb/proof")}
                className="gap-1.5"
              >
                {!hasArtifact && <Lock className="h-3.5 w-3.5" />}
                Go to Proof →
              </Button>
            )}
          </div>
        </div>

        {/* Secondary panel */}
        <aside className="flex flex-col gap-space-3 border-l pl-space-3">
          <div>
            <h3 className="font-heading text-lg font-semibold text-foreground">
              Build Panel
            </h3>
            <p className="mt-space-1 text-sm text-muted-foreground leading-relaxed">
              Copy the prompt below into Lovable to generate this step's output.
            </p>
          </div>

          <div>
            <label className="mb-space-1 block text-xs font-medium uppercase tracking-widest text-muted-foreground">
              Copy This Into Lovable
            </label>
            <div className="prompt-box text-sm">
              {config.prompt}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Button variant="secondary" size="sm" className="justify-start gap-2" onClick={handleCopyPrompt}>
              <Copy className="h-3.5 w-3.5" />
              {copied ? "Copied!" : "Copy Prompt"}
            </Button>
            <Button variant="default" size="sm" className="justify-start gap-2" asChild>
              <a href="https://lovable.dev" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-3.5 w-3.5" />
                Build in Lovable
              </a>
            </Button>
          </div>

          <div className="mt-auto flex flex-col gap-2 border-t pt-space-3">
            <Button
              variant="secondary"
              size="sm"
              className="justify-start gap-2 text-emerald-700 border-emerald-200 hover:bg-emerald-50"
              onClick={() => toast({ title: "Marked as working ✓" })}
            >
              <CheckCircle className="h-3.5 w-3.5" />
              It Worked
            </Button>
            <Button
              variant="destructive"
              size="sm"
              className="justify-start gap-2"
              onClick={() => toast({ title: "Error logged", variant: "destructive" })}
            >
              <AlertCircle className="h-3.5 w-3.5" />
              Error
            </Button>
            <Button variant="secondary" size="sm" className="justify-start gap-2">
              <Camera className="h-3.5 w-3.5" />
              Add Screenshot
            </Button>
          </div>
        </aside>
      </div>

      {/* Proof Footer */}
      <footer className="mt-space-5 border-t pt-space-3 flex items-center justify-between text-xs text-muted-foreground">
        <span>AI Resume Builder — Project 3</span>
        <span>
          {RB_STEPS.filter((_, i) => isStepComplete(i + 1)).length} / {RB_TOTAL_STEPS} steps completed
        </span>
      </footer>
    </section>
  );
};

export default RbStep;
