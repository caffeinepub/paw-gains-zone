import { usePeriodEntries } from "@/hooks/useBackend";

function daysBetween(a: string, b: string) {
  return Math.round(
    (new Date(b).getTime() - new Date(a).getTime()) / (1000 * 60 * 60 * 24),
  );
}

function avgCycleLength(entries: { startDate: string }[]) {
  if (entries.length < 2) return 28;
  const gaps: number[] = [];
  for (let i = 0; i < entries.length - 1; i++) {
    gaps.push(daysBetween(entries[i + 1].startDate, entries[i].startDate));
  }
  return Math.round(gaps.reduce((s, g) => s + g, 0) / gaps.length);
}

export function PeriodWidget() {
  const { data: entries = [], isLoading } = usePeriodEntries();

  const sorted = [...entries].sort(
    (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime(),
  );

  const today = new Date().toISOString().split("T")[0];

  if (isLoading) {
    return (
      <div className="card-cute border border-secondary/30 space-y-3 animate-pulse">
        <div className="h-5 bg-muted/40 rounded w-2/3" />
        <div className="h-4 bg-muted/40 rounded w-1/2" />
        <div className="flex gap-1.5 mt-2">
          {Array.from({ length: 6 }, (_, i) => `dot-${i}`).map((k) => (
            <div key={k} className="w-6 h-6 rounded-full bg-muted/40" />
          ))}
        </div>
      </div>
    );
  }

  if (sorted.length === 0) {
    return (
      <div
        className="card-cute border border-secondary/30 flex flex-col items-center justify-center gap-3 py-4 text-center"
        data-ocid="period-widget-empty"
      >
        <span className="text-4xl">🌸</span>
        <div>
          <p className="font-display font-bold text-base text-foreground">
            Track your cycle!
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Start tracking your period to see predictions here 🌸
          </p>
        </div>
      </div>
    );
  }

  const last = sorted[0];
  const daysSinceLast = daysBetween(last.startDate, today);
  const cycle = avgCycleLength(sorted.slice(0, 3));
  const daysUntilNext = Math.max(0, cycle - daysSinceLast);

  // Last 6 months dots
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
  const recentEntries = sorted.filter(
    (e) => new Date(e.startDate) >= sixMonthsAgo,
  );

  // Build 6 month buckets
  const buckets: { label: string; hasPeriod: boolean }[] = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    const monthKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const label = d.toLocaleDateString("en-US", { month: "short" });
    const hasPeriod = recentEntries.some((e) =>
      e.startDate.startsWith(monthKey),
    );
    buckets.push({ label, hasPeriod });
  }

  return (
    <div
      className="card-cute border border-secondary/30 space-y-4"
      data-ocid="period-widget"
    >
      <h3 className="font-display font-bold text-base text-foreground flex items-center gap-2">
        <span>🌸</span> Cycle Tracker
      </h3>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-secondary/20 rounded-xl p-3 text-center">
          <p className="text-2xl font-display font-bold text-foreground">
            {daysSinceLast}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5 leading-tight">
            days since last period
          </p>
        </div>
        <div className="bg-primary/10 rounded-xl p-3 text-center">
          <p className="text-2xl font-display font-bold text-foreground">
            ~{daysUntilNext}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5 leading-tight">
            days until next
          </p>
        </div>
      </div>

      <div>
        <p className="text-xs text-muted-foreground mb-2 font-semibold uppercase tracking-wide">
          Last 6 months
        </p>
        <div className="flex gap-2 justify-between">
          {buckets.map(({ label, hasPeriod }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <div
                className={`w-5 h-5 rounded-full border-2 transition-smooth ${
                  hasPeriod
                    ? "bg-primary border-primary shadow-warm"
                    : "bg-muted/40 border-border/40"
                }`}
                aria-label={
                  hasPeriod ? `Period in ${label}` : `No period in ${label}`
                }
              />
              <span className="text-xs text-muted-foreground">{label}</span>
            </div>
          ))}
        </div>
      </div>

      <p className="text-xs text-muted-foreground italic">
        Avg cycle: {cycle} days · based on {Math.min(sorted.length, 3)} entr
        {Math.min(sorted.length, 3) === 1 ? "y" : "ies"}
      </p>
    </div>
  );
}
