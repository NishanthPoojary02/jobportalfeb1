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
import { Card, CardContent } from "@/components/ui/card";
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
              value={prefs.roleKeywords}
              onChange={(e) => setPrefs((p) => ({ ...p, roleKeywords: e.target.value }))}
            />
            <p className="text-xs text-muted-foreground">
              Comma-separated keywords to match against job titles.
            </p>
          </div>

          {/* Preferred Locations */}
          <div className="space-y-space-1">
            <Label>Preferred Locations</Label>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary" className="justify-between w-full max-w-xs">
                  <span className="truncate">{selectedLocationsLabel}</span>
                  <span className="text-muted-foreground text-xs">({prefs.preferredLocations.length})</span>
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

          {/* Work Mode */}
          <div className="space-y-space-1">
            <Label>Work Mode</Label>
            <div className="flex flex-wrap gap-space-3 pt-1">
              {MODES.map((mode) => {
                const id = `mode-${mode.toLowerCase()}`;
                const checked = prefs.preferredMode.includes(mode);
                return (
                  <div key={mode} className="flex items-center gap-2">
                    <Checkbox
                      id={id}
                      checked={checked}
                      onCheckedChange={(v) => setModeChecked(mode, v === true)}
                    />
                    <Label htmlFor={id} className="font-normal cursor-pointer">
                      {mode}
                    </Label>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Experience Level */}
          <div className="space-y-space-1">
            <Label>Experience Level</Label>
            <Select
              value={prefs.experienceLevel || "any"}
              onValueChange={(v) =>
                setPrefs((p) => ({ ...p, experienceLevel: v === "any" ? "" : (v as Job["experience"]) }))
              }
            >
              <SelectTrigger className="w-full max-w-xs">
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

          {/* Skills */}
          <div className="space-y-space-1">
            <Label htmlFor="skills">Skills</Label>
            <Input
              id="skills"
              placeholder="e.g. React, TypeScript, SQL"
              value={prefs.skills}
              onChange={(e) => setPrefs((p) => ({ ...p, skills: e.target.value }))}
            />
            <p className="text-xs text-muted-foreground">
              Comma-separated skills used for overlap matching.
            </p>
          </div>

          {/* Min Match Score */}
          <div className="space-y-space-1">
            <Label>Minimum Match Score</Label>
            <div className="flex items-center gap-3 max-w-xs">
              <Slider
                value={[prefs.minMatchScore]}
                min={0}
                max={100}
                step={1}
                onValueChange={(v) => setPrefs((p) => ({ ...p, minMatchScore: v[0] ?? p.minMatchScore }))}
              />
              <span className="w-10 text-right text-sm text-muted-foreground tabular-nums">
                {prefs.minMatchScore}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Used by the dashboard toggle to hide low-signal roles.
            </p>
          </div>

          <Button className="mt-space-2" onClick={onSave}>
            Save Preferences
          </Button>
        </CardContent>
      </Card>
    </section>
  );
};

export default Settings;
