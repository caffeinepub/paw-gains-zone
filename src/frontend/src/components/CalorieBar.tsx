interface MacroBarProps {
  label: string;
  value: number;
  goal: number;
  unit: string;
  color: string;
  emoji: string;
}

function MacroBar({ label, value, goal, unit, color, emoji }: MacroBarProps) {
  const pct = goal > 0 ? Math.min((value / goal) * 100, 100) : 0;
  const over = goal > 0 && value > goal;
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-semibold text-muted-foreground">
          {emoji} {label}
        </span>
        <span
          className={`text-xs font-bold ${over ? "text-destructive" : "text-foreground"}`}
        >
          {value}
          <span className="text-muted-foreground font-normal">
            {" "}
            / {goal}
            {unit}
          </span>
        </span>
      </div>
      <div className="w-full h-2.5 bg-muted rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${color} ${over ? "opacity-70" : ""}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

interface CalorieBarProps {
  calories: number;
  calorieGoal: number;
  proteinG: number;
  proteinGoal: number;
  carbsG: number;
  fatG: number;
}

export function CalorieBar({
  calories,
  calorieGoal,
  proteinG,
  proteinGoal,
  carbsG,
  fatG,
}: CalorieBarProps) {
  const caloriePct =
    calorieGoal > 0 ? Math.min((calories / calorieGoal) * 100, 100) : 0;
  const remaining = Math.max(calorieGoal - calories, 0);
  const over = calories > calorieGoal;

  return (
    <div
      className="card-cute border border-primary/20 space-y-4"
      data-ocid="calorie-bar"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-display font-semibold text-base text-foreground">
          🔥 Today's Calories
        </h3>
        <span
          className={`text-xs font-bold px-2 py-0.5 rounded-full ${
            over
              ? "bg-destructive/10 text-destructive"
              : "bg-primary/10 text-primary"
          }`}
        >
          {over ? `+${calories - calorieGoal} over` : `${remaining} left`}
        </span>
      </div>

      {/* Big calorie progress */}
      <div>
        <div className="flex items-end gap-1 mb-2">
          <span className="font-display font-bold text-3xl text-foreground">
            {calories}
          </span>
          <span className="text-sm text-muted-foreground mb-1 font-body">
            / {calorieGoal} kcal
          </span>
        </div>
        <div className="w-full h-4 bg-muted rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ${
              over ? "bg-destructive" : "gradient-accent"
            }`}
            style={{ width: `${caloriePct}%` }}
          />
        </div>
        <p className="text-xs text-muted-foreground mt-1.5 text-right">
          {Math.round(caloriePct)}% of daily goal
        </p>
      </div>

      {/* Macros */}
      <div className="space-y-2.5 pt-1 border-t border-border/30">
        <MacroBar
          label="Protein"
          value={Math.round(proteinG)}
          goal={proteinGoal}
          unit="g"
          color="bg-secondary"
          emoji="💪"
        />
        <MacroBar
          label="Carbs"
          value={Math.round(carbsG)}
          goal={200}
          unit="g"
          color="bg-accent/60"
          emoji="🌾"
        />
        <MacroBar
          label="Fat"
          value={Math.round(fatG)}
          goal={55}
          unit="g"
          color="bg-chart-3"
          emoji="🥑"
        />
      </div>
    </div>
  );
}
