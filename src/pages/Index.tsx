import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <section className="flex flex-1 flex-col items-center justify-center px-space-4 py-space-5 text-center">
      <h1 className="font-heading text-5xl md:text-6xl font-semibold tracking-tight text-foreground max-w-2xl">
        Stop Missing The Right Jobs.
      </h1>
      <p className="mt-space-2 text-lg text-muted-foreground prose-container">
        Precision-matched job discovery delivered daily at 9AM.
      </p>
      <Button asChild className="mt-space-3" size="lg">
        <Link to="/settings">Start Tracking</Link>
      </Button>
    </section>
  );
};

export default Index;
