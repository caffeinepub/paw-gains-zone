import { Badge } from "@/components/ui/badge";
import { Beef, Candy, Droplets, Flame } from "lucide-react";

const TARGETS = [
  {
    icon: Flame,
    value: "1400",
    unit: "kcal",
    label: "Calories / day",
    range: "Target: 1300–1500 kcal",
    colorClass: "text-orange-500",
    bgClass: "bg-orange-50 border-orange-200",
    glowStyle: { boxShadow: "0 0 24px oklch(0.72 0.16 340 / 0.15)" },
  },
  {
    icon: Beef,
    value: "95",
    unit: "g",
    label: "Protein / day",
    range: "Target: 90–100g",
    colorClass: "text-primary",
    bgClass: "bg-primary/5 border-primary/20",
    glowStyle: { boxShadow: "0 0 24px oklch(0.72 0.16 340 / 0.12)" },
  },
  {
    icon: Droplets,
    value: "4",
    unit: "tsp",
    label: "Oil / day",
    range: "Max 3–4 tsp • Avoid butter, mayo, creamy sauces",
    colorClass: "text-yellow-600",
    bgClass: "bg-yellow-50 border-yellow-200",
    glowStyle: { boxShadow: "0 0 24px rgba(234,179,8,0.12)" },
  },
  {
    icon: Candy,
    value: "25",
    unit: "g",
    label: "Sugar / day",
    range: "Max 20–25g • No cold drinks, juices, sweets",
    colorClass: "text-primary",
    bgClass: "bg-primary/8 border-primary/25",
    glowStyle: { boxShadow: "0 0 24px oklch(0.72 0.16 340 / 0.15)" },
  },
];

export function NutritionTargetsSection() {
  return (
    <section
      id="nutrition-targets"
      data-ocid="nutrition-targets-section"
      className="py-20 bg-background"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-12 text-center">
          <Badge className="mb-4 px-4 py-1.5 text-sm font-body bg-primary/15 text-primary border-primary/30 rounded-full">
            📊 Daily Targets
          </Badge>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-3">
            Daily Nutrition Targets 🌸
          </h2>
          <p className="font-body text-muted-foreground max-w-lg mx-auto leading-relaxed">
            These numbers are your daily compass — stay within range and you'll
            see results! Consistency beats perfection every time, Aru! 🐾
          </p>
        </div>

        {/* Stat cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {TARGETS.map(
            ({
              icon: Icon,
              value,
              unit,
              label,
              range,
              colorClass,
              bgClass,
              glowStyle,
            }) => (
              <div
                key={label}
                data-ocid={`nutrition-stat-${label.replace(/\s/g, "-").toLowerCase()}`}
                className={`relative border rounded-2xl p-6 flex flex-col gap-4 transition-smooth hover:-translate-y-1 ${bgClass}`}
                style={glowStyle}
              >
                {/* Icon badge */}
                <span className="w-11 h-11 rounded-xl bg-background/80 border border-primary/15 flex items-center justify-center self-start shadow-subtle">
                  <Icon className={`w-5 h-5 ${colorClass}`} />
                </span>

                {/* Big number */}
                <div className="flex items-baseline gap-1.5">
                  <span
                    className={`font-display font-bold text-5xl leading-none ${colorClass}`}
                  >
                    {value}
                  </span>
                  <span className="font-display font-semibold text-xl text-muted-foreground">
                    {unit}
                  </span>
                </div>

                {/* Label */}
                <div>
                  <p className="font-display font-semibold text-base text-foreground mb-1">
                    {label}
                  </p>
                  <p className="font-body text-xs text-muted-foreground leading-relaxed">
                    {range}
                  </p>
                </div>
              </div>
            ),
          )}
        </div>

        {/* Tracking tip */}
        <div
          data-ocid="tracking-tip"
          className="rounded-2xl border border-primary/30 bg-primary/10 px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center gap-4"
        >
          <span className="text-2xl shrink-0">💡</span>
          <div>
            <p className="font-display font-semibold text-foreground mb-0.5">
              Game-changer tip 🐾
            </p>
            <p className="font-body text-sm text-muted-foreground leading-relaxed">
              Track everything you eat using{" "}
              <span className="text-primary font-semibold">MyFitnessPal</span>,{" "}
              <span className="text-primary font-semibold">HealthifyMe</span>,
              or <span className="text-primary font-semibold">Chronometer</span>{" "}
              — this is a game changer for staying consistent! 🌟
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
