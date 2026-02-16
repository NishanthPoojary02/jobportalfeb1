import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const Settings = () => {
  return (
    <section className="px-space-4 pt-space-5 pb-space-4">
      <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground">
        Tracking Preferences
      </h1>
      <p className="mt-space-1 text-base text-muted-foreground prose-container">
        Define what you're looking for. We'll match jobs to your criteria.
      </p>

      <Card className="mt-space-3 max-w-2xl">
        <CardContent className="p-space-3 space-y-space-3">
          {/* Role Keywords */}
          <div className="space-y-space-1">
            <Label htmlFor="role-keywords">Role Keywords</Label>
            <Input
              id="role-keywords"
              placeholder="e.g. Frontend Engineer, React Developer"
            />
            <p className="text-xs text-muted-foreground">
              Comma-separated keywords to match against job titles.
            </p>
          </div>

          {/* Preferred Locations */}
          <div className="space-y-space-1">
            <Label htmlFor="locations">Preferred Locations</Label>
            <Input
              id="locations"
              placeholder="e.g. Bangalore, Mumbai, Remote"
            />
            <p className="text-xs text-muted-foreground">
              Cities or regions you'd like to work in.
            </p>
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
            <Label>Experience Level</Label>
            <Select>
              <SelectTrigger className="w-full max-w-xs">
                <SelectValue placeholder="Select level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="intern">Intern</SelectItem>
                <SelectItem value="junior">Junior (0–2 years)</SelectItem>
                <SelectItem value="mid">Mid (2–5 years)</SelectItem>
                <SelectItem value="senior">Senior (5+ years)</SelectItem>
                <SelectItem value="lead">Lead / Principal</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button className="mt-space-2" disabled>
            Save Preferences
          </Button>
          <p className="text-xs text-muted-foreground">
            Logic will be connected in a future step.
          </p>
        </CardContent>
      </Card>
    </section>
  );
};

export default Settings;
