import { ClipboardCheck } from "lucide-react";

const Proof = () => {
  return (
    <section className="px-space-4 pt-space-5 pb-space-4">
      <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground">
        Proof of Build
      </h1>
      <p className="mt-space-1 text-base text-muted-foreground prose-container">
        Collect artifacts that validate each phase — UI, logic, testing, and deployment.
      </p>

      <div className="mt-space-4 flex flex-col items-center justify-center rounded-md border border-dashed py-space-5 text-center">
        <ClipboardCheck className="h-10 w-10 text-muted-foreground/40" />
        <p className="mt-space-2 text-sm text-muted-foreground">
          No artifacts collected yet. Proof items will be added as you complete each build phase.
        </p>
      </div>
    </section>
  );
};

export default Proof;
