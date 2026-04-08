import { useGetActiveWorkoutPlan } from "@/hooks/useBackend";

const WEEKDAYS = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

function getTodayWeekday(): string {
  return WEEKDAYS[new Date().getDay()];
}

export function WorkoutPlanWidget() {
  const { data: activePlan, isLoading } = useGetActiveWorkoutPlan();
  const todayWeekday = getTodayWeekday();

  const todayDay = activePlan?.days.find(
    (d) => d.weekday.toLowerCase() === todayWeekday,
  );

  if (isLoading) {
    return (
      <div className="card-cute border border-secondary/30 animate-pulse">
        <div className="h-4 bg-muted/60 rounded-full w-1/3 mb-3" />
        <div className="h-3 bg-muted/40 rounded-full w-2/3" />
      </div>
    );
  }

  if (!activePlan) {
    return (
      <div
        data-ocid="workout-plan-widget-empty"
        className="card-cute border border-border/30 flex items-center gap-4"
      >
        <span className="text-3xl">🗓️</span>
        <div className="min-w-0 flex-1">
          <p className="font-display font-bold text-base text-foreground">
            No workout plan active 🐾
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Build a purrfect plan in{" "}
            <span className="text-primary font-semibold">
              Logs → Workout Plans
            </span>{" "}
            and activate it! 🐱
          </p>
        </div>
      </div>
    );
  }

  const capitalDay =
    todayWeekday.charAt(0).toUpperCase() + todayWeekday.slice(1);

  return (
    <div
      data-ocid="workout-plan-widget"
      className="card-cute border border-primary/20 space-y-4"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-xl">🗓️</span>
            <h3 className="font-display font-bold text-base text-foreground truncate">
              {activePlan.name}
            </h3>
            <span className="text-xs bg-primary/15 text-primary font-semibold px-2 py-0.5 rounded-full border border-primary/20 flex-shrink-0">
              Active 🌸
            </span>
          </div>
          <p className="text-xs text-muted-foreground ml-7">
            Today:{" "}
            <span className="font-semibold text-foreground">{capitalDay}</span>
          </p>
        </div>
      </div>

      {/* Today's exercises */}
      {todayDay && todayDay.exercises.length > 0 ? (
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Today's exercises 💪
          </p>
          <div className="space-y-1.5">
            {todayDay.exercises.map((ex, i) => (
              <div
                key={`${ex.exerciseId}-${ex.exerciseName}-${i}`}
                data-ocid={`workout-plan-exercise-${i}`}
                className="flex items-center justify-between bg-muted/30 rounded-xl px-3 py-2 border border-border/20"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-foreground truncate">
                    🐾 {ex.exerciseName}
                  </p>
                  {ex.notes && (
                    <p className="text-xs text-muted-foreground truncate">
                      {ex.notes}
                    </p>
                  )}
                </div>
                <div className="text-xs text-primary font-bold ml-3 flex-shrink-0 text-right">
                  {ex.sets}×{ex.reps}
                  {ex.durationMinutes ? (
                    <span className="block text-muted-foreground font-normal">
                      {ex.durationMinutes}min
                    </span>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-muted/20 rounded-xl px-4 py-3 text-center border border-border/20">
          <p className="text-sm text-muted-foreground">
            🛋️ Rest day today — you've earned it, Aru!
          </p>
        </div>
      )}
    </div>
  );
}
