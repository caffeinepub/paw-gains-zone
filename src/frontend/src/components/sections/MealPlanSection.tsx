import { Badge } from "@/components/ui/badge";
import { Clock, Dumbbell, Moon, School, Sunrise } from "lucide-react";

const DAILY_RHYTHM = [
  {
    icon: Sunrise,
    time: "7:00 AM",
    title: "Chia Seeds Water",
    detail:
      "1 tsp chia seeds soaked in water — drink before breakfast to kickstart digestion.",
  },
  {
    icon: School,
    time: "8:30 AM",
    title: "School Tiffin",
    detail: "Chia pudding with a protein source — fuel for the morning ahead.",
  },
  {
    icon: Dumbbell,
    time: "Post-Gym",
    title: "Post-Workout Protein",
    detail:
      "Protein shake, chicken, paneer, or eggs within 30–45 minutes after training.",
  },
  {
    icon: Moon,
    time: "8:30 PM",
    title: "Dinner",
    detail:
      "Light, protein-rich meal — easy on digestion, great for overnight recovery.",
  },
];

interface MealDay {
  day: string;
  shortDay: string;
  breakfast: string;
  snack: string;
  postGym: string;
  dinner: string;
}

const MEAL_PLAN: MealDay[] = [
  {
    day: "Monday",
    shortDay: "Mon",
    breakfast: "Oats with fruit + nuts",
    snack: "Apple + peanut butter",
    postGym: "Protein shake + boiled egg",
    dinner: "Grilled chicken + veggies + small roti",
  },
  {
    day: "Tuesday",
    shortDay: "Tue",
    breakfast: "Whole wheat toast + eggs",
    snack: "Handful of nuts + curd",
    postGym: "Paneer bhurji + roti",
    dinner: "Dal + brown rice + sabzi",
  },
  {
    day: "Wednesday",
    shortDay: "Wed",
    breakfast: "Greek yogurt + granola",
    snack: "Banana + protein bar",
    postGym: "Chicken wrap",
    dinner: "Idli + sambar + egg",
  },
  {
    day: "Thursday",
    shortDay: "Thu",
    breakfast: "Poha with veggies + curd",
    snack: "Orange + almonds",
    postGym: "Protein shake + boiled eggs",
    dinner: "Grilled fish + salad + rice",
  },
  {
    day: "Friday",
    shortDay: "Fri",
    breakfast: "Whole wheat paratha + eggs",
    snack: "Makhana",
    postGym: "Protein shake",
    dinner: "Rajma + brown rice + salad",
  },
  {
    day: "Saturday",
    shortDay: "Sat",
    breakfast: "Smoothie bowl + granola",
    snack: "Sprouts chaat",
    postGym: "Paneer tikka + roti",
    dinner: "Khichdi + curd",
  },
  {
    day: "Sunday",
    shortDay: "Sun",
    breakfast: "Egg omelette + whole wheat toast",
    snack: "Fruit bowl",
    postGym: "Rest day — light snack",
    dinner: "Chicken curry + brown rice",
  },
];

const COL_HEADERS = [
  { key: "breakfast" as const, label: "Breakfast / Tiffin", emoji: "🌅" },
  { key: "snack" as const, label: "Snack", emoji: "🍎" },
  { key: "postGym" as const, label: "Post-Gym", emoji: "💪" },
  { key: "dinner" as const, label: "Dinner", emoji: "🌙" },
];

export function MealPlanSection() {
  return (
    <section
      id="meal-plan"
      data-ocid="meal-plan-section"
      className="py-20 bg-background"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-12 text-center">
          <Badge className="mb-4 px-4 py-1.5 text-sm font-body bg-primary/15 text-primary border-primary/30 rounded-full">
            🗓️ Weekly Plan
          </Badge>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-3">
            7-Day Meal Plan 🌸
          </h2>
          <p className="font-body text-muted-foreground max-w-lg mx-auto leading-relaxed">
            A full week of balanced, delicious meals designed around your
            training schedule and nutrition targets. Yummy! 🐾
          </p>
        </div>

        {/* Daily Rhythm Timeline */}
        <div className="mb-14">
          <h3 className="font-display font-semibold text-lg text-foreground mb-6 flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            Daily Rhythm ✨
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DAILY_RHYTHM.map(({ icon: Icon, time, title, detail }, i) => (
              <div
                key={title}
                data-ocid={`rhythm-${i}`}
                className="relative bg-card border border-primary/15 rounded-2xl px-5 py-5 flex flex-col gap-3 shadow-subtle"
              >
                {/* Timeline connector line (desktop) */}
                {i < DAILY_RHYTHM.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-[2.375rem] left-full w-4 border-t border-dashed border-primary/30 z-10"
                    aria-hidden="true"
                  />
                )}
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-primary/15 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-primary" />
                  </span>
                  <span className="font-display font-bold text-primary text-sm">
                    {time}
                  </span>
                </div>
                <div>
                  <p className="font-display font-semibold text-sm text-foreground mb-1">
                    {title}
                  </p>
                  <p className="font-body text-xs text-muted-foreground leading-relaxed">
                    {detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Meal Plan Table — desktop */}
        <div className="hidden md:block rounded-2xl overflow-hidden border border-primary/20 shadow-warm">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-primary/10 border-b border-primary/20">
                <th className="text-left px-5 py-4 font-display font-semibold text-foreground w-24">
                  Day
                </th>
                {COL_HEADERS.map(({ label, emoji }) => (
                  <th
                    key={label}
                    className="text-left px-4 py-4 font-display font-semibold text-foreground"
                  >
                    {emoji} {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MEAL_PLAN.map((row, i) => (
                <tr
                  key={row.day}
                  data-ocid={`meal-row-${row.shortDay.toLowerCase()}`}
                  className={`border-b border-primary/10 transition-smooth hover:bg-primary/5 ${
                    i % 2 === 0 ? "bg-background" : "bg-primary/5"
                  }`}
                >
                  <td className="px-5 py-4 font-display font-bold text-primary whitespace-nowrap">
                    <span className="block text-xs text-muted-foreground font-normal mb-0.5">
                      Day {i + 1}
                    </span>
                    {row.day}
                  </td>
                  {COL_HEADERS.map(({ key }) => (
                    <td
                      key={key}
                      className="px-4 py-4 font-body text-sm text-foreground/85 leading-relaxed"
                    >
                      {row[key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Meal Plan Cards — mobile */}
        <div className="md:hidden space-y-4">
          {MEAL_PLAN.map((row, i) => (
            <div
              key={row.day}
              data-ocid={`meal-card-${row.shortDay.toLowerCase()}`}
              className="bg-card border border-primary/15 rounded-2xl overflow-hidden shadow-subtle"
            >
              <div className="bg-primary/15 border-b border-primary/20 px-5 py-3 flex items-center gap-3">
                <span className="font-display font-bold text-primary">
                  {row.day}
                </span>
                <span className="text-xs text-muted-foreground font-body">
                  Day {i + 1}
                </span>
              </div>
              <div className="divide-y divide-primary/10">
                {COL_HEADERS.map(({ key, label, emoji }) => (
                  <div key={key} className="px-5 py-3 flex items-start gap-3">
                    <span className="text-sm mt-0.5 shrink-0">{emoji}</span>
                    <div className="min-w-0">
                      <p className="font-display font-semibold text-xs text-muted-foreground mb-0.5">
                        {label}
                      </p>
                      <p className="font-body text-sm text-foreground leading-relaxed">
                        {row[key]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
