import type { FoodEntry, UserProfile } from "@/types";

interface MacroBarsWidgetProps {
  foodEntries: FoodEntry[];
  profile: UserProfile | null;
}

interface MacroBarProps {
  label: string;
  emoji: string;
  value: number;
  goal: number;
  unit: string;
  ocid: string;
}

function MacroBar({ label, emoji, value, goal, unit, ocid }: MacroBarProps) {
  const pct = goal > 0 ? Math.min((value / goal) * 100, 100) : 0;
  const over = goal > 0 && value > goal;
  const near = !over && pct >= 80;

  const barColor = over
    ? "bg-destructive"
    : near
      ? "bg-pink-200"
      : "bg-primary";

  return (
    <div data-ocid={ocid} className="space-y-1.5">
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold text-foreground flex items-center gap-1.5">
          <span>{emoji}</span> {label}
        </span>
        <span
          className={`text-xs font-bold ${over ? "text-destructive" : "text-muted-foreground"}`}
        >
          {Math.round(value)}
          {unit} / {goal}
          {unit}
          {over && " 🔴"}
        </span>
      </div>
      <div className="h-3 bg-muted/40 rounded-full overflow-hidden border border-border/30">
        <div
          className={`h-full rounded-full transition-smooth ${barColor}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function MacroBarsWidget({
  foodEntries,
  profile,
}: MacroBarsWidgetProps) {
  const totalCal = foodEntries.reduce((s, f) => s + f.calories, 0);
  const totalProtein = foodEntries.reduce((s, f) => s + f.proteinG, 0);
  const totalCarbs = foodEntries.reduce((s, f) => s + f.carbsG, 0);
  const totalFat = foodEntries.reduce((s, f) => s + f.fatG, 0);

  const calGoal = profile?.dailyCalorieGoal ?? 0;
  const proteinGoal = profile?.dailyProteinGoal ?? profile?.proteinTarget ?? 0;
  const carbsGoal = profile?.carbsGoal ?? 0;
  const fatGoal = profile?.fatGoal ?? 0;

  const hasGoals = calGoal > 0 || proteinGoal > 0;

  if (!hasGoals) {
    return (
      <div
        className="card-cute border border-primary/20 flex flex-col items-center gap-3 py-6 text-center"
        data-ocid="macros-widget-no-goals"
      >
        <span className="text-4xl">📊</span>
        <div>
          <p className="font-display font-bold text-base text-foreground">
            Set your daily goals!
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            Head to your Profile to set calorie & macro targets 🎯
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="card-cute border border-primary/20 space-y-4"
      data-ocid="macros-widget"
    >
      <h3 className="font-display font-bold text-base text-foreground flex items-center gap-2">
        <span>📊</span> Today's Macros
      </h3>

      <div className="space-y-3">
        <MacroBar
          label="Calories"
          emoji="🔥"
          value={totalCal}
          goal={calGoal}
          unit=" kcal"
          ocid="macro-bar-calories"
        />
        <MacroBar
          label="Protein"
          emoji="💪"
          value={totalProtein}
          goal={proteinGoal}
          unit="g"
          ocid="macro-bar-protein"
        />
        {carbsGoal > 0 && (
          <MacroBar
            label="Carbs"
            emoji="🌾"
            value={totalCarbs}
            goal={carbsGoal}
            unit="g"
            ocid="macro-bar-carbs"
          />
        )}
        {fatGoal > 0 && (
          <MacroBar
            label="Fat"
            emoji="🥑"
            value={totalFat}
            goal={fatGoal}
            unit="g"
            ocid="macro-bar-fat"
          />
        )}
      </div>
    </div>
  );
}
