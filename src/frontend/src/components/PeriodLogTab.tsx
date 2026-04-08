import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  useAddPeriodEntry,
  useDeletePeriodEntry,
  usePeriodEntries,
} from "@/hooks/useBackend";
import type { PeriodEntry, PeriodIntensity, PeriodMood } from "@/types";
import { Loader2, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

const INTENSITY_CONFIG: Record<
  PeriodIntensity,
  { label: string; color: string }
> = {
  light: {
    label: "Light 🩷",
    color: "bg-pink-100 text-pink-700 border-pink-200",
  },
  medium: {
    label: "Medium 🌹",
    color: "bg-rose-100 text-rose-700 border-rose-200",
  },
  heavy: { label: "Heavy ❤️", color: "bg-red-100 text-red-700 border-red-200" },
};

const MOOD_OPTIONS: { value: PeriodMood; emoji: string; label: string }[] = [
  { value: "Happy", emoji: "😊", label: "Happy" },
  { value: "Calm", emoji: "😌", label: "Calm" },
  { value: "Tired", emoji: "😴", label: "Tired" },
  { value: "Anxious", emoji: "😰", label: "Anxious" },
  { value: "Irritable", emoji: "😤", label: "Irritable" },
  { value: "Sad", emoji: "😢", label: "Sad" },
];

const CRAMPS_LEVELS = [
  { value: 0, emoji: "✨", label: "None" },
  { value: 1, emoji: "😐", label: "Mild" },
  { value: 2, emoji: "😬", label: "Moderate" },
  { value: 3, emoji: "😣", label: "Strong" },
  { value: 4, emoji: "😭", label: "Intense" },
];

function calcCyclePrediction(entries: PeriodEntry[]): {
  avgCycle: number | null;
  nextDate: string | null;
} {
  if (entries.length < 2) return { avgCycle: null, nextDate: null };
  const sorted = [...entries].sort(
    (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime(),
  );
  const gaps: number[] = [];
  for (let i = 1; i < sorted.length; i++) {
    const diff =
      (new Date(sorted[i].startDate).getTime() -
        new Date(sorted[i - 1].startDate).getTime()) /
      (1000 * 60 * 60 * 24);
    gaps.push(diff);
  }
  const avg = Math.round(gaps.reduce((a, b) => a + b, 0) / gaps.length);
  const last = sorted[sorted.length - 1];
  const nextMs = new Date(last.startDate).getTime() + avg * 24 * 60 * 60 * 1000;
  const nextDate = new Date(nextMs).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  return { avgCycle: avg, nextDate };
}

function CycleDots({ entries }: { entries: PeriodEntry[] }) {
  const months: { label: string; days: { day: number; active: boolean }[] }[] =
    [];
  const now = new Date();
  for (let m = 5; m >= 0; m--) {
    const d = new Date(now.getFullYear(), now.getMonth() - m, 1);
    const year = d.getFullYear();
    const month = d.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days = Array.from({ length: daysInMonth }, (_, i) => {
      const day = i + 1;
      const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const active = entries.some((e) => {
        const start = new Date(e.startDate);
        const end = new Date(
          start.getTime() + Number(e.durationDays) * 86400000,
        );
        const cur = new Date(dateStr);
        return cur >= start && cur < end;
      });
      return { day, active };
    });
    months.push({
      label: d.toLocaleDateString("en-US", { month: "short" }),
      days,
    });
  }
  return (
    <div className="flex gap-3 flex-wrap">
      {months.map((m) => (
        <div key={m.label} className="flex flex-col gap-1">
          <p className="text-xs font-semibold text-muted-foreground text-center">
            {m.label}
          </p>
          <div className="grid grid-cols-7 gap-0.5">
            {m.days.map((d) => (
              <div
                key={d.day}
                title={`${m.label} ${d.day}`}
                className={`w-3 h-3 rounded-full ${d.active ? "bg-primary" : "bg-muted/60"}`}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function PeriodLogTab() {
  const today = todayISO();
  const [startDate, setStartDate] = useState(today);
  const [durationDays, setDurationDays] = useState("5");
  const [intensity, setIntensity] = useState<PeriodIntensity>("medium");
  const [notes, setNotes] = useState("");
  const [crampsLevel, setCrampsLevel] = useState<number | undefined>(undefined);
  const [mood, setMood] = useState<PeriodMood | undefined>(undefined);
  const [flowNotes, setFlowNotes] = useState("");

  const { data: allEntries = [], isLoading } = usePeriodEntries();
  const addPeriod = useAddPeriodEntry();
  const deletePeriod = useDeletePeriodEntry();

  const { avgCycle, nextDate } = calcCyclePrediction(allEntries);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await addPeriod.mutateAsync({
        startDate,
        durationDays: Number(durationDays),
        intensity,
        notes,
        crampsLevel: crampsLevel !== undefined ? crampsLevel + 1 : undefined,
        mood,
        flowNotes: flowNotes || undefined,
      });
      toast.success("Period logged! 🌸 You're so in tune with your body!");
      setNotes("");
      setCrampsLevel(undefined);
      setMood(undefined);
      setFlowNotes("");
    } catch {
      toast.error("Couldn't save — try again 🐾");
    }
  }

  async function handleDelete(id: string) {
    try {
      await deletePeriod.mutateAsync(id);
      toast.success("Entry removed 🗑️");
    } catch {
      toast.error("Couldn't delete — try again");
    }
  }

  return (
    <div className="space-y-6">
      {/* Prediction banner */}
      {avgCycle ? (
        <div className="card-cute border border-border/40 bg-card flex items-start gap-4 flex-wrap">
          <span className="text-2xl">🌸</span>
          <div>
            <p className="font-display font-bold text-foreground">
              Your cycle is approximately {avgCycle} days
            </p>
            <p className="text-sm text-muted-foreground">
              Next period expected around:{" "}
              <span className="font-semibold text-primary">{nextDate}</span> 🗓️
            </p>
          </div>
        </div>
      ) : (
        <div className="card-cute border border-border/40 text-center py-4">
          <p className="text-sm text-muted-foreground">
            Log at least 2 periods to see your cycle prediction 🌸
          </p>
        </div>
      )}

      {/* Calendar dots */}
      {allEntries.length > 0 && (
        <div className="card-cute border border-border/40">
          <h3 className="font-display font-bold text-sm text-foreground mb-3">
            Last 6 Months 📅
          </h3>
          <CycleDots entries={allEntries} />
          <div className="flex items-center gap-3 mt-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-primary" />
              Period days
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-muted/60" />
              Other days
            </div>
          </div>
        </div>
      )}

      {/* Add form */}
      <form
        onSubmit={handleSubmit}
        className="card-cute border border-border/40 space-y-5"
      >
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xl">🐱</span>
          <h3 className="font-display font-bold text-base text-foreground">
            Log Period 🌸
          </h3>
        </div>

        {/* Basic fields */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
              Start Date
            </Label>
            <Input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="rounded-xl border-input"
              required
            />
          </div>
          <div>
            <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
              Duration (days)
            </Label>
            <Input
              data-ocid="period-duration-input"
              type="number"
              min={1}
              max={14}
              placeholder="5"
              value={durationDays}
              onChange={(e) => setDurationDays(e.target.value)}
              className="rounded-xl border-input"
              required
            />
          </div>
          <div>
            <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
              Intensity
            </Label>
            <select
              data-ocid="period-intensity-select"
              value={intensity}
              onChange={(e) => setIntensity(e.target.value as PeriodIntensity)}
              className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              required
            >
              <option value="light">🩷 Light</option>
              <option value="medium">🌹 Medium</option>
              <option value="heavy">❤️ Heavy</option>
            </select>
          </div>
        </div>

        {/* Cramps level */}
        <div>
          <Label className="text-xs font-semibold text-muted-foreground mb-2 block">
            Cramps Level (optional)
          </Label>
          <div className="flex gap-2 flex-wrap">
            {CRAMPS_LEVELS.map((lvl) => (
              <button
                key={lvl.value}
                type="button"
                onClick={() =>
                  setCrampsLevel(
                    crampsLevel === lvl.value ? undefined : lvl.value,
                  )
                }
                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl border text-xs font-semibold transition-smooth ${
                  crampsLevel === lvl.value
                    ? "bg-primary text-primary-foreground border-primary shadow-soft"
                    : "bg-background border-input text-muted-foreground hover:border-primary/50 hover:text-foreground"
                }`}
              >
                <span className="text-lg">{lvl.emoji}</span>
                <span>{lvl.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Mood selector */}
        <div>
          <Label className="text-xs font-semibold text-muted-foreground mb-2 block">
            How are you feeling? (optional)
          </Label>
          <div className="flex gap-2 flex-wrap">
            {MOOD_OPTIONS.map((m) => (
              <button
                key={m.value}
                type="button"
                onClick={() => setMood(mood === m.value ? undefined : m.value)}
                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl border text-xs font-semibold transition-smooth ${
                  mood === m.value
                    ? "bg-secondary text-secondary-foreground border-secondary shadow-soft"
                    : "bg-background border-input text-muted-foreground hover:border-secondary/50 hover:text-foreground"
                }`}
              >
                <span className="text-lg">{m.emoji}</span>
                <span>{m.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Notes + Flow notes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
              Notes (optional)
            </Label>
            <Textarea
              placeholder="How are you feeling overall? 🌸"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="rounded-xl border-input text-sm min-h-[70px] resize-none"
            />
          </div>
          <div>
            <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
              Flow notes (optional)
            </Label>
            <Textarea
              placeholder="Any flow-specific notes? e.g. lighter start, spotting..."
              value={flowNotes}
              onChange={(e) => setFlowNotes(e.target.value)}
              className="rounded-xl border-input text-sm min-h-[70px] resize-none"
            />
          </div>
        </div>

        <Button
          data-ocid="period-submit-btn"
          type="submit"
          className="cute-button w-full sm:w-auto"
          disabled={addPeriod.isPending}
        >
          {addPeriod.isPending ? (
            <Loader2 className="w-4 h-4 animate-spin mr-2" />
          ) : null}
          {addPeriod.isPending ? "Saving..." : "Add Period 🌸"}
        </Button>
      </form>

      {/* History */}
      <div className="card-cute border border-border/40">
        <h3 className="font-display font-bold text-base text-foreground mb-4">
          Period History 🗓️
        </h3>
        {isLoading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
          </div>
        ) : allEntries.length === 0 ? (
          <div data-ocid="period-list-empty" className="text-center py-10">
            <p className="text-3xl mb-2">🌸</p>
            <p className="text-sm text-muted-foreground">
              No period entries yet! Track your first one above 💕
            </p>
          </div>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
            {allEntries.map((entry) => {
              const cfg = INTENSITY_CONFIG[entry.intensity];
              const moodOption = entry.mood
                ? MOOD_OPTIONS.find((m) => m.value === entry.mood)
                : null;
              const cl = entry.crampsLevel;
              const crampsOption =
                cl !== undefined
                  ? CRAMPS_LEVELS.find((c) => c.value === cl - 1)
                  : null;
              return (
                <div
                  key={entry.id}
                  data-ocid={`period-row-${entry.id}`}
                  className="bg-muted/30 rounded-xl px-4 py-3 hover:bg-muted/50 transition-smooth border border-border/20"
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-lg shrink-0">🌸</span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-foreground">
                          {new Date(
                            `${entry.startDate}T00:00:00`,
                          ).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                          {" · "}
                          {entry.durationDays} days
                        </p>
                        {entry.notes && (
                          <p className="text-xs text-muted-foreground truncate max-w-[200px]">
                            {entry.notes}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Badge
                        className={`text-xs border ${cfg.color} bg-transparent`}
                      >
                        {cfg.label}
                      </Badge>
                      <button
                        type="button"
                        aria-label="Delete period entry"
                        data-ocid={`period-delete-${entry.id}`}
                        onClick={() => handleDelete(entry.id)}
                        disabled={deletePeriod.isPending}
                        className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  {/* Cramps + Mood badges */}
                  {(moodOption || crampsOption || entry.flowNotes) && (
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                      {crampsOption && (
                        <span className="text-xs bg-secondary/15 text-secondary-foreground px-2 py-0.5 rounded-full border border-secondary/20">
                          {crampsOption.emoji} Cramps: {crampsOption.label}
                        </span>
                      )}
                      {moodOption && (
                        <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full border border-primary/20">
                          {moodOption.emoji} {moodOption.label}
                        </span>
                      )}
                      {entry.flowNotes && (
                        <span className="text-xs text-muted-foreground italic truncate max-w-[160px]">
                          "{entry.flowNotes}"
                        </span>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
