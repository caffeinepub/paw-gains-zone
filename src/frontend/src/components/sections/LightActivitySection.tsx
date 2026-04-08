import { Home, Sun, Target } from "lucide-react";
import { motion } from "motion/react";

const OUTDOOR_OPTIONS = [
  { emoji: "🚶‍♀️", name: "Brisk Walk", detail: "30–45 min outdoors" },
  { emoji: "🏊‍♀️", name: "Swimming", detail: "Easy laps or water walking" },
  { emoji: "🏸", name: "Badminton", detail: "With a friend — doubles the fun" },
];

const INDOOR_OPTIONS = [
  { emoji: "🧘‍♀️", name: "Yoga", detail: "Gentle flow or yin yoga" },
  { emoji: "🤸‍♀️", name: "Stretching", detail: "Full body stretch routine" },
  {
    emoji: "🌬️",
    name: "Meditation & Breathing",
    detail: "10–20 min breathwork",
  },
];

export function LightActivitySection() {
  return (
    <section id="light-activity" className="py-20 bg-card">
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
            Day 6
          </span>
          <h2 className="font-display font-bold text-4xl text-foreground">
            🌿 Light Activity Day
          </h2>
          <p className="font-body text-muted-foreground leading-relaxed max-w-xl">
            Day 6 is your active recovery — not a workout, not a complete rest.
            Just movement that feels good and keeps your body gently in motion.
            You deserve this soft day, Aru. 🌸
          </p>
        </motion.div>

        {/* Step target */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl px-6 py-5 flex items-center gap-5 border border-primary/30 bg-primary/10"
        >
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 bg-primary/20">
            <Target className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="font-display font-bold text-foreground text-lg">
              Daily Step Target: 6,000–8,000 steps 🐾
            </p>
            <p className="font-body text-sm text-muted-foreground mt-0.5">
              That's all you need today. Move, breathe, and be kind to yourself.
            </p>
          </div>
        </motion.div>

        {/* Activity cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Outdoor */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-primary/20 bg-background p-6 flex flex-col gap-4 shadow-subtle"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-primary/15">
                <Sun className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-display font-bold text-foreground">
                Outdoor Options 🌤️
              </h3>
            </div>
            <div className="flex flex-col gap-3">
              {OUTDOOR_OPTIONS.map((opt, i) => (
                <motion.div
                  key={opt.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl border border-border hover:border-primary/30 transition-smooth"
                >
                  <span className="text-xl">{opt.emoji}</span>
                  <div>
                    <p className="font-display font-semibold text-sm text-foreground">
                      {opt.name}
                    </p>
                    <p className="font-body text-xs text-muted-foreground">
                      {opt.detail}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Indoor */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-secondary/25 bg-background p-6 flex flex-col gap-4 shadow-subtle"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-secondary/20">
                <Home className="w-5 h-5 text-secondary-foreground" />
              </div>
              <h3 className="font-display font-bold text-foreground">
                Indoor Options 🏠
              </h3>
            </div>
            <div className="flex flex-col gap-3">
              {INDOOR_OPTIONS.map((opt, i) => (
                <motion.div
                  key={opt.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl border border-border hover:border-primary/30 transition-smooth"
                >
                  <span className="text-xl">{opt.emoji}</span>
                  <div>
                    <p className="font-display font-semibold text-sm text-foreground">
                      {opt.name}
                    </p>
                    <p className="font-body text-xs text-muted-foreground">
                      {opt.detail}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Motivational message */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center rounded-2xl p-8 border border-primary/20 bg-primary/5"
        >
          <p className="font-display font-bold text-2xl text-foreground">
            Rest is not giving up — it's levelling up. 🌙🐾
          </p>
          <p className="font-body text-muted-foreground mt-2 text-sm max-w-md mx-auto">
            Your muscles repair and grow on days like this. Light movement keeps
            blood flowing without adding stress. You're exactly where you need
            to be. 💖
          </p>
        </motion.div>
      </div>
    </section>
  );
}
