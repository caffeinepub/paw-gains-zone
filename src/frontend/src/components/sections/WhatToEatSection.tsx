import { Badge } from "@/components/ui/badge";
import {
  Banana,
  Citrus,
  Droplets,
  Egg,
  Milk,
  RefreshCw,
  Sprout,
  Wheat,
} from "lucide-react";

const PRINCIPLES = [
  {
    icon: Egg,
    title: "Protein Every Meal",
    body: "Include a protein source at every single meal to build and maintain lean muscle.",
    examples: ["Eggs", "Chicken", "Paneer", "Curd", "Protein Shake"],
    tag: "Essential",
    tagClass: "bg-primary/15 text-primary border-primary/25",
  },
  {
    icon: Sprout,
    title: "Fibre 25–30g / day",
    body: "Fibre keeps you full, regulates digestion, and balances blood sugar.",
    examples: ["Vegetables", "Fruits", "Oats", "Seeds"],
    tag: "Daily Goal",
    tagClass: "bg-secondary/20 text-secondary-foreground border-secondary/30",
  },
  {
    icon: Wheat,
    title: "Smart Carbs",
    body: "Choose complex carbs for sustained energy — switch out refined grains.",
    examples: ["Brown Rice", "Whole Wheat Roti", "Oats"],
    swaps: ["Avoid white rice", "Avoid maida products"],
    tag: "Swap Smart",
    tagClass: "bg-primary/15 text-primary border-primary/25",
  },
  {
    icon: Milk,
    title: "Probiotics Daily",
    body: "Support gut health and immunity with a daily probiotic source.",
    examples: ["Curd", "Buttermilk"],
    tag: "Gut Health",
    tagClass: "bg-secondary/20 text-secondary-foreground border-secondary/30",
  },
  {
    icon: Citrus,
    title: "Vitamin C With Meals",
    body: "Pair iron-rich foods with Vitamin C to dramatically boost iron absorption.",
    examples: ["Lemon juice", "Orange", "Amla"],
    tag: "Iron Boost",
    tagClass: "bg-primary/15 text-primary border-primary/25",
  },
  {
    icon: RefreshCw,
    title: "Seed Cycling",
    body: "Follow the seed rotation protocol to naturally support hormonal balance throughout the month.",
    examples: ["Follow your rotation schedule"],
    tag: "Hormonal Balance",
    tagClass: "bg-secondary/20 text-secondary-foreground border-secondary/30",
  },
];

const HIGHLIGHTS = [
  {
    icon: Banana,
    title: "Banana Limit 🍌",
    body: "Maximum 1 banana per day — best eaten in the morning or right after your workout.",
  },
  {
    icon: Droplets,
    title: "Hydration Goal 💧",
    body: "Drink 2.5–3 litres of water every day. Hydration is fuel!",
  },
];

export function WhatToEatSection() {
  return (
    <section
      id="what-to-eat"
      data-ocid="what-to-eat-section"
      className="py-20 bg-card"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-12 text-center">
          <Badge className="mb-4 px-4 py-1.5 text-sm font-body bg-primary/15 text-primary border-primary/30 rounded-full">
            🥗 Nutrition Principles
          </Badge>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-3">
            What to Eat Guidelines 🌸
          </h2>
          <p className="font-body text-muted-foreground max-w-lg mx-auto leading-relaxed">
            Six core principles that form the foundation of your nutrition plan.
            Master these and everything else falls into place, Aru! 🐾
          </p>
        </div>

        {/* Principle cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {PRINCIPLES.map(
            ({ icon: Icon, title, body, examples, swaps, tag, tagClass }) => (
              <div
                key={title}
                data-ocid={`principle-${title.replace(/\s/g, "-").toLowerCase()}`}
                className="bg-background border border-primary/15 rounded-2xl p-6 flex flex-col gap-4 hover:-translate-y-0.5 transition-smooth shadow-subtle"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-primary" />
                  </span>
                  <span
                    className={`text-xs font-body font-semibold px-2.5 py-0.5 rounded-full border whitespace-nowrap ${tagClass}`}
                  >
                    {tag}
                  </span>
                </div>

                <div>
                  <h3 className="font-display font-bold text-base text-foreground mb-1.5">
                    {title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    {body}
                  </p>
                </div>

                <div className="mt-auto pt-2 border-t border-primary/10">
                  <div className="flex flex-wrap gap-1.5">
                    {examples.map((ex) => (
                      <span
                        key={ex}
                        className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary"
                      >
                        {ex}
                      </span>
                    ))}
                    {swaps?.map((s) => (
                      <span
                        key={s}
                        className="text-xs px-2 py-0.5 rounded-full bg-destructive/10 text-destructive/80"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ),
          )}
        </div>

        {/* Highlight callouts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {HIGHLIGHTS.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              data-ocid={`highlight-${title.replace(/\s/g, "-").toLowerCase()}`}
              className="rounded-2xl border border-primary/30 bg-primary/10 px-6 py-5 flex items-start gap-4"
            >
              <span className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-primary" />
              </span>
              <div>
                <p className="font-display font-bold text-foreground mb-1">
                  {title}
                </p>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
