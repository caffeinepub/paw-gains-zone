import {
  Clock,
  Moon,
  Scale,
  Star,
  TrendingUp,
  UtensilsCrossed,
} from "lucide-react";
import { motion } from "motion/react";

const TIMELINE_ITEMS = [
  {
    range: "Weeks 1–2",
    label: "Body Adjusting",
    detail:
      "Water weight shifts, energy levels fluctuate — this is totally normal!",
    dotClass: "bg-primary/20 text-primary",
    accentRange: false,
  },
  {
    range: "Weeks 3–4",
    label: "Fat Loss Begins",
    detail:
      "Metabolism kicks in. The scale starts moving in the right direction.",
    dotClass: "bg-primary/40 text-primary",
    accentRange: false,
  },
  {
    range: "Month 2",
    label: "Visible Change! 🎉",
    detail: "Your clothes fit differently. People start noticing. You feel it!",
    dotClass: "bg-primary text-primary-foreground",
    accentRange: true,
  },
];

const TIPS = [
  {
    icon: Moon,
    number: "01",
    title: "Sleep Properly",
    summary: "7–8 hours minimum — every single night.",
    detail:
      "Sleep is when your body repairs muscles and regulates hunger hormones (ghrelin & leptin). Poor sleep = more cravings + slower fat loss. This is not optional, Aru.",
    accentClass: "text-primary",
    bgClass: "bg-primary/10 border-primary/25",
  },
  {
    icon: Scale,
    number: "02",
    title: "Track Weight Weekly",
    summary: "Same time, same day — morning after bathroom.",
    detail:
      "Don't stress daily fluctuations — water, food timing, and hormones all affect the scale. Weekly averages tell the real story. Consistency in tracking = clarity.",
    accentClass: "text-secondary-foreground",
    bgClass: "bg-secondary/15 border-secondary/25",
  },
  {
    icon: UtensilsCrossed,
    number: "03",
    title: "Meal Prep",
    summary: "Prepare proteins & veggies on weekends.",
    detail:
      "When busy days hit (and they will), having pre-cooked chicken, boiled eggs, and chopped veggies ready makes staying consistent effortless. Preparation is self-love.",
    accentClass: "text-primary",
    bgClass: "bg-primary/8 border-primary/20",
  },
  {
    icon: TrendingUp,
    number: "05",
    title: "Progress at the Gym",
    summary: "Increase weight or reps when the last set feels easy.",
    detail:
      "Progressive overload is THE key to building a stronger, leaner body. Each session should challenge you slightly more than the last — that's how growth happens.",
    accentClass: "text-secondary-foreground",
    bgClass: "bg-secondary/15 border-secondary/25",
  },
];

export function TipsForSuccessSection() {
  return (
    <section id="tips" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/15 border border-primary/30 text-primary text-sm font-display font-semibold mb-4">
            <Star className="w-4 h-4" />
            Tips for Success 🌸
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-foreground mt-3">
            Tips for Success 🐾
          </h2>
          <p className="font-body text-muted-foreground text-lg mt-3 max-w-xl mx-auto leading-relaxed">
            Small habits done consistently beat perfect plans done occasionally.
            Here's what actually works, Aru! ✨
          </p>
        </motion.div>

        {/* Tip Cards: 01–03 */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-5">
          {TIPS.slice(0, 3).map((tip, i) => (
            <motion.div
              key={tip.number}
              data-ocid={`tip-card-${tip.number}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className={`relative flex flex-col gap-4 p-6 rounded-2xl border card-hover shadow-subtle ${tip.bgClass}`}
            >
              <div className="flex items-start justify-between">
                <div className="w-11 h-11 rounded-xl bg-background/60 flex items-center justify-center shadow-subtle">
                  <tip.icon className={`w-5 h-5 ${tip.accentClass}`} />
                </div>
                <span className="font-display font-bold text-3xl text-primary/20 select-none">
                  {tip.number}
                </span>
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-foreground mb-1">
                  {tip.title}
                </h3>
                <p
                  className={`font-display text-sm font-semibold mb-2 ${tip.accentClass}`}
                >
                  {tip.summary}
                </p>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {tip.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Timeline Card — Tip 04: Be Patient */}
        <motion.div
          data-ocid="tip-card-04"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-5 rounded-2xl border border-primary/20 bg-card p-6 sm:p-8 shadow-warm card-hover"
        >
          <div className="flex items-start gap-4 mb-6">
            <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center">
              <Clock className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-1">
                <h3 className="font-display font-bold text-lg text-foreground">
                  Be Patient 🌸
                </h3>
                <span className="font-display font-bold text-3xl text-primary/20 select-none ml-auto">
                  04
                </span>
              </div>
              <p className="font-display text-sm font-semibold text-primary">
                Real change takes time — trust the process, Aru!
              </p>
            </div>
          </div>
          {/* Timeline */}
          <div className="relative">
            {/* Connector line */}
            <div
              className="absolute left-5 top-5 bottom-5 w-0.5 bg-primary/20 hidden sm:block"
              aria-hidden="true"
            />
            <div className="flex flex-col sm:flex-row gap-4">
              {TIMELINE_ITEMS.map((item, i) => (
                <motion.div
                  key={item.range}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.15 + i * 0.12 }}
                  className="flex-1 flex sm:flex-col gap-4 sm:gap-3 items-start relative"
                >
                  {/* Dot */}
                  <div
                    className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-xs font-display font-bold shadow-subtle ${item.dotClass}`}
                  >
                    {i + 1}
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`font-display text-xs font-bold uppercase tracking-widest mb-0.5 ${
                        item.accentRange
                          ? "text-primary"
                          : "text-muted-foreground"
                      }`}
                    >
                      {item.range}
                    </p>
                    <p className="font-display font-semibold text-sm text-foreground mb-1">
                      {item.label}
                    </p>
                    <p className="font-body text-xs text-muted-foreground leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Tip 05 — Progressive Overload */}
        {TIPS.slice(3).map((tip, i) => (
          <motion.div
            key={tip.number}
            data-ocid={`tip-card-${tip.number}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.1 }}
            className={`flex flex-col sm:flex-row gap-5 p-6 rounded-2xl border card-hover shadow-subtle ${tip.bgClass}`}
          >
            <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-background/60 flex items-center justify-center shadow-subtle self-start">
              <tip.icon className={`w-5 h-5 ${tip.accentClass}`} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-1">
                <h3 className="font-display font-bold text-lg text-foreground">
                  {tip.title}
                </h3>
                <span className="font-display font-bold text-3xl text-primary/20 select-none ml-auto">
                  {tip.number}
                </span>
              </div>
              <p
                className={`font-display text-sm font-semibold mb-2 ${tip.accentClass}`}
              >
                {tip.summary}
              </p>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {tip.detail}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
