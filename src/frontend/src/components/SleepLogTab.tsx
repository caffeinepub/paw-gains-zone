import { CatDecor } from "@/components/CatMeme";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  useAddSleepEntry,
  useDeleteSleepEntry,
  useListSleepEntries,
  useSleepLast30Days,
} from "@/hooks/useBackend";
import type { SleepEntry } from "@/types";
import { Loader2, Star, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

function sleepColor(hours: number): string {
  if (hours < 6) return "oklch(0.55 0.22 25)"; // red
  if (hours < 7) return "oklch(0.78 0.18 80)"; // yellow
  if (hours <= 9) return "oklch(0.65 0.18 145)"; // green
  return "oklch(0.72 0.14 290)"; // purple
}

function sleepLabel(hours: number): string {
  if (hours < 6) return "Too little 😴";
  if (hours < 7) return "Could be better 🌙";
  if (hours <= 9) return "Paw-fect! 🐾✨";
  return "A lot of sleep 😸";
}

function StarPicker({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          aria-label={`${n} star`}
          onClick={() => onChange(n)}
          className="transition-smooth focus:outline-none"
        >
          <Star
            className={`w-5 h-5 ${n <= value ? "fill-primary text-primary" : "text-muted-foreground"}`}
          />
        </button>
      ))}
    </div>
  );
}

interface SleepChartProps {
  entries: SleepEntry[];
}

function SleepChart({ entries }: SleepChartProps) {
  if (entries.length < 2) {
    return (
      <div className="flex items-center justify-center h-32 text-muted-foreground text-sm">
        Log at least 2 nights to see your sleep trend 🌙
      </div>
    );
  }

  const sorted = [...entries].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  );

  const hours = sorted.map((e) => e.hoursSlept);
  const minVal = Math.max(0, Math.min(...hours) - 0.5);
  const maxVal = Math.min(24, Math.max(...hours) + 0.5);
  const range = maxVal - minVal || 1;

  const W = 600;
  const H = 160;
  const padX = 40;
  const padY = 12;

  const xOf = (i: number) => padX + (i / (sorted.length - 1)) * (W - padX * 2);
  const yOf = (val: number) => padY + ((maxVal - val) / range) * (H - padY * 2);

  const linePath = sorted
    .map((e, i) => `${i === 0 ? "M" : "L"} ${xOf(i)} ${yOf(e.hoursSlept)}`)
    .join(" ");

  const areaPath = `${linePath} L ${xOf(sorted.length - 1)} ${H - padY} L ${xOf(0)} ${H - padY} Z`;

  // Sweet spot band (7–9h)
  const y7 = yOf(7);
  const y9 = yOf(9);

  const labelIndices = [
    0,
    Math.floor(sorted.length / 2),
    sorted.length - 1,
  ].filter((v, i, arr) => arr.indexOf(v) === i);

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${W} ${H + 24}`}
        className="w-full h-auto"
        aria-label="Sleep trend chart"
        role="img"
      >
        <defs>
          <linearGradient id="sleepGrad" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor="oklch(0.8 0.12 280)"
              stopOpacity="0.3"
            />
            <stop
              offset="100%"
              stopColor="oklch(0.8 0.12 280)"
              stopOpacity="0"
            />
          </linearGradient>
        </defs>

        {/* Sweet-spot band 7–9h */}
        <rect
          x={padX}
          y={y7}
          width={W - padX * 2}
          height={y9 - y7}
          fill="oklch(0.65 0.18 145)"
          fillOpacity="0.08"
        />

        {/* Area fill */}
        <path d={areaPath} fill="url(#sleepGrad)" />

        {/* Ideal zone labels */}
        <text
          x={padX + 4}
          y={y7 - 3}
          fontSize="8"
          fill="oklch(0.55 0.14 145)"
          fontFamily="Inter, sans-serif"
        >
          9h ideal max
        </text>
        <text
          x={padX + 4}
          y={y9 + 9}
          fontSize="8"
          fill="oklch(0.55 0.14 145)"
          fontFamily="Inter, sans-serif"
        >
          7h ideal min
        </text>

        {/* Main line */}
        <path
          d={linePath}
          fill="none"
          stroke="oklch(0.72 0.16 340)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Colored data points */}
        {sorted.map((e, i) => (
          <circle
            key={e.id}
            cx={xOf(i)}
            cy={yOf(e.hoursSlept)}
            r="4"
            fill={sleepColor(e.hoursSlept)}
            stroke="white"
            strokeWidth="1.5"
          />
        ))}

        {/* X-axis labels */}
        {labelIndices.map((i) => (
          <text
            key={i}
            x={xOf(i)}
            y={H + 18}
            textAnchor="middle"
            fontSize="9"
            fill="oklch(0.5 0.02 280)"
            fontFamily="Inter, sans-serif"
          >
            {new Date(`${sorted[i].date}T00:00:00`).toLocaleDateString(
              "en-US",
              {
                month: "short",
                day: "numeric",
              },
            )}
          </text>
        ))}

        {/* Y-axis labels */}
        {[minVal + 0.5, (minVal + maxVal) / 2, maxVal - 0.5].map((val) => (
          <text
            key={val}
            x={padX - 4}
            y={yOf(val) + 4}
            textAnchor="end"
            fontSize="9"
            fill="oklch(0.5 0.02 280)"
            fontFamily="Inter, sans-serif"
          >
            {val.toFixed(1)}h
          </text>
        ))}
      </svg>
    </div>
  );
}

export function SleepLogTab() {
  const today = todayISO();
  const [date, setDate] = useState(today);
  const [hoursSlept, setHoursSlept] = useState("");
  const [energyLevel, setEnergyLevel] = useState(0);
  const [sortDesc, setSortDesc] = useState(true);

  const { data: allEntries = [], isLoading } = useListSleepEntries();
  const { data: last30 = [] } = useSleepLast30Days();
  const addSleep = useAddSleepEntry();
  const deleteSleep = useDeleteSleepEntry();

  const sorted = [...allEntries].sort((a, b) => {
    const diff = new Date(b.date).getTime() - new Date(a.date).getTime();
    return sortDesc ? diff : -diff;
  });

  // Average this week
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  const thisWeekEntries = allEntries.filter((e) => new Date(e.date) >= weekAgo);
  const avgThisWeek =
    thisWeekEntries.length > 0
      ? (
          thisWeekEntries.reduce((s, e) => s + e.hoursSlept, 0) /
          thisWeekEntries.length
        ).toFixed(1)
      : null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!hoursSlept) return;
    try {
      await addSleep.mutateAsync({
        date,
        hoursSlept: Number(hoursSlept),
        energyLevel: energyLevel > 0 ? energyLevel : undefined,
      });
      toast.success("Sleep logged! 😴🌙 Sweet dreams!");
      setHoursSlept("");
      setEnergyLevel(0);
    } catch {
      toast.error("Couldn't save — try again 🐾");
    }
  }

  async function handleDelete(entry: SleepEntry) {
    try {
      await deleteSleep.mutateAsync({ id: entry.id, date: entry.date });
      toast.success("Entry removed 🗑️");
    } catch {
      toast.error("Couldn't delete — try again");
    }
  }

  return (
    <div className="space-y-6">
      {/* Stats banner */}
      {avgThisWeek && (
        <div className="card-cute border border-border/40 bg-card flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <span className="text-2xl">😴</span>
            <div>
              <p className="text-xs text-muted-foreground font-body">
                7-day average
              </p>
              <p className="font-display font-bold text-lg text-foreground">
                {avgThisWeek}h / night
              </p>
            </div>
          </div>
          <Badge variant="secondary" className="text-sm px-3 py-1 rounded-xl">
            {sleepLabel(Number(avgThisWeek))}
          </Badge>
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
            Log Sleep 😴🌙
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
              Hours slept (0–24)
            </Label>
            <Input
              data-ocid="sleep-hours-input"
              type="number"
              step="0.5"
              min={0}
              max={24}
              placeholder="e.g. 7.5"
              value={hoursSlept}
              onChange={(e) => setHoursSlept(e.target.value)}
              className="rounded-xl border-input"
              required
            />
          </div>
        </div>

        <div>
          <Label className="text-xs font-semibold text-muted-foreground mb-2 block">
            Energy level when you woke up (optional)
          </Label>
          <StarPicker value={energyLevel} onChange={setEnergyLevel} />
        </div>

        <Button
          data-ocid="sleep-submit-btn"
          type="submit"
          className="cute-button w-full sm:w-auto"
          disabled={addSleep.isPending}
        >
          {addSleep.isPending ? (
            <Loader2 className="w-4 h-4 animate-spin mr-2" />
          ) : null}
          {addSleep.isPending ? "Logging..." : "Log Sleep 🌙"}
        </Button>
      </form>

      {/* Chart */}
      <div className="card-cute border border-border/40">
        <h3 className="font-display font-bold text-base text-foreground mb-1">
          Last 30 Nights 📈
        </h3>
        <p className="text-xs text-muted-foreground mb-4">
          🟢 Sweet spot: 7–9 hours · 🔴 Too little · 🟡 Almost there · 🟣
          Oversleep
        </p>
        {last30.length === 0 ? (
          <div data-ocid="sleep-chart-empty" className="text-center py-10">
            <p className="text-3xl mb-2">🌙</p>
            <p className="text-sm text-muted-foreground">
              No entries yet! Log your first night, sleepy kitty 😸
            </p>
          </div>
        ) : (
          <SleepChart entries={last30} />
        )}
      </div>

      {/* History list */}
      <div className="card-cute border border-border/40">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-bold text-base text-foreground">
            All Entries
          </h3>
          <button
            type="button"
            onClick={() => setSortDesc(!sortDesc)}
            className="text-xs text-primary font-semibold hover:underline transition-smooth"
          >
            {sortDesc ? "Oldest first ↑" : "Newest first ↓"}
          </button>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
          </div>
        ) : sorted.length === 0 ? (
          <div data-ocid="sleep-history-empty" className="text-center py-10">
            <p className="text-3xl mb-2">😴</p>
            <p className="text-sm text-muted-foreground">
              No sleep entries yet — log tonight's rest! 🌙
            </p>
          </div>
        ) : (
          <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
            {sorted.map((entry: SleepEntry) => (
              <div
                key={entry.id}
                data-ocid={`sleep-row-${entry.id}`}
                className="flex items-center justify-between bg-muted/30 rounded-xl px-4 py-3 hover:bg-muted/50 transition-smooth"
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">🌙</span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {new Date(`${entry.date}T00:00:00`).toLocaleDateString(
                        "en-US",
                        {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        },
                      )}
                    </p>
                    {entry.energyLevel && (
                      <p className="text-xs text-muted-foreground">
                        {"⭐".repeat(entry.energyLevel)} energy
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge
                    variant="secondary"
                    className="text-sm font-bold rounded-xl px-3"
                    style={{ color: sleepColor(entry.hoursSlept) }}
                  >
                    {entry.hoursSlept}h
                  </Badge>
                  <button
                    type="button"
                    aria-label="Delete entry"
                    data-ocid={`sleep-delete-${entry.id}`}
                    onClick={() => handleDelete(entry)}
                    disabled={deleteSleep.isPending}
                    className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
