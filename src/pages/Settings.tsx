import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const Settings = () => {
  return (
    <section className="px-space-4 pt-space-5 pb-space-4 max-w-2xl">
      <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground">
        Preferences
      </h1>
      <p className="mt-space-1 text-base text-muted-foreground">
        Configure your job tracking criteria. Logic will be connected in a later step.
      </p>

      <div className="mt-space-3 flex flex-col gap-space-3">
        <div className="space-y-2">
          <Label htmlFor="keywords">Role Keywords</Label>
          <Input id="keywords" placeholder="e.g. Frontend Engineer, Product Designer" />
        </div>

        <div className="space-y-2">
          <Label htmlFor="locations">Preferred Locations</Label>
          <Input id="locations" placeholder="e.g. Bangalore, Mumbai, Delhi" />
        </div>

        <div className="space-y-2">
          <Label htmlFor="mode">Work Mode</Label>
          <Select>
            <SelectTrigger id="mode">
              <SelectValue placeholder="Select mode" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="remote">Remote</SelectItem>
              <SelectItem value="hybrid">Hybrid</SelectItem>
              <SelectItem value="onsite">Onsite</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="experience">Experience Level</Label>
          <Select>
            <SelectTrigger id="experience">
              <SelectValue placeholder="Select level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="fresher">Fresher</SelectItem>
              <SelectItem value="junior">Junior (1–3 yrs)</SelectItem>
              <SelectItem value="mid">Mid (3–6 yrs)</SelectItem>
              <SelectItem value="senior">Senior (6+ yrs)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </section>
  );
};

export default Settings;
