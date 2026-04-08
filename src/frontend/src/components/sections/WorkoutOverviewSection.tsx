import { Dumbbell, RefreshCw, Wind, Zap } from "lucide-react";
import { motion } from "motion/react";

const SCHEDULE = [
  { day: "Day 1", label: "Lower Body", emoji: "🦵", accent: true },
  { day: "Day 2", label: "Upper Body", emoji: "💪", accent: false },
  { day: "Day 3", label: "Fun Cardio", emoji: "🏃‍♀️", accent: false },
  { day: "Day 4", label: "Lower Body Variation", emoji: "🍑", accent: true },
  { day: "Day 5", label: "Upper Body + Cardio", emoji: "🏋️", accent: false },
  { day: "Day 6", label: "Light Activity", emoji: "🌿", accent: false },
  { day: "Day 7", label: "Rest & Recover", emoji: "💤", accent: false },
];

const RULES = [
  {
    icon: Dumbbell,
    title: "Sets & Reps",
    description:
      "Unless stated otherwise, aim for 3 sets of 10–15 reps per exercise. Keep form clean — quality beats quantity.",
  },
  {
    icon: Zap,
    title: "Weight Choice",
    description:
      "Start at a moderate weight. Only increase when the last set of your current weight feels too easy.",
  },
  {
    icon: RefreshCw,
    title: "Failure Rule",
    description:
      "On compound exercises, the last set can go to near failure — push yourself but stay safe and in control.",
  },
  {
    icon: Wind,
    title: "Drop Set",
    description:
      "When a drop set is marked, reduce weight by 20–30% immediately after your last set and keep going for more reps.",
  },
];

export function WorkoutOverviewSection() {
  return (
    <section id="workout-overview" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-14">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center flex flex-col gap-3"
        >
          <span className="text-sm font-display font-semibold uppercase tracking-widest text-primary">
            🗓️ Your Weekly Blueprint
          </span>
          <h2 className="font-display font-bold text-4xl text-foreground">
            7-Day Workout Schedule 🐾
          </h2>
          <p className="font-body text-muted-foreground max-w-xl mx-auto">
            A balanced week built to strengthen your lower body, tone your upper
            body, keep cardio fun, and make rest feel earned. You've SO got
            this!
          </p>
        </motion.div>

        {/* Schedule grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
          {SCHEDULE.map((item, i) => (
            <motion.div
              key={item.day}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              data-ocid={`schedule-day-${i + 1}`}
              className="rounded-2xl p-4 flex flex-col gap-2 border transition-smooth hover:scale-105 shadow-subtle"
              style={{
                background: item.accent
                  ? "oklch(0.72 0.16 340 / 0.12)"
                  : "oklch(0.96 0.03 280 / 0.8)",
                borderColor: item.accent
                  ? "oklch(0.72 0.16 340 / 0.4)"
                  : "oklch(0.9 0.06 320)",
              }}
            >
              <div className="text-2xl">{item.emoji}</div>
              <p
                className="font-display text-xs font-semibold uppercase tracking-wider"
                style={{
                  color: item.accent
                    ? "oklch(0.58 0.2 340)"
                    : "oklch(0.5 0.04 280)",
                }}
              >
                {item.day}
              </p>
              <p className="font-body text-sm text-foreground leading-snug">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Training Rules */}
        <div className="flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h3 className="font-display font-bold text-2xl text-foreground">
              Training Rules to Follow 📋
            </h3>
            <p className="text-muted-foreground font-body text-sm mt-1">
              These apply to every workout unless a specific exercise says
              otherwise. Memorise these, Aru! 🐾
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {RULES.map((rule, i) => (
              <motion.div
                key={rule.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="rounded-2xl p-5 border border-border bg-background flex flex-col gap-3 hover:border-primary/40 transition-smooth shadow-subtle"
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-primary/15">
                  <rule.icon className="w-5 h-5 text-primary" />
                </div>
                <h4 className="font-display font-semibold text-foreground">
                  {rule.title}
                </h4>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {rule.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
