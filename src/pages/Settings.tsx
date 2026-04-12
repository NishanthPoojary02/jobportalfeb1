import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useEffect, useMemo, useState } from "react";
import { locations, type Job } from "@/data/jobs";
import { useToast } from "@/hooks/use-toast";
import {
  defaultPreferences,
  loadPreferences,
  savePreferences,
  type JobTrackerPreferences,
} from "@/lib/jobPreferences";
import { Save, MapPin, Briefcase, GraduationCap, Code2, SlidersHorizontal, ChevronDown } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const MODES: Job["mode"][] = ["Remote", "Hybrid", "Onsite"];
const EXPERIENCE_LEVELS: Job["experience"][] = ["Fresher", "0-1", "1-3", "3-5"];

const Settings = () => {
  const { toast } = useToast();
  const [prefs, setPrefs] = useState<JobTrackerPreferences>(defaultPreferences);

  useEffect(() => {
    const existing = loadPreferences();
    if (existing) setPrefs(existing);
  }, []);

  const selectedLocationsLabel = useMemo(() => {
    if (prefs.preferredLocations.length === 0) return "Select locations";
    if (prefs.preferredLocations.length === 1) return prefs.preferredLocations[0];
    return `${prefs.preferredLocations.length} locations selected`;
  }, [prefs.preferredLocations]);

  const setModeChecked = (mode: Job["mode"], checked: boolean) => {
    setPrefs((p) => ({
      ...p,
      preferredMode: checked ? [...new Set([...p.preferredMode, mode])] : p.preferredMode.filter((m) => m !== mode),
    }));
  };

  const onSave = () => {
    savePreferences(prefs);
    toast({
      title: "Preferences saved",
      description: "Your matching preferences have been stored on this device.",
    });
  };

  return (
    <section className="px-space-4 pt-space-5 pb-space-4 max-w-5xl mx-auto">
      {/* Page Header */}
      <div className="mb-space-4">
        <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground">
          Tracking Preferences
        </h1>
        <p className="mt-space-1 text-base text-muted-foreground">
          Define what you're looking for. We'll match jobs to your criteria and score every listing.
        </p>
      </div>

      {/* Two-column grid on desktop */}
      <div className="grid gap-space-3 lg:grid-cols-2">
        {/* Left Column — Role & Skills */}
        <Card>
          <CardHeader className="pb-space-2">
            <div className="flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-primary" />
              <CardTitle className="text-lg font-heading">Role & Skills</CardTitle>
            </div>
            <CardDescription>What kind of work are you looking for?</CardDescription>
          </CardHeader>
          <CardContent className="space-y-space-3">
            {/* Role Keywords */}
            <div className="space-y-space-1">
              <Label htmlFor="role-keywords">Role Keywords</Label>
              <Input
                id="role-keywords"
                placeholder="e.g. Frontend Engineer, React Developer"
                value={prefs.roleKeywords}
                onChange={(e) => setPrefs((p) => ({ ...p, roleKeywords: e.target.value }))}
              />
              <p className="text-xs text-muted-foreground">
                Comma-separated keywords matched against job titles and descriptions.
              </p>
            </div>

            <Separator />

            {/* Skills */}
            <div className="space-y-space-1">
              <Label htmlFor="skills" className="flex items-center gap-1.5">
                <Code2 className="h-3.5 w-3.5 text-muted-foreground" />
                Skills
              </Label>
              <Input
                id="skills"
                placeholder="e.g. React, TypeScript, SQL"
                value={prefs.skills}
                onChange={(e) => setPrefs((p) => ({ ...p, skills: e.target.value }))}
              />
              <p className="text-xs text-muted-foreground">
                Comma-separated skills used for overlap matching with job requirements.
              </p>
            </div>

            <Separator />

            {/* Experience Level */}
            <div className="space-y-space-1">
              <Label className="flex items-center gap-1.5">
                <GraduationCap className="h-3.5 w-3.5 text-muted-foreground" />
                Experience Level
              </Label>
              <Select
                value={prefs.experienceLevel || "any"}
                onValueChange={(v) =>
                  setPrefs((p) => ({ ...p, experienceLevel: v === "any" ? "" : (v as Job["experience"]) }))
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any level</SelectItem>
                  {EXPERIENCE_LEVELS.map((e) => (
                    <SelectItem key={e} value={e}>
                      {e === "Fresher" ? "Fresher" : `${e} yrs`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Right Column — Location & Mode */}
        <Card>
          <CardHeader className="pb-space-2">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              <CardTitle className="text-lg font-heading">Location & Mode</CardTitle>
            </div>
            <CardDescription>Where and how do you want to work?</CardDescription>
          </CardHeader>
          <CardContent className="space-y-space-3">
            {/* Preferred Locations */}
            <div className="space-y-space-1">
              <Label>Preferred Locations</Label>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="justify-between w-full">
                    <span className="truncate">{selectedLocationsLabel}</span>
                    <ChevronDown className="h-4 w-4 text-muted-foreground ml-2 shrink-0" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-64">
                  <DropdownMenuLabel>Locations</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {locations.map((l) => (
                    <DropdownMenuCheckboxItem
                      key={l}
                      checked={prefs.preferredLocations.includes(l)}
                      onCheckedChange={(checked) =>
                        setPrefs((p) => ({
                          ...p,
                          preferredLocations: checked
                            ? [...new Set([...p.preferredLocations, l])]
                            : p.preferredLocations.filter((x) => x !== l),
                        }))
                      }
                    >
                      {l}
                    </DropdownMenuCheckboxItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              <p className="text-xs text-muted-foreground">
                Cities or regions you'd like to work in.
              </p>
            </div>

            <Separator />

            {/* Work Mode */}
            <div className="space-y-space-1">
              <Label>Work Mode</Label>
              <div className="grid grid-cols-3 gap-2 pt-1">
                {MODES.map((mode) => {
                  const id = `mode-${mode.toLowerCase()}`;
                  const checked = prefs.preferredMode.includes(mode);
                  return (
                    <label
                      key={mode}
                      htmlFor={id}
                      className={`flex items-center justify-center gap-2 rounded-md border px-3 py-2.5 text-sm cursor-pointer transition-colors ${
                        checked
                          ? "border-primary bg-primary/5 text-foreground"
                          : "border-border bg-background text-muted-foreground hover:border-muted-foreground/40"
                      }`}
                    >
                      <Checkbox
                        id={id}
                        checked={checked}
                        onCheckedChange={(v) => setModeChecked(mode, v === true)}
                        className="sr-only"
                      />
                      {mode}
                    </label>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Full-width Match Threshold Card */}
      <Card className="mt-space-3">
        <CardHeader className="pb-space-2">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-primary" />
            <CardTitle className="text-lg font-heading">Match Threshold</CardTitle>
          </div>
          <CardDescription>
            Control the minimum score required for a job to appear in your digest and filtered dashboard view.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-6 max-w-lg">
            <Slider
              value={[prefs.minMatchScore]}
              min={0}
              max={100}
              step={1}
              onValueChange={(v) => setPrefs((p) => ({ ...p, minMatchScore: v[0] ?? p.minMatchScore }))}
              className="flex-1"
            />
            <span className="min-w-[3rem] text-right text-2xl font-heading font-semibold tabular-nums text-foreground">
              {prefs.minMatchScore}
            </span>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Jobs scoring below this value are hidden when the dashboard filter is active.
          </p>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="mt-space-4 flex items-center gap-3">
        <Button onClick={onSave} size="lg" className="gap-2">
          <Save className="h-4 w-4" />
          Save Preferences
        </Button>
        <span className="text-xs text-muted-foreground">
          Stored locally on this device.
        </span>
      </div>
    </section>
  );
};

export default Settings;
