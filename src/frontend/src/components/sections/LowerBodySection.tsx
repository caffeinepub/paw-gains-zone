import { Link } from "@tanstack/react-router";
import { ChevronDown, ExternalLink, Footprints, Star } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

interface Exercise {
  name: string;
  sets: string;
  note?: string;
  starred?: boolean;
  dropSet?: boolean;
}

const DAY1: Exercise[] = [
  { name: "Leg Press", sets: "3×12", note: "Last set until tired" },
  {
    name: "Seated Leg Curl",
    sets: "3×12",
    note: "Last set — drop set",
    dropSet: true,
  },
  { name: "Leg Extension", sets: "3×12" },
  {
    name: "Hip Abduction Machine",
    sets: "3×15",
    note: "Last set until the burn 🔥",
    starred: true,
  },
  { name: "Calf Raises", sets: "3×15" },
];

const DAY4: Exercise[] = [
  { name: "Leg Press", sets: "3×12", note: "Last set until tired" },
  {
    name: "Seated Leg Curl",
    sets: "3×12",
    note: "Last set — drop set",
    dropSet: true,
  },
  { name: "Leg Extension", sets: "3×12" },
  {
    name: "Hip Abduction Machine",
    sets: "3×15",
    note: "Last set until the burn 🔥",
    starred: true,
  },
  { name: "Hip Adduction", sets: "2–3×12–15", note: "Light weight" },
  { name: "Calf Raises", sets: "3×15" },
  {
    name: "Glute Kickback (Optional)",
    sets: "3×15",
    note: "Optional add-on 🍑",
  },
];

function ExerciseRow({ ex, index }: { ex: Exercise; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
      className="flex items-start gap-4 px-4 py-3 rounded-xl border border-border bg-background hover:border-primary/30 transition-smooth group"
    >
      <div className="mt-0.5 w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 font-display font-bold text-xs bg-primary/15 text-primary">
        {index + 1}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-display font-semibold text-foreground text-sm">
            {ex.name}
          </span>
          {ex.starred && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-display font-semibold bg-primary/15 text-primary">
              <Star className="w-3 h-3 fill-current" /> Important
            </span>
          )}
          {ex.dropSet && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-display font-semibold bg-secondary/20 text-secondary-foreground">
              Drop Set
            </span>
          )}
        </div>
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
            data-ocid={`lower-body-exercise-link-${ex.name.replace(/\s/g, "-").toLowerCase()}`}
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

function DayPanel({ exercises, day }: { exercises: Exercise[]; day: string }) {
  return (
    <div className="flex flex-col gap-3">
      {exercises.map((ex, i) => (
        <ExerciseRow key={ex.name} ex={ex} index={i} />
      ))}
      {/* Finish note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: exercises.length * 0.06 + 0.2 }}
        className="flex items-center gap-3 mt-2 px-4 py-3 rounded-xl border border-dashed border-primary/30 bg-primary/5"
      >
        <Footprints className="w-4 h-4 flex-shrink-0 text-primary" />
        <span className="font-body text-sm text-muted-foreground">
          {day === "day1"
            ? "Finish with 10–15 min treadmill walk 🚶‍♀️"
            : "Finish with 10–15 min treadmill walk or light cool-down stretch 🌿"}
        </span>
      </motion.div>
    </div>
  );
}

export function LowerBodySection() {
  const [activeDay, setActiveDay] = useState<"day1" | "day4">("day1");

  return (
    <section id="lower-body" className="py-20 bg-background">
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
            Days 1 & 4
          </span>
          <h2 className="font-display font-bold text-4xl text-foreground">
            🦵 Lower Body Workouts
          </h2>
          <p className="font-body text-muted-foreground leading-relaxed">
            Two lower body sessions per week to strengthen your glutes, quads,
            hamstrings, and calves. Day 4 adds variation to keep things
            interesting and target more muscle angles. You'll feel so strong,
            Aru! 🌸
          </p>
        </motion.div>

        {/* Tab toggle */}
        <div className="flex rounded-2xl p-1 gap-1 w-fit bg-primary/10 border border-primary/20">
          {(["day1", "day4"] as const).map((d) => (
            <button
              key={d}
              type="button"
              data-ocid={`lower-body-tab-${d}`}
              onClick={() => setActiveDay(d)}
              className="px-5 py-2 rounded-xl font-display font-semibold text-sm transition-smooth"
              style={
                activeDay === d
                  ? {
                      background: "oklch(0.72 0.16 340)",
                      color: "oklch(0.98 0 0)",
                    }
                  : {
                      color: "oklch(0.5 0.08 340)",
                    }
              }
            >
              {d === "day1" ? "Day 1 — Core Session" : "Day 4 — Variation"}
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
          >
            <DayPanel
              exercises={activeDay === "day1" ? DAY1 : DAY4}
              day={activeDay}
            />
          </motion.div>
        </AnimatePresence>

        {/* Tip callout */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl px-6 py-5 flex items-start gap-4 bg-primary/10 border border-primary/30"
        >
          <ChevronDown className="w-5 h-5 mt-0.5 flex-shrink-0 text-primary" />
          <div>
            <p className="font-display font-semibold text-foreground text-sm">
              Hip Abduction is your most important exercise ⭐
            </p>
            <p className="font-body text-xs text-muted-foreground mt-1">
              This movement targets the outer glutes and hip stabilisers —
              muscles that most people neglect. Don't skip the last set burn! 🔥
            </p>
          </div>
        </motion.div>

        {/* Navigate to exercise library */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <Link
            to="/exercises"
            data-ocid="lower-body-view-all-exercises"
            className="inline-flex items-center gap-2 text-sm font-display font-semibold text-primary hover:text-primary/80 underline underline-offset-2 transition-smooth"
          >
            <ExternalLink className="w-4 h-4" />
            View full exercise guide with videos & tips 🐾
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
