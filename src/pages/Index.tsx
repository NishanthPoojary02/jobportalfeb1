import TopBar from "@/components/TopBar";
import ContextHeader from "@/components/ContextHeader";
import ProofFooter from "@/components/ProofFooter";
import SecondaryPanel from "@/components/SecondaryPanel";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <TopBar
        projectName="KodNest Premium Build System"
        currentStep={1}
        totalSteps={5}
        status="in-progress"
      />

      <ContextHeader
        headline="Design System Overview"
        subtext="A calm, intentional system built for clarity. Every token, component, and layout rule lives here."
      />

      <div className="flex flex-1 px-space-4 pb-space-4 gap-space-3">
        {/* Primary Workspace — 70% */}
        <main className="flex-[7] flex flex-col gap-space-3">
          {/* Color Palette */}
          <Card>
            <CardContent className="p-space-3">
              <h2 className="font-heading text-xl font-semibold mb-space-2">Color Palette</h2>
              <div className="grid grid-cols-4 gap-space-2">
                <ColorSwatch label="Background" color="bg-background" hex="#F7F6F3" />
                <ColorSwatch label="Foreground" color="bg-foreground" hex="#111111" />
                <ColorSwatch label="Primary" color="bg-primary" hex="#8B0000" />
                <ColorSwatch label="Muted" color="bg-muted" hex="#E5E2DD" />
              </div>
            </CardContent>
          </Card>

          {/* Typography */}
          <Card>
            <CardContent className="p-space-3">
              <h2 className="font-heading text-xl font-semibold mb-space-2">Typography</h2>
              <div className="prose-container space-y-space-2">
                <div>
                  <span className="text-xs uppercase tracking-widest text-muted-foreground">Heading — Lora</span>
                  <h3 className="font-heading text-2xl font-semibold mt-1">
                    The quick brown fox jumps over the lazy dog
                  </h3>
                </div>
                <div>
                  <span className="text-xs uppercase tracking-widest text-muted-foreground">Body — DM Sans</span>
                  <p className="font-body text-base text-foreground mt-1 leading-relaxed">
                    Good design is as little design as possible. Less, but better — because it concentrates on the essential aspects, and the products are not burdened with non-essentials.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Spacing */}
          <Card>
            <CardContent className="p-space-3">
              <h2 className="font-heading text-xl font-semibold mb-space-2">Spacing Scale</h2>
              <div className="flex items-end gap-space-2">
                {[
                  { label: "8px", size: "h-[8px] w-space-4" },
                  { label: "16px", size: "h-[16px] w-space-4" },
                  { label: "24px", size: "h-[24px] w-space-4" },
                  { label: "40px", size: "h-[40px] w-space-4" },
                  { label: "64px", size: "h-[64px] w-space-4" },
                ].map((s) => (
                  <div key={s.label} className="flex flex-col items-center gap-1">
                    <div className={`${s.size} rounded-sm bg-primary/15`} />
                    <span className="text-xs text-muted-foreground">{s.label}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Buttons */}
          <Card>
            <CardContent className="p-space-3">
              <h2 className="font-heading text-xl font-semibold mb-space-2">Buttons</h2>
              <div className="flex flex-wrap items-center gap-space-2">
                <Button variant="default">Primary Action</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="success">Success</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="link">Link</Button>
              </div>
            </CardContent>
          </Card>

          {/* Status Badges */}
          <Card>
            <CardContent className="p-space-3">
              <h2 className="font-heading text-xl font-semibold mb-space-2">Status Badges</h2>
              <div className="flex items-center gap-space-2">
                <span className="status-badge status-badge--default">Not Started</span>
                <span className="status-badge status-badge--active">In Progress</span>
                <span className="status-badge status-badge--success">Shipped</span>
                <span className="status-badge status-badge--warning">Needs Review</span>
              </div>
            </CardContent>
          </Card>

          {/* Empty & Error States */}
          <Card>
            <CardContent className="p-space-3">
              <h2 className="font-heading text-xl font-semibold mb-space-2">States</h2>
              <div className="grid grid-cols-2 gap-space-2">
                <div className="rounded-md border border-dashed p-space-3 text-center">
                  <p className="text-sm text-muted-foreground">No items yet.</p>
                  <Button variant="secondary" size="sm" className="mt-space-2">
                    Add your first item
                  </Button>
                </div>
                <div className="rounded-md border border-destructive/20 bg-destructive/5 p-space-3">
                  <p className="text-sm font-medium text-foreground">Something went wrong</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    The build failed due to a missing dependency. Try reinstalling packages.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>

        {/* Secondary Panel — 30% */}
        <div className="flex-[3]">
          <SecondaryPanel />
        </div>
      </div>

      <ProofFooter />
    </div>
  );
};

const ColorSwatch = ({ label, color, hex }: { label: string; color: string; hex: string }) => (
  <div className="flex flex-col items-center gap-2">
    <div className={`h-16 w-full rounded-md border ${color}`} />
    <span className="text-xs font-medium text-foreground">{label}</span>
    <span className="text-xs text-muted-foreground">{hex}</span>
  </div>
);

export default Index;
