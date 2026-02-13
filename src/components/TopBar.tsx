interface TopBarProps {
  projectName?: string;
  currentStep?: number;
  totalSteps?: number;
  status?: "not-started" | "in-progress" | "shipped";
}

const statusLabels: Record<string, string> = {
  "not-started": "Not Started",
  "in-progress": "In Progress",
  shipped: "Shipped",
};

const statusClasses: Record<string, string> = {
  "not-started": "status-badge status-badge--default",
  "in-progress": "status-badge status-badge--active",
  shipped: "status-badge status-badge--success",
};

const TopBar = ({
  projectName = "KodNest Premium Build System",
  currentStep = 1,
  totalSteps = 5,
  status = "not-started",
}: TopBarProps) => {
  return (
    <header className="flex items-center justify-between border-b px-space-4 py-space-2">
      <span className="font-heading text-base font-semibold tracking-tight text-foreground">
        {projectName}
      </span>

      <span className="text-xs font-medium tracking-widest uppercase text-muted-foreground">
        Step {currentStep} / {totalSteps}
      </span>

      <span className={statusClasses[status]}>
        {statusLabels[status]}
      </span>
    </header>
  );
};

export default TopBar;
