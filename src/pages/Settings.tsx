import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";

const Settings = () => {
  return (
    <section className="px-space-4 pt-space-5 pb-space-4 max-w-2xl">
      <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground">
        Tracking Preferences
      </h1>
      <p className="mt-space-1 text-base text-muted-foreground">
        Define what you're looking for. We'll handle the rest.
      </p>

      <div className="mt-space-4 space-y-space-3">
        {/* Role Keywords */}
        <div className="space-y-space-1">
          <Label htmlFor="keywords">Role Keywords</Label>
          <Input
            id="keywords"
            placeholder="e.g. Frontend Engineer, React Developer"
          />
          <p className="text-xs text-muted-foreground">Comma-separated keywords to match against job titles.</p>
        </div>

        {/* Preferred Locations */}
        <div className="space-y-space-1">
          <Label htmlFor="locations">Preferred Locations</Label>
          <Input
            id="locations"
            placeholder="e.g. Bangalore, Hyderabad, Mumbai"
          />
          <p className="text-xs text-muted-foreground">Cities or regions you'd like to work in.</p>
        </div>

        {/* Work Mode */}
        <div className="space-y-space-1">
          <Label>Work Mode</Label>
          <RadioGroup defaultValue="remote" className="flex gap-space-3 pt-1">
            {["Remote", "Hybrid", "Onsite"].map((mode) => (
              <div key={mode} className="flex items-center gap-2">
                <RadioGroupItem value={mode.toLowerCase()} id={`mode-${mode.toLowerCase()}`} />
                <Label htmlFor={`mode-${mode.toLowerCase()}`} className="font-normal cursor-pointer">
                  {mode}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        {/* Experience Level */}
        <div className="space-y-space-1">
          <Label htmlFor="experience">Experience Level</Label>
          <Input
            id="experience"
            placeholder="e.g. 2–4 years"
          />
        </div>

        <Button className="mt-space-2" disabled>
          Save Preferences
        </Button>
        <p className="text-xs text-muted-foreground">Logic will be connected in the next step.</p>
      </div>
    </section>
  );
};

export default Settings;
