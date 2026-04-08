import { Skeleton } from "@/components/ui/skeleton";
import { useListAchievements } from "../hooks/useBackend";

// ─── Short display names for mini badges ──────────────────────────────────────

const BADGE_NAME: Record<string, string> = {
  firstWorkout: "First Sweat Sesh",
  firstMeal: "First Bite Logged",
  streak7: "7-Day Streak",
  streak30: "30-Day Legend",
  streak60: "60-Day Queen",
  water50Glasses: "Hydration Hero",
  steps10k: "10K Paw Steps",
  sleep8hrs: "Beauty Sleep",
  photos5: "Paw-tographer",
  mealPlan1: "Meal Maestro",
  weeklyGoalMet: "Goal Getter",
};

const TOTAL = 11;

// ─── Component ────────────────────────────────────────────────────────────────

interface AchievementsWidgetProps {
  onViewAll?: () => void;
}

export function AchievementsWidget({ onViewAll }: AchievementsWidgetProps) {
  const { data: achievements, isLoading } = useListAchievements();

  const earned = achievements ?? [];
  const earnedCount = earned.length;

  // Last 3 earned — most recent first by earnedAt
  const lastThree = [...earned]
    .sort(
      (a, b) => new Date(b.earnedAt).getTime() - new Date(a.earnedAt).getTime(),
    )
    .slice(0, 3);

  return (
    <div
      className="rounded-2xl p-5 shadow-warm border border-primary/30 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.96 0.07 340), oklch(0.94 0.08 280))",
      }}
      data-ocid="achievements-widget"
    >
      <div
        className="absolute top-2 right-3 text-lg opacity-20 select-none pointer-events-none"
        aria-hidden="true"
      >
        🐾
      </div>

      {/* Header row */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl" aria-hidden="true">
            🏅
          </span>
          <div>
            <p className="font-display font-bold text-base text-foreground leading-tight">
              Achievements
            </p>
            {isLoading ? (
              <Skeleton className="h-3 w-24 mt-1" />
            ) : (
              <p className="text-xs text-muted-foreground">
                {earnedCount}/{TOTAL} badges earned 🏅
              </p>
            )}
          </div>
        </div>

        {onViewAll && (
          <button
            type="button"
            onClick={onViewAll}
            className="text-xs font-semibold text-primary underline underline-offset-2 hover:text-primary/80 transition-colors"
            data-ocid="achievements-view-all"
          >
            View All →
          </button>
        )}
      </div>

      {/* Progress bar */}
      {!isLoading && (
        <div className="h-2 bg-background/50 rounded-full overflow-hidden mb-4">
          <div
            className="h-full gradient-accent rounded-full transition-all duration-700 ease-out"
            style={{ width: `${Math.min((earnedCount / TOTAL) * 100, 100)}%` }}
            aria-label={`${earnedCount} of ${TOTAL} achievements earned`}
          />
        </div>
      )}

      {/* Last 3 earned */}
      {isLoading ? (
        <div className="flex gap-2">
          {["s1", "s2", "s3"].map((id) => (
            <Skeleton key={id} className="flex-1 h-16 rounded-xl" />
          ))}
        </div>
      ) : lastThree.length > 0 ? (
        <div className="flex gap-2">
          {lastThree.map(({ id, emoji, name }) => (
            <div
              key={id}
              className="flex-1 flex flex-col items-center gap-1 bg-background/60 rounded-xl py-2 px-1 shadow-subtle"
              title={BADGE_NAME[id] ?? name}
              data-ocid={`earned-badge-${id}`}
            >
              <span className="text-xl" aria-hidden="true">
                {emoji}
              </span>
              <p className="text-[10px] text-center leading-tight text-foreground font-medium line-clamp-2">
                {BADGE_NAME[id] ?? name}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div
          className="flex flex-col items-center gap-1 py-3 text-center"
          data-ocid="achievements-empty"
        >
          <span className="text-2xl" aria-hidden="true">
            🐾
          </span>
          <p className="text-xs text-muted-foreground">
            No badges yet — start logging to earn your first! 🌸
          </p>
        </div>
      )}
    </div>
  );
}
