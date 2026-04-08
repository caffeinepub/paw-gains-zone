import { Link } from "@tanstack/react-router";
import {
  Clock,
  ExternalLink,
  Footprints,
  Headphones,
  Heart,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

interface Exercise {
  name: string;
  sets: string;
  category: "pull" | "push";
  note?: string;
}

const DAY2: Exercise[] = [
  { name: "Lat Pulldown", sets: "3×12", category: "pull" },
  { name: "Seated Row", sets: "3×12", category: "pull" },
  { name: "Chest Press", sets: "3×10", category: "push" },
  { name: "Shoulder Press", sets: "3×10", category: "push" },
  { name: "Tricep Pushdown", sets: "3×12", category: "push" },
];

const DAY5: Exercise[] = [
  { name: "Lat Pulldown", sets: "3×12", category: "pull" },
  { name: "Seated Row", sets: "3×12", category: "pull" },
  {
    name: "Bicep Curl",
    sets: "3×12",
    category: "pull",
    note: "Added on Day 5 💪",
  },
  { name: "Chest Press", sets: "3×10", category: "push" },
  { name: "Shoulder Press", sets: "3×10", category: "push" },
  { name: "Tricep Pushdown", sets: "3×12", category: "push" },
];

const GYM_TIPS = [
  {
    icon: Headphones,
    title: "Wear Earphones",
    description:
      "Music genuinely boosts workout performance. Build a hype playlist that gets you in the zone — it makes hard sets feel possible.",
  },
  {
    icon: Clock,
    title: "Go at Quiet Times",
    description:
      "Early morning or mid-afternoon tends to be quieter. Less crowding means less waiting, better focus, and zero awkward eye contact.",
  },
  {
    icon: Heart,
    title: "No Comparing",
    description:
      "Your journey is yours. Someone else's body, pace, or weights have zero to do with yours. Keep your eyes on your own beautiful progress.",
  },
];

function ExerciseRow({ ex, index }: { ex: Exercise; index: number }) {
  const isPull = ex.category === "pull";
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
      className="flex items-start gap-4 px-4 py-3 rounded-xl border border-border bg-background hover:border-primary/30 transition-smooth"
    >
      <div
        className="mt-0.5 px-2 py-0.5 rounded-md flex items-center justify-center flex-shrink-0 font-display font-bold text-xs uppercase"
        style={
          isPull
            ? {
                background: "oklch(0.8 0.12 280 / 0.22)",
                color: "oklch(0.45 0.14 280)",
              }
            : {
                background: "oklch(0.72 0.16 340 / 0.18)",
                color: "oklch(0.58 0.2 340)",
              }
        }
      >
        {isPull ? "Pull" : "Push"}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-display font-semibold text-foreground text-sm">
          {ex.name}
        </p>
        <div className="flex items-center gap-3 mt-0.5 flex-wrap">
          <span className="font-mono text-xs font-semibold text-primary">
            {ex.sets}
          </span>
          {ex.note && (
            <span className="font-body text-xs text-muted-foreground italic">
              {ex.note}
            </span>
          )}
          <Link
            to="/exercises"
            data-ocid={`upper-body-exercise-link-${ex.name.replace(/\s/g, "-").toLowerCase()}`}
            className="inline-flex items-center gap-1 text-xs font-display font-semibold text-primary hover:text-primary/80 transition-smooth ml-auto"
          >
            <ExternalLink className="w-3 h-3" />
            How to
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export function UpperBodySection() {
  const [activeDay, setActiveDay] = useState<"day2" | "day5">("day2");
  const exercises = activeDay === "day2" ? DAY2 : DAY5;

  return (
    <section id="upper-body" className="py-20 bg-card">
      <div className="max-w-4xl mx-auto px-6 flex flex-col gap-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-3"
        >
          <span className="text-sm font-display font-semibold uppercase tracking-widest text-primary">
            Days 2 & 5
          </span>
          <h2 className="font-display font-bold text-4xl text-foreground">
            💪 Upper Body Workouts
          </h2>
          <p className="font-body text-muted-foreground leading-relaxed">
            These sessions focus on both pulling muscles (back, biceps) and
            pushing muscles (chest, shoulders, triceps). Day 5 adds bicep curls
            and finishes with cardio. You'll look amazing, Aru! 🌸
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex rounded-2xl p-1 gap-1 w-fit bg-primary/10 border border-primary/20">
          {(["day2", "day5"] as const).map((d) => (
            <button
              key={d}
              type="button"
              data-ocid={`upper-body-tab-${d}`}
              onClick={() => setActiveDay(d)}
              className="px-5 py-2 rounded-xl font-display font-semibold text-sm transition-smooth"
              style={
                activeDay === d
                  ? {
                      background: "oklch(0.72 0.16 340)",
                      color: "oklch(0.98 0 0)",
                    }
                  : { color: "oklch(0.5 0.08 340)" }
              }
            >
              {d === "day2"
                ? "Day 2 — Pull & Push"
                : "Day 5 — Full Upper + Cardio"}
            </button>
          ))}
        </div>

        {/* Exercise list */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDay}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col gap-3"
          >
            {exercises.map((ex, i) => (
              <ExerciseRow
                key={`${ex.name}-${ex.category}`}
                ex={ex}
                index={i}
              />
            ))}
            {/* Treadmill finish */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: exercises.length * 0.06 + 0.2 }}
              className="flex items-center gap-3 mt-2 px-4 py-3 rounded-xl border border-dashed border-primary/30 bg-primary/5"
            >
              <Footprints className="w-4 h-4 flex-shrink-0 text-primary" />
              <span className="font-body text-sm text-muted-foreground">
                {activeDay === "day2"
                  ? "Finish with 15–20 min treadmill walk 🏃‍♀️"
                  : "Finish with 15–20 min treadmill walk or cardio of your choice 🔥"}
              </span>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Navigate to exercise library */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <Link
            to="/exercises"
            data-ocid="upper-body-view-all-exercises"
            className="inline-flex items-center gap-2 text-sm font-display font-semibold text-primary hover:text-primary/80 underline underline-offset-2 transition-smooth"
          >
            <ExternalLink className="w-4 h-4" />
            View full exercise guide with videos & tips 🐾
          </Link>
        </motion.div>

        {/* Gym Tips */}
        <div className="flex flex-col gap-5 pt-4 border-t border-primary/20">
          <motion.h3
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-display font-bold text-2xl text-foreground"
          >
            Gym Tips for You 💡
          </motion.h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {GYM_TIPS.map((tip, i) => (
              <motion.div
                key={tip.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="rounded-2xl p-5 border border-border bg-background flex flex-col gap-3 hover:border-primary/40 transition-smooth shadow-subtle"
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-primary/15">
                  <tip.icon className="w-5 h-5 text-primary" />
                </div>
                <h4 className="font-display font-semibold text-foreground">
                  {tip.title}
                </h4>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {tip.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
