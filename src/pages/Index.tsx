import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Index = () => {
  const navigate = useNavigate();

  return (
    <section className="flex flex-col items-center justify-center px-space-4 py-space-5 min-h-[70vh] text-center">
      <h1 className="font-heading text-5xl md:text-6xl font-semibold tracking-tight text-foreground max-w-2xl leading-tight">
        Stop Missing The Right Jobs.
      </h1>
      <p className="mt-space-2 text-lg text-muted-foreground prose-container">
        Precision-matched job discovery delivered daily at 9AM.
      </p>
      <Button
        className="mt-space-3"
        size="lg"
        onClick={() => navigate("/settings")}
      >
        Start Tracking
      </Button>
    </section>
  );
};

export default Index;
