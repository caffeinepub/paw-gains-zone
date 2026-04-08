import {
  AlertTriangle,
  ChefHat,
  Cookie,
  Droplets,
  Shield,
  ShoppingBag,
} from "lucide-react";
import { motion } from "motion/react";

const CALORIE_TRAPS = [
  {
    icon: ChefHat,
    title: "Mayo & Sauces",
    detail:
      "100–200 cal per tablespoon! They sneak in hundreds of extra calories without you noticing.",
  },
  {
    icon: AlertTriangle,
    title: "Cheese & Butter",
    detail:
      "Add up fast. Even small amounts can push a meal over your daily limit.",
  },
  {
    icon: ShoppingBag,
    title: "Restaurant Food",
    detail:
      "Often 2–3× home-cooked calories. Even 'healthy' options are loaded with hidden oils & sauces.",
  },
  {
    icon: Cookie,
    title: "Chips, Biscuits & Fried Snacks",
    detail:
      "Empty calories with zero nutritional value. They spike hunger instead of curbing it.",
  },
];

const CRAVING_TIPS = [
  {
    icon: Droplets,
    iconClass: "text-primary",
    bgClass: "bg-primary/10 border-primary/25",
    text: "Drink a full glass of water first — thirst often disguises itself as hunger.",
  },
  {
    icon: Shield,
    iconClass: "text-secondary-foreground",
    bgClass: "bg-secondary/15 border-secondary/25",
    text: "Have a high-protein snack ready (boiled egg, Greek yogurt) to keep cravings at bay.",
  },
  {
    icon: ShoppingBag,
    iconClass: "text-primary",
    bgClass: "bg-primary/8 border-primary/20",
    text: "Keep healthy alternatives handy — baby carrots, cucumber sticks, or roasted chickpeas.",
  },
];

export function WatchOutSection() {
  return (
    <section id="watch-out" className="py-20 bg-card">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-destructive/15 border border-destructive/30 text-destructive text-sm font-display font-semibold mb-4">
            <AlertTriangle className="w-4 h-4" />
            Watch Out For These
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-foreground mt-3">
            Traps &amp; Triggers 😼
          </h2>
          <p className="font-body text-muted-foreground text-lg mt-3 max-w-xl mx-auto leading-relaxed">
            These are the sneaky things that can quietly undo your hard work.
            Stay sharp, Aru! 👀🐾
          </p>
        </motion.div>

        {/* THE BURRITO TRAP — hero warning card */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 rounded-2xl border-2 border-destructive/50 bg-destructive/10 p-6 sm:p-8 shadow-warm"
        >
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-destructive/25 flex items-center justify-center">
              <span className="text-2xl" role="img" aria-label="burrito">
                🌯
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h3 className="font-display font-bold text-2xl text-foreground">
                  The Burrito Trap!
                </h3>
                <span className="px-3 py-1 rounded-full bg-destructive/30 text-destructive text-xs font-semibold uppercase tracking-wide">
                  High Risk
                </span>
              </div>
              <p className="font-body text-foreground/90 text-base leading-relaxed mb-4">
                The <strong>California Burrito chicken chipotle</strong> is{" "}
                <strong className="text-destructive">
                  NOT a fat-loss food
                </strong>
                . It contains{" "}
                <span className="font-bold text-foreground">
                  700–1,000+ calories
                </span>{" "}
                in a single meal. Maximum <strong>once per week</strong> as a
                cheat meal — and even then, follow these rules:
              </p>
              <ul className="grid sm:grid-cols-2 gap-2">
                {[
                  "More chicken, less rice",
                  "No sauces — skip the extras",
                  "No cheese — it adds up fast",
                  "Add more veggies for volume",
                ].map((tip) => (
                  <li
                    key={tip}
                    className="flex items-center gap-2 text-sm font-body text-muted-foreground"
                  >
                    <span className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center text-xs bg-primary/20 text-primary">
                      ✓
                    </span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Hidden Calorie Traps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-10"
        >
          <h3 className="font-display font-bold text-xl text-foreground mb-5 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
              <AlertTriangle className="w-3.5 h-3.5 text-primary" />
            </span>
            Hidden Calorie Traps 🚨
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {CALORIE_TRAPS.map((trap, i) => (
              <motion.div
                key={trap.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex items-start gap-4 p-4 rounded-xl bg-background border border-primary/15 card-hover shadow-subtle"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-destructive/15 flex items-center justify-center">
                  <trap.icon className="w-5 h-5 text-destructive" />
                </div>
                <div className="min-w-0">
                  <p className="font-display font-semibold text-foreground text-sm mb-0.5">
                    {trap.title}
                  </p>
                  <p className="font-body text-muted-foreground text-sm leading-relaxed">
                    {trap.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Craving Control */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <h3 className="font-display font-bold text-xl text-foreground mb-5 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
              💪
            </span>
            Craving Control Tips 🌸
          </h3>
          <div className="grid sm:grid-cols-3 gap-4">
            {CRAVING_TIPS.map((tip, i) => (
              <motion.div
                key={tip.text.slice(0, 20)}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className={`flex flex-col gap-3 p-5 rounded-xl border card-hover ${tip.bgClass}`}
              >
                <tip.icon className={`w-6 h-6 ${tip.iconClass}`} />
                <p className="font-body text-foreground/85 text-sm leading-relaxed">
                  {tip.text}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
