import { AlertTriangle, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

interface CardioCard {
  id: string;
  emoji: string;
  title: string;
  subtitle: string;
  content: React.ReactNode;
}

const WEEKLY_ROTATION = [
  { week: "Week 1", mode: "Level Up Walk" },
  { week: "Week 2", mode: "Interval Game" },
  { week: "Week 3", mode: "Target Challenge" },
  { week: "Week 4", mode: "HYROX Fun Mode" },
];

function LevelDetail() {
  const levels = [
    { n: 1, speed: "4.0", incline: "0" },
    { n: 2, speed: "5.0", incline: "2" },
    { n: 3, speed: "5.5", incline: "4" },
    { n: 4, speed: "4.0", incline: "6" },
  ];
  return (
    <div className="mt-3 flex flex-col gap-2">
      <p className="font-body text-sm text-muted-foreground">
        4 levels × 5 min each
      </p>
      <div className="grid grid-cols-4 gap-2 mt-1">
        {levels.map((lv) => (
          <div
            key={lv.n}
            className="rounded-xl p-3 text-center border border-primary/20 bg-primary/5"
          >
            <p className="font-display font-bold text-xs text-muted-foreground mb-1">
              Lv. {lv.n}
            </p>
            <p className="font-display font-bold text-sm text-foreground">
              {lv.speed}
            </p>
            <p className="text-xs text-muted-foreground">speed</p>
            <p className="font-display font-bold text-sm mt-1 text-primary">
              {lv.incline}%
            </p>
            <p className="text-xs text-muted-foreground">incline</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function IntervalDetail() {
  return (
    <div className="mt-3 flex flex-col gap-2">
      <div className="flex gap-3">
        <div className="flex-1 rounded-xl p-3 border border-primary/20 bg-primary/5 text-center">
          <p className="font-display text-xs font-semibold text-muted-foreground uppercase">
            Fast
          </p>
          <p className="font-display font-bold text-foreground mt-1">5.5–6.5</p>
          <p className="text-xs text-muted-foreground">speed • 1 min</p>
        </div>
        <div className="flex-1 rounded-xl p-3 border border-secondary/30 bg-secondary/10 text-center">
          <p className="font-display text-xs font-semibold text-muted-foreground uppercase">
            Slow
          </p>
          <p className="font-display font-bold text-foreground mt-1">3.5–4.0</p>
          <p className="text-xs text-muted-foreground">speed • 2 min</p>
        </div>
      </div>
      <p className="font-body text-sm text-muted-foreground">
        Repeat for 8–10 rounds total
      </p>
    </div>
  );
}

function TargetDetail() {
  return (
    <div className="mt-3 flex flex-col gap-2">
      <p className="font-body text-sm text-muted-foreground">
        Hit whichever comes first:
      </p>
      <div className="flex gap-2 flex-wrap">
        {["🔥 150 calories", "📍 2 km", "⏱ 25 minutes"].map((t) => (
          <span
            key={t}
            className="px-3 py-1.5 rounded-full font-display text-sm font-semibold border border-primary/30 text-primary"
          >
            {t}
          </span>
        ))}
      </div>
      <p className="font-body text-xs text-muted-foreground italic">
        Great for days when you don't feel like counting — just hit a target and
        you're done!
      </p>
    </div>
  );
}

function HyroxDetail() {
  return (
    <div className="mt-3 flex flex-col gap-2">
      <p className="font-body text-sm text-muted-foreground">
        Pick one each time:
      </p>
      <ul className="flex flex-col gap-1.5">
        {[
          "🚣 Rowing machine — 500m × 2 sets",
          "⛷ Ski Erg — 30 sec fast / 60 sec slow × 6 rounds",
          "🛷 Sled Push — 3 rounds moderate effort",
        ].map((item) => (
          <li
            key={item}
            className="font-body text-sm text-foreground flex items-start gap-2"
          >
            <span className="mt-0.5">{item.slice(0, 2)}</span>
            <span>{item.slice(3)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DistractionDetail() {
  return (
    <div className="mt-3">
      <p className="font-body text-sm text-muted-foreground leading-relaxed">
        Put on a show, a podcast, or your favourite playlist 🎶 — and just walk
        at a comfortable pace for 25–30 minutes. You'll barely notice the time
        passing. Perfect for low-energy days!
      </p>
    </div>
  );
}

const CARDIO_CARDS: CardioCard[] = [
  {
    id: "level-up",
    emoji: "📈",
    title: "Level Up Walk",
    subtitle: "Progressive treadmill challenge",
    content: <LevelDetail />,
  },
  {
    id: "interval",
    emoji: "⚡",
    title: "Interval Game",
    subtitle: "Fast & slow treadmill intervals",
    content: <IntervalDetail />,
  },
  {
    id: "target",
    emoji: "🎯",
    title: "Target Challenge",
    subtitle: "Hit a goal — calories, distance, or time",
    content: <TargetDetail />,
  },
  {
    id: "hyrox",
    emoji: "🏋️",
    title: "HYROX Fun Mode",
    subtitle: "Equipment-based cardio variation",
    content: <HyroxDetail />,
  },
  {
    id: "distraction",
    emoji: "🎧",
    title: "Distraction Mode",
    subtitle: "Walk + watch + chill",
    content: <DistractionDetail />,
  },
];

export function CardioSection() {
  const [openCard, setOpenCard] = useState<string | null>("level-up");

  return (
    <section id="cardio" className="py-20 bg-background">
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
            Day 3
          </span>
          <h2 className="font-display font-bold text-4xl text-foreground">
            🏃‍♀️ Fun Cardio System
          </h2>
          <p className="font-body text-muted-foreground leading-relaxed">
            Cardio doesn't have to be boring — rotate between these 5 styles
            each week to keep things fresh and avoid the dreaded treadmill
            monotony. Make it fun, Aru! 🐾
          </p>
        </motion.div>

        {/* Cardio accordion cards */}
        <div className="flex flex-col gap-3">
          {CARDIO_CARDS.map((card, i) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="rounded-2xl border overflow-hidden transition-smooth"
              style={{
                borderColor:
                  openCard === card.id
                    ? "oklch(0.72 0.16 340 / 0.5)"
                    : "oklch(0.9 0.06 320)",
                background:
                  openCard === card.id
                    ? "oklch(0.96 0.05 340 / 0.5)"
                    : "oklch(0.97 0.03 300)",
              }}
            >
              <button
                type="button"
                data-ocid={`cardio-card-${card.id}`}
                onClick={() =>
                  setOpenCard(openCard === card.id ? null : card.id)
                }
                className="w-full flex items-center gap-4 px-5 py-4 text-left"
              >
                <span className="text-2xl">{card.emoji}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-display font-semibold text-foreground">
                    {card.title}
                  </p>
                  <p className="font-body text-xs text-muted-foreground mt-0.5">
                    {card.subtitle}
                  </p>
                </div>
                <motion.div
                  animate={{ rotate: openCard === card.id ? 180 : 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <ChevronDown
                    className="w-5 h-5"
                    style={{
                      color:
                        openCard === card.id
                          ? "oklch(0.58 0.2 340)"
                          : "oklch(0.6 0.04 280)",
                    }}
                  />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {openCard === card.id && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5">{card.content}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Weekly rotation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl border border-primary/25 bg-card p-6 flex flex-col gap-4 shadow-subtle"
        >
          <h3 className="font-display font-bold text-lg text-foreground">
            📅 Monthly Rotation Plan
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {WEEKLY_ROTATION.map((w) => (
              <div
                key={w.week}
                className="rounded-xl p-3 border border-primary/20 bg-primary/5 text-center"
              >
                <p className="font-display font-bold text-xs uppercase tracking-wide mb-1 text-primary">
                  {w.week}
                </p>
                <p className="font-body text-sm text-foreground">{w.mode}</p>
              </div>
            ))}
          </div>
          <p className="font-body text-xs text-muted-foreground">
            After Week 4, restart the cycle — or choose your favourite! 🐾
          </p>
        </motion.div>

        {/* PCOS Smart Rule */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl px-6 py-5 flex items-start gap-4 border bg-secondary/10 border-secondary/30"
        >
          <AlertTriangle className="w-5 h-5 mt-0.5 flex-shrink-0 text-secondary-foreground" />
          <div>
            <p className="font-display font-semibold text-foreground text-sm">
              PCOS Smart Rule 💜
            </p>
            <p className="font-body text-sm text-muted-foreground mt-1 leading-relaxed">
              Keep your heart rate under{" "}
              <strong className="text-foreground">75% of max</strong> during
              cardio. High-intensity for too long can raise cortisol, which can
              affect hormones.{" "}
              <strong className="text-foreground">
                Stop immediately if you feel dizzy
              </strong>
              , lightheaded, or unusually tired — your body always knows best.
              💖
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
