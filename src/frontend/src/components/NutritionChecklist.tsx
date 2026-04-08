import type { NutritionChecklist } from "@/types";

interface NutritionChecklistProps {
  checklist: NutritionChecklist | null | undefined;
  onToggle: (
    key: keyof Omit<
      NutritionChecklist,
      "id" | "date" | "mood" | "waterGlasses"
    >,
  ) => void;
  isPending: boolean;
  waterGlasses: number;
  onWaterChange: (glasses: number) => void;
}

const ITEMS: {
  key: keyof Omit<NutritionChecklist, "id" | "date" | "mood" | "waterGlasses">;
  label: string;
  description: string;
  emoji: string;
}[] = [
  {
    key: "proteinHit",
    label: "Hit protein goal",
    description: "95g+ protein today 💪",
    emoji: "🥩",
  },
  {
    key: "vegetablesEaten",
    label: "Ate vegetables",
    description: "25g+ fiber / greens 🥦",
    emoji: "🥗",
  },
  {
    key: "avoidedJunk",
    label: "Avoided junk food",
    description: "No hidden calorie bombs 🚫",
    emoji: "🙅‍♀️",
  },
];

export function NutritionChecklistWidget({
  checklist,
  onToggle,
  isPending,
  waterGlasses,
  onWaterChange,
}: NutritionChecklistProps) {
  const completedCount =
    ITEMS.filter((item) => checklist?.[item.key]).length +
    (waterGlasses >= 8 ? 1 : 0);

  return (
    <div
      className="card-cute border border-secondary/30 space-y-3"
      data-ocid="nutrition-checklist"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-display font-semibold text-base text-foreground">
          ✅ Daily Goals
        </h3>
        <span className="text-xs font-bold bg-secondary/20 text-secondary-foreground px-2 py-0.5 rounded-full">
          {completedCount}/4 done
        </span>
      </div>

      <div className="space-y-2">
        {ITEMS.map((item) => {
          const checked = checklist?.[item.key] ?? false;
          return (
            <button
              type="button"
              key={item.key}
              data-ocid={`checklist-${item.key}`}
              onClick={() => !isPending && onToggle(item.key)}
              disabled={isPending}
              className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-smooth text-left ${
                checked
                  ? "bg-primary/10 border-primary/40"
                  : "bg-muted/30 border-border/40 hover:bg-muted/50"
              }`}
            >
              <span className="text-xl">{item.emoji}</span>
              <div className="flex-1 min-w-0">
                <p
                  className={`text-sm font-semibold ${
                    checked ? "text-primary line-through" : "text-foreground"
                  }`}
                >
                  {item.label}
                </p>
                <p className="text-xs text-muted-foreground">
                  {item.description}
                </p>
              </div>
              <span className="text-lg flex-shrink-0">
                {checked ? "✅" : "⬜"}
              </span>
            </button>
          );
        })}

        {/* Water tracker */}
        <div className="flex items-center gap-3 p-3 rounded-xl border border-border/40 bg-muted/30">
          <span className="text-xl">💧</span>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-foreground">
              Water glasses
            </p>
            <p className="text-xs text-muted-foreground">Goal: 8 glasses</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              data-ocid="water-minus"
              onClick={() => onWaterChange(Math.max(0, waterGlasses - 1))}
              className="w-7 h-7 rounded-full bg-muted border border-border/40 text-foreground font-bold text-sm flex items-center justify-center hover:bg-primary/10 transition-smooth"
            >
              −
            </button>
            <span
              className={`font-display font-bold text-base w-5 text-center ${
                waterGlasses >= 8 ? "text-primary" : "text-foreground"
              }`}
            >
              {waterGlasses}
            </span>
            <button
              type="button"
              data-ocid="water-plus"
              onClick={() => onWaterChange(Math.min(12, waterGlasses + 1))}
              className="w-7 h-7 rounded-full bg-primary/10 border border-primary/30 text-primary font-bold text-sm flex items-center justify-center hover:bg-primary/20 transition-smooth"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
