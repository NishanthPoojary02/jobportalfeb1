import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2, ShieldAlert } from "lucide-react";
import { areAllTestsPassed, getPassedCount, loadChecklistState } from "@/lib/jtChecklist";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const JtShip = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [allowed, setAllowed] = useState<boolean | null>(null);

  useEffect(() => {
    const ok = areAllTestsPassed();
    if (!ok) {
      setAllowed(false);
      toast({
        title: "Finish test checklist first",
        description: "Complete all 10 test items on /jt/07-test before shipping.",
        variant: "destructive",
      });
      navigate("/jt/07-test", { replace: true });
    } else {
      setAllowed(true);
    }
  }, [navigate, toast]);

  if (allowed === null) {
    return (
      <section className="px-space-4 pt-space-5 pb-space-4">
        <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground">
          Shipping Gate
        </h1>
        <p className="mt-space-1 text-base text-muted-foreground">Validating test checklist…</p>
      </section>
    );
  }

  if (!allowed) {
    return (
      <section className="px-space-4 pt-space-5 pb-space-4">
        <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground">
          Shipping Locked
        </h1>
        <p className="mt-space-2 text-base text-muted-foreground max-w-xl">
          Shipping for the Job Notification Tracker is locked until all test checklist items are
          completed.
        </p>
        <div className="mt-space-4 rounded-md border border-dashed bg-card px-space-4 py-space-4 flex items-start gap-space-3">
          <ShieldAlert className="h-5 w-5 text-amber-500 mt-0_5" />
          <div>
            <p className="text-sm font-medium text-foreground">
              Go back to <span className="font-semibold">/jt/07-test</span> and complete all tests.
            </p>
            <p className="mt-space-1 text-xs text-muted-foreground">
              Once every checkbox is checked and saved, you can return here to complete the ship
              step.
            </p>
          </div>
        </div>
        <div className="mt-space-4">
          <Button type="button" variant="secondary" size="sm" onClick={() => navigate("/jt/07-test")}>
            Back to Test Checklist
          </Button>
        </div>
      </section>
    );
  }

  const currentState = loadChecklistState();
  const passed = getPassedCount(currentState);

  return (
    <section className="px-space-4 pt-space-5 pb-space-4">
      <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground">
        Ship Job Notification Tracker
      </h1>
      <p className="mt-space-1 text-base text-muted-foreground max-w-2xl">
        All checklist items are green. Capture your final proof and proceed with deployment
        confidently.
      </p>

      <div className="mt-space-4 rounded-lg border bg-card px-space-4 py-space-4 flex items-start gap-space-3">
        <CheckCircle2 className="h-6 w-6 text-emerald-500 mt-0_5" />
        <div>
          <p className="text-sm font-medium text-foreground">
            Tests Passed: {passed} / 10 — Ship gate unlocked.
          </p>
          <p className="mt-space-1 text-xs text-muted-foreground">
            You can now: capture screenshots, export the digest, and record any final notes in the
            Proof section.
          </p>
        </div>
      </div>
    </section>
  );
};

export default JtShip;

