import { Copy, ExternalLink, CheckCircle, AlertCircle, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SecondaryPanelProps {
  stepTitle?: string;
  stepDescription?: string;
  promptText?: string;
}

const SecondaryPanel = ({
  stepTitle = "Getting Started",
  stepDescription = "Begin by reviewing the design system tokens. Every color, font, and spacing value is defined once and used everywhere.",
  promptText = 'Create a premium dashboard layout using the KodNest design system with TopBar, ContextHeader, and ProofFooter components.',
}: SecondaryPanelProps) => {
  return (
    <aside className="flex flex-col gap-space-3 border-l p-space-3">
      <div>
        <h3 className="font-heading text-lg font-semibold text-foreground">
          {stepTitle}
        </h3>
        <p className="mt-space-1 text-sm text-muted-foreground leading-relaxed">
          {stepDescription}
        </p>
      </div>

      <div>
        <label className="mb-space-1 block text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Prompt
        </label>
        <div className="prompt-box">
          {promptText}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Button variant="secondary" size="sm" className="justify-start gap-2">
          <Copy className="h-3.5 w-3.5" />
          Copy Prompt
        </Button>
        <Button variant="default" size="sm" className="justify-start gap-2">
          <ExternalLink className="h-3.5 w-3.5" />
          Build in Lovable
        </Button>
      </div>

      <div className="mt-auto flex flex-col gap-2 border-t pt-space-3">
        <Button variant="success" size="sm" className="justify-start gap-2">
          <CheckCircle className="h-3.5 w-3.5" />
          It Worked
        </Button>
        <Button variant="destructive" size="sm" className="justify-start gap-2">
          <AlertCircle className="h-3.5 w-3.5" />
          Error
        </Button>
        <Button variant="secondary" size="sm" className="justify-start gap-2">
          <Camera className="h-3.5 w-3.5" />
          Add Screenshot
        </Button>
      </div>
    </aside>
  );
};

export default SecondaryPanel;
