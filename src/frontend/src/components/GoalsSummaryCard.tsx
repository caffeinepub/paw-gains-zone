import type { UserProfile } from "@/types";

interface GoalsSummaryCardProps {
  profile: UserProfile;
}

interface GoalItemProps {
  emoji: string;
  label: string;
  value: string;
  subtext?: string;
}

function GoalItem({ emoji, label, value, subtext }: GoalItemProps) {
  return (
    <div className="flex items-center gap-3 p-3 bg-background/60 rounded-2xl border border-primary/10">
      <span className="text-2xl flex-shrink-0">{emoji}</span>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground font-body">{label}</p>
        <p className="font-display font-bold text-foreground text-sm leading-tight">
          {value}
        </p>
        {subtext && (
          <p className="text-xs text-primary/70 font-body mt-0.5">{subtext}</p>
        )}
      </div>
    </div>
  );
}

export function GoalsSummaryCard({ profile }: GoalsSummaryCardProps) {
  const weightDiff = profile.currentWeightKg - profile.goalWeightKg;
  const weightStatus =
    weightDiff > 0
      ? `${weightDiff.toFixed(1)} kg to go!`
      : weightDiff < 0
        ? `+${Math.abs(weightDiff).toFixed(1)} kg to gain!`
        : "Goal reached! 🎉";

  return (
    <div
      data-ocid="goals-summary-card"
      className="card-cute border border-primary/20 shadow-warm"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.96 0.05 340 / 0.8), oklch(0.94 0.06 280 / 0.6))",
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xl">🎯</span>
        <h3 className="font-display font-bold text-foreground text-lg">
          Your Goals
        </h3>
        <span className="ml-auto text-lg">🌸</span>
      </div>

      {/* Goals grid */}
      <div className="grid grid-cols-2 gap-2.5">
        <GoalItem
          emoji="⚖️"
          label="Goal weight"
          value={`${profile.goalWeightKg} kg`}
          subtext={weightStatus}
        />
        <GoalItem
          emoji="🔥"
          label="Daily calories"
          value={`${profile.dailyCalorieGoal} kcal`}
          subtext="Target intake"
        />
        <GoalItem
          emoji="💪"
          label="Protein goal"
          value={`${profile.dailyProteinGoal} g`}
          subtext="Per day"
        />
        <GoalItem
          emoji="🏋️‍♀️"
          label="Workouts/week"
          value={`${profile.workoutsPerWeek}x per week`}
          subtext="Consistency wins!"
        />
      </div>

      {/* Motivational note */}
      <p className="mt-4 text-xs text-muted-foreground font-body text-center leading-relaxed border-t border-primary/10 pt-3">
        Every step forward counts, Aru! You're doing paw-some 🐾✨
      </p>
    </div>
  );
}
