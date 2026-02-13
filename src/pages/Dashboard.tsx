import { Briefcase } from "lucide-react";

const Dashboard = () => {
  return (
    <section className="px-space-4 pt-space-5 pb-space-4">
      <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground">
        Dashboard
      </h1>
      <div className="mt-space-4 flex flex-col items-center justify-center rounded-md border bg-card py-space-5 text-center">
        <Briefcase className="h-10 w-10 text-muted-foreground/50" />
        <p className="mt-space-2 text-base text-muted-foreground max-w-md">
          No jobs yet. In the next step, you will load a realistic dataset.
        </p>
      </div>
    </section>
  );
};

export default Dashboard;
