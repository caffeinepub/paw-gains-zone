import { EXERCISES, type ExerciseCategory } from "@/data/exercises";
import { usePeriodEntries } from "@/hooks/useBackend";

interface CyclePhase {
  name: string;
  emoji: string;
  description: string;
  tone: string; // bg/border class
  categories: ExerciseCategory[];
}

const PHASES: Record<string, CyclePhase> = {
  heavy: {
    name: "Heavy Flow Days",
    emoji: "💕",
    description:
      "Be extra gentle with yourself — light movement and rest are your best friends right now.",
    tone: "border-primary/20 bg-primary/5",
    categories: ["Light Activity"],
  },
  tapering: {
    name: "Tapering Flow",
    emoji: "🌸",
    description:
      "Feeling a bit better? Light movement is great — listen to your body and ease back in.",
    tone: "border-secondary/20 bg-secondary/10",
    categories: ["Light Activity", "Cardio"],
  },
  follicular: {
    name: "Follicular Phase",
    emoji: "💪",
    description:
      "High energy phase! Your body is primed for intense workouts — crush it, Aru!",
    tone: "border-primary/30 bg-primary/10",
    categories: ["Upper Body", "Lower Body"],
  },
  ovulation: {
    name: "Peak Strength Phase",
    emoji: "🏋️",
    description:
      "Peak strength! You can lift heavier and push harder — this is your power window!",
    tone: "border-secondary/30 bg-secondary/20",
    categories: ["Upper Body", "Lower Body", "Cardio"],
  },
  luteal: {
    name: "PMS Phase",
    emoji: "🌙",
    description:
      "Energy may dip — yoga, walking, and light activity help with mood and comfort.",
    tone: "border-secondary/20 bg-secondary/10",
    categories: ["Light Activity", "Cardio"],
  },
};

function getCyclePhaseKey(cycleDay: number): string {
  if (cycleDay >= 1 && cycleDay <= 3) return "heavy";
  if (cycleDay >= 4 && cycleDay <= 7) return "tapering";
  if (cycleDay >= 8 && cycleDay <= 14) return "follicular";
  if (cycleDay >= 15 && cycleDay <= 21) return "ovulation";
  return "luteal";
}

function avgCycleLength(entries: { startDate: string }[]) {
  if (entries.length < 2) return 28;
  const gaps: number[] = [];
  for (let i = 0; i < entries.length - 1; i++) {
    const diff =
      (new Date(entries[i].startDate).getTime() -
        new Date(entries[i + 1].startDate).getTime()) /
      (1000 * 60 * 60 * 24);
    gaps.push(Math.round(diff));
  }
  return Math.round(gaps.reduce((s, g) => s + g, 0) / gaps.length);
}

export function PeriodWorkoutSuggestions() {
  const { data: entries = [], isLoading } = usePeriodEntries();

  if (isLoading) {
    return (
      <div className="card-cute border border-primary/20 animate-pulse space-y-3">
        <div className="h-5 bg-muted/40 rounded w-3/4" />
        <div className="h-4 bg-muted/40 rounded w-full" />
        <div className="grid grid-cols-3 gap-2 mt-2">
          {[1, 2, 3].map((k) => (
            <div key={k} className="h-16 bg-muted/40 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (entries.length === 0) {
    return (
      <div
        data-ocid="period-suggestions-empty"
        className="card-cute border border-primary/20 flex flex-col items-center text-center gap-3 py-4"
      >
        <span className="text-3xl">🌸</span>
        <div>
          <p className="font-display font-bold text-sm text-foreground">
            Period-Aware Workout Suggestions
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Log your period to get personalized workout recommendations for each
            phase of your cycle
          </p>
        </div>
      </div>
    );
  }

  const sorted = [...entries].sort(
    (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime(),
  );

  const lastPeriod = sorted[0];
  const today = new Date().toISOString().split("T")[0];
  const daysSinceLast = Math.round(
    (new Date(today).getTime() - new Date(lastPeriod.startDate).getTime()) /
      (1000 * 60 * 60 * 24),
  );
  const cycleLength = avgCycleLength(sorted.slice(0, 3));
  const cycleDay = (daysSinceLast % cycleLength) + 1;

  const phaseKey = getCyclePhaseKey(cycleDay);
  const phase = PHASES[phaseKey];

  // Get 3 suggested exercises from allowed categories
  const pool = EXERCISES.filter((e) => phase.categories.includes(e.category));
  // Deterministic shuffle by day
  const dayNum = new Date().getDate();
  const suggested = pool
    .slice(0)
    .sort((a, b) => {
      const ai = (a.id.charCodeAt(0) + dayNum) % 100;
      const bi = (b.id.charCodeAt(0) + dayNum) % 100;
      return ai - bi;
    })
    .slice(0, 3);

  return (
    <div
      data-ocid="period-workout-suggestions"
      className={`card-cute border ${phase.tone} space-y-4`}
    >
      {/* Header */}
      <div className="flex items-start gap-3">
        <span className="text-2xl mt-0.5">{phase.emoji}</span>
        <div>
          <p className="font-display font-bold text-sm text-foreground">
            {phase.name}
            <span className="ml-2 text-xs font-body text-muted-foreground font-normal">
              (Cycle day {cycleDay})
            </span>
          </p>
          <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
            {phase.description}
          </p>
        </div>
      </div>

      {/* Suggested exercises */}
      {suggested.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Suggested today
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {suggested.map((ex) => (
              <div
                key={ex.id}
                data-ocid={`suggestion-${ex.id}`}
                className="flex items-center gap-2 rounded-xl bg-card border border-border/20 px-3 py-2"
              >
                <span className="text-xl">{ex.emoji}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-foreground truncate">
                    {ex.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {ex.sets}×{ex.reps}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <p className="text-xs text-muted-foreground italic">
        💕 Based on cycle day {cycleDay} of ~{cycleLength}-day cycle
      </p>
    </div>
  );
}
