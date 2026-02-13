import { Mail } from "lucide-react";

const Digest = () => {
  return (
    <section className="px-space-4 pt-space-5 pb-space-4">
      <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground">
        Daily Digest
      </h1>
      <div className="mt-space-4 flex flex-col items-center justify-center rounded-md border bg-card py-space-5 text-center">
        <Mail className="h-10 w-10 text-muted-foreground/50" />
        <p className="mt-space-2 text-base text-muted-foreground max-w-md">
          Your curated daily job digest will be displayed here.
        </p>
      </div>
    </section>
  );
};

export default Digest;
