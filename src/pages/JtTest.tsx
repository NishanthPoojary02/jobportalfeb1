import { useState } from "react";
import { Info } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import {
  JT_CHECKLIST_ITEMS,
  areAllTestsPassedFromState,
  getPassedCount,
  loadChecklistState,
  resetChecklistState,
  saveChecklistState,
  type JtChecklistState,
} from "@/lib/jtChecklist";

const JtTest = () => {
  const [state, setState] = useState<JtChecklistState>(() => loadChecklistState());

  const passed = getPassedCount(state);
  const allPassed = areAllTestsPassedFromState(state);

  const handleToggle = (id: string) => {
    setState((prev) => {
      const next: JtChecklistState = { ...prev, [id]: !prev[id] };
      saveChecklistState(next);
      return next;
    });
  };

  const handleReset = () => {
    const blank = resetChecklistState();
    setState(blank);
  };

  return (
    <section className="px-space-4 pt-space-5 pb-space-4">
      <div className="flex items-start justify-between gap-space-3 flex-wrap">
        <div>
          <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground">
            Test Checklist
          </h1>
          <p className="mt-space-1 text-base text-muted-foreground max-w-2xl">
            Use this built-in checklist to verify that the Job Notification Tracker flow is stable
            before shipping.
          </p>
        </div>
        <div className="flex flex-col items-end gap-space-2">
          <p className="text-sm font-medium text-foreground">
            Tests Passed:{" "}
            <span className="font-semibold">
              {passed} / {JT_CHECKLIST_ITEMS.length}
            </span>
          </p>
          {!allPassed && (
            <p className="text-xs text-amber-600 dark:text-amber-400">
              Resolve all issues before shipping.
            </p>
          )}
          {allPassed && (
            <p className="text-xs text-emerald-600 dark:text-emerald-400">
              All tests passed. Ready to ship.
            </p>
          )}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="mt-space-1 text-xs px-3 py-1 h-8"
            onClick={handleReset}
          >
            Reset Test Status
          </Button>
        </div>
      </div>

      <div className="mt-space-4 rounded-lg border bg-card">
        <ul className="divide-y">
          {JT_CHECKLIST_ITEMS.map((item) => (
            <li
              key={item.id}
              className="flex items-start gap-space-3 px-space-4 py-space-3 md:py-space-3_5"
            >
              <Checkbox
                id={item.id}
                checked={state[item.id] ?? false}
                onCheckedChange={() => handleToggle(item.id)}
                className="mt-0_5"
              />
              <div className="flex-1 flex items-start justify-between gap-space-3">
                <label
                  htmlFor={item.id}
                  className="text-sm font-medium leading-snug text-foreground cursor-pointer"
                >
                  {item.label}
                </label>
                {item.tooltip && (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        type="button"
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                        aria-label="How to test"
                      >
                        <Info className="h-3_5 w-3_5" />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent className="max-w-xs text-xs leading-relaxed">
                      {item.tooltip}
                    </TooltipContent>
                  </Tooltip>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default JtTest;

