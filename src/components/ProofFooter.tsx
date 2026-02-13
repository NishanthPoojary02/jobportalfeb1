import { Check } from "lucide-react";

interface ProofItem {
  label: string;
  completed: boolean;
}

interface ProofFooterProps {
  items?: ProofItem[];
}

const defaultItems: ProofItem[] = [
  { label: "UI Built", completed: false },
  { label: "Logic Working", completed: false },
  { label: "Test Passed", completed: false },
  { label: "Deployed", completed: false },
];

const ProofFooter = ({ items = defaultItems }: ProofFooterProps) => {
  return (
    <footer className="border-t px-space-4 py-space-3">
      <div className="flex items-center gap-space-4">
        {items.map((item) => (
          <div key={item.label} className="proof-item">
            <div
              className={`flex h-5 w-5 items-center justify-center rounded-sm border transition-all duration-fast ease-system ${
                item.completed
                  ? "border-success bg-success"
                  : "border-border bg-background"
              }`}
            >
              {item.completed && (
                <Check className="h-3 w-3 text-success-foreground" />
              )}
            </div>
            <span
              className={`text-sm ${
                item.completed
                  ? "text-foreground font-medium"
                  : "text-muted-foreground"
              }`}
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </footer>
  );
};

export default ProofFooter;
