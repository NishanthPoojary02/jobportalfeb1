import { Bookmark } from "lucide-react";

const Saved = () => {
  return (
    <section className="px-space-4 pt-space-5 pb-space-4">
      <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground">
        Saved Jobs
      </h1>
      <p className="mt-space-1 text-base text-muted-foreground">
        Jobs you've bookmarked for later review.
      </p>

      <div className="mt-space-4 flex flex-col items-center justify-center rounded-md border border-dashed py-space-5 text-center">
        <Bookmark className="h-10 w-10 text-muted-foreground/40" />
        <p className="mt-space-2 text-sm text-muted-foreground">
          No saved jobs yet. Browse the dashboard and bookmark roles that interest you.
        </p>
      </div>
    </section>
  );
};

export default Saved;
