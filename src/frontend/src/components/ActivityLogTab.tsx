import { CatDecor } from "@/components/CatMeme";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  useAddActivityEntry,
  useDeleteActivityEntry,
  useListActivityEntries,
} from "@/hooks/useBackend";
import type { ActivityEntry } from "@/types";
import { Loader2, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

const ACTIVITY_TYPES = [
  { value: "walking", label: "🚶 Walking" },
  { value: "running", label: "🏃 Running" },
  { value: "cycling", label: "🚴 Cycling" },
  { value: "yoga", label: "🧘 Yoga" },
  { value: "swimming", label: "🏊 Swimming" },
  { value: "other", label: "⚡ Other" },
];

function getActivityEmoji(type: string): string {
  const found = ACTIVITY_TYPES.find((a) => a.value === type);
  return found ? found.label.split(" ")[0] : "⚡";
}

function getActivityLabel(type: string): string {
  const found = ACTIVITY_TYPES.find((a) => a.value === type);
  return found ? found.label.split(" ").slice(1).join(" ") : type;
}

/** Entries grouped by ISO week (Mon–Sun) */
function groupByWeek(entries: ActivityEntry[]): Map<string, ActivityEntry[]> {
  const groups = new Map<string, ActivityEntry[]>();
  for (const entry of entries) {
    const d = new Date(`${entry.date}T00:00:00`);
    const day = d.getDay(); // 0 Sun
    const diff = day === 0 ? -6 : 1 - day;
    const mon = new Date(d);
    mon.setDate(d.getDate() + diff);
    const key = mon.toISOString().split("T")[0];
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(entry);
  }
  return groups;
}

function weekLabel(monISO: string): string {
  const mon = new Date(`${monISO}T00:00:00`);
  const sun = new Date(mon);
  sun.setDate(mon.getDate() + 6);
  const fmt = (d: Date) =>
    d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  return `${fmt(mon)} – ${fmt(sun)}`;
}

export function ActivityLogTab() {
  const today = todayISO();
  const [date, setDate] = useState(today);
  const [activityType, setActivityType] = useState("walking");
  const [steps, setSteps] = useState("");
  const [durationMins, setDurationMins] = useState("");
  const [notes, setNotes] = useState("");

  const { data: allEntries = [], isLoading } = useListActivityEntries();
  const addActivity = useAddActivityEntry();
  const deleteActivity = useDeleteActivityEntry();

  // This week stats
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  const thisWeek = allEntries.filter((e) => new Date(e.date) >= weekAgo);
  const weeklySteps = thisWeek.reduce((s, e) => s + (e.steps ?? 0), 0);
  const weeklyMins = thisWeek.reduce((s, e) => s + e.durationMins, 0);

  // Grouped history
  const groups = groupByWeek(
    [...allEntries].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
    ),
  );
  const sortedWeeks = [...groups.keys()].sort(
    (a, b) => new Date(b).getTime() - new Date(a).getTime(),
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!durationMins) return;
    try {
      await addActivity.mutateAsync({
        date,
        activityType,
        steps: steps ? Number(steps) : undefined,
        durationMins: Number(durationMins),
        notes: notes || undefined,
      });
      toast.success("Activity logged! 🐾 Keep moving!");
      setSteps("");
      setDurationMins("");
      setNotes("");
    } catch {
      toast.error("Couldn't save — try again 🐾");
    }
  }

  async function handleDelete(entry: ActivityEntry) {
    try {
      await deleteActivity.mutateAsync({ id: entry.id, date: entry.date });
      toast.success("Entry removed 🗑️");
    } catch {
      toast.error("Couldn't delete — try again");
    }
  }

  return (
    <div className="space-y-6">
      {/* Weekly stats banner */}
      {thisWeek.length > 0 && (
        <div className="card-cute border border-border/40 bg-card flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🐾</span>
            <div>
              <p className="text-xs text-muted-foreground font-body">
                This week's steps
              </p>
              <p className="font-display font-bold text-lg text-foreground">
                {weeklySteps.toLocaleString()}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl">⏱️</span>
            <div>
              <p className="text-xs text-muted-foreground font-body">
                Active minutes
              </p>
              <p className="font-display font-bold text-lg text-foreground">
                {weeklyMins} min
              </p>
            </div>
          </div>
          {weeklySteps >= 10000 && (
            <Badge
              variant="secondary"
              className="text-sm px-3 py-1 rounded-xl bg-primary/10 text-primary border-primary/20"
            >
              Paws-itively active! 🐾
            </Badge>
          )}
        </div>
      )}

      {/* Log form */}
      <form
        onSubmit={handleSubmit}
        className="card-cute border border-border/40 space-y-4"
      >
        <div className="flex items-center gap-2 mb-1">
          <CatDecor className="shrink-0" />
          <h3 className="font-display font-bold text-base text-foreground">
            Log Activity 🏃‍♀️🐱
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
              Date
            </Label>
            <Input
              type="date"
              value={date}
              max={today}
              onChange={(e) => setDate(e.target.value)}
              className="rounded-xl border-input"
              required
            />
          </div>
          <div>
            <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
              Activity type
            </Label>
            <Select value={activityType} onValueChange={setActivityType}>
              <SelectTrigger
                data-ocid="activity-type-select"
                className="rounded-xl border-input"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ACTIVITY_TYPES.map((a) => (
                  <SelectItem key={a.value} value={a.value}>
                    {a.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
              Duration (minutes)
            </Label>
            <Input
              data-ocid="activity-duration-input"
              type="number"
              min={1}
              max={600}
              placeholder="e.g. 30"
              value={durationMins}
              onChange={(e) => setDurationMins(e.target.value)}
              className="rounded-xl border-input"
              required
            />
          </div>
          <div>
            <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
              Steps (optional)
            </Label>
            <Input
              data-ocid="activity-steps-input"
              type="number"
              min={0}
              placeholder="e.g. 8000"
              value={steps}
              onChange={(e) => setSteps(e.target.value)}
              className="rounded-xl border-input"
            />
          </div>
        </div>

        <div>
          <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
            Notes (optional)
          </Label>
          <Textarea
            placeholder="How did it feel? Any purrfect moments? 🐾"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="rounded-xl border-input text-sm min-h-[60px] resize-none"
          />
        </div>

        <Button
          data-ocid="activity-submit-btn"
          type="submit"
          className="cute-button w-full sm:w-auto"
          disabled={addActivity.isPending}
        >
          {addActivity.isPending ? (
            <Loader2 className="w-4 h-4 animate-spin mr-2" />
          ) : null}
          {addActivity.isPending ? "Logging..." : "Log Activity 🐾"}
        </Button>
      </form>

      {/* History grouped by week */}
      <div className="card-cute border border-border/40">
        <h3 className="font-display font-bold text-base text-foreground mb-4">
          Activity History
        </h3>

        {isLoading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
          </div>
        ) : sortedWeeks.length === 0 ? (
          <div data-ocid="activity-history-empty" className="text-center py-10">
            <p className="text-3xl mb-2">🐾</p>
            <p className="text-sm text-muted-foreground">
              No activities yet — every step counts, kitty! 🐱
            </p>
          </div>
        ) : (
          <div className="space-y-5 max-h-96 overflow-y-auto pr-1">
            {sortedWeeks.map((weekKey) => {
              const weekEntries = groups
                .get(weekKey)!
                .sort(
                  (a, b) =>
                    new Date(b.date).getTime() - new Date(a.date).getTime(),
                );
              const wSteps = weekEntries.reduce(
                (s, e) => s + (e.steps ?? 0),
                0,
              );
              const wMins = weekEntries.reduce((s, e) => s + e.durationMins, 0);
              return (
                <div key={weekKey}>
                  {/* Week header */}
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                      {weekLabel(weekKey)}
                    </p>
                    <div className="flex gap-2">
                      {wSteps > 0 && (
                        <Badge
                          variant="secondary"
                          className="text-xs rounded-lg"
                        >
                          {wSteps.toLocaleString()} steps
                        </Badge>
                      )}
                      <Badge variant="secondary" className="text-xs rounded-lg">
                        {wMins} min
                      </Badge>
                    </div>
                  </div>
                  {/* Entries */}
                  <div className="space-y-2">
                    {weekEntries.map((entry: ActivityEntry) => (
                      <div
                        key={entry.id}
                        data-ocid={`activity-row-${entry.id}`}
                        className="flex items-center justify-between bg-muted/30 rounded-xl px-4 py-3 hover:bg-muted/50 transition-smooth"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="text-lg shrink-0">
                            {getActivityEmoji(entry.activityType)}
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-foreground">
                              {getActivityLabel(entry.activityType)}
                              {" · "}
                              {new Date(
                                `${entry.date}T00:00:00`,
                              ).toLocaleDateString("en-US", {
                                weekday: "short",
                                month: "short",
                                day: "numeric",
                              })}
                            </p>
                            {entry.notes && (
                              <p className="text-xs text-muted-foreground truncate max-w-[200px]">
                                {entry.notes}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          {entry.steps ? (
                            <Badge
                              variant="secondary"
                              className="text-xs rounded-lg"
                            >
                              {entry.steps.toLocaleString()} 👣
                            </Badge>
                          ) : null}
                          <Badge
                            variant="secondary"
                            className="text-xs rounded-lg"
                          >
                            {entry.durationMins}m
                          </Badge>
                          <button
                            type="button"
                            aria-label="Delete entry"
                            data-ocid={`activity-delete-${entry.id}`}
                            onClick={() => handleDelete(entry)}
                            disabled={deleteActivity.isPending}
                            className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
