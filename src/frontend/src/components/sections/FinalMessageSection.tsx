import { Heart, RefreshCw, Smile, Sparkles } from "lucide-react";
import { motion } from "motion/react";

const MINDSET_CARDS = [
  {
    icon: Sparkles,
    title: "Just Show Up",
    body: "Some days 60% is enough — and that's completely okay. Showing up is the win. You don't have to be perfect; you just have to be present.",
    colorClass: "text-primary",
    bgClass: "bg-primary/10 border-primary/25",
    glowClass: "shadow-warm",
  },
  {
    icon: RefreshCw,
    title: "Stay Consistent",
    body: "Progress, not perfection. Consistency always beats intensity. Five imperfect workouts beat one perfect workout you don't do.",
    colorClass: "text-secondary-foreground",
    bgClass: "bg-secondary/15 border-secondary/25",
    glowClass: "shadow-subtle",
  },
  {
    icon: Smile,
    title: "Be Kind to Yourself",
    body: "Bad days happen to everyone — even the fittest people in the world. What defines you is getting back up the next morning. You always do.",
    colorClass: "text-primary",
    bgClass: "bg-primary/8 border-primary/20",
    glowClass: "shadow-subtle",
  },
];

export function FinalMessageSection() {
  return (
    <section
      id="final-message"
      className="py-24 bg-card relative overflow-hidden"
    >
      {/* Decorative background blobs */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute top-[-5%] right-[-8%] w-[420px] h-[420px] rounded-full opacity-15 bg-primary" />
        <div className="absolute bottom-[-10%] left-[-6%] w-[500px] h-[500px] rounded-full opacity-10 bg-secondary" />
        <span className="absolute top-[10%] left-[5%] text-5xl opacity-10">
          🐾
        </span>
        <span className="absolute bottom-[15%] right-[8%] text-4xl opacity-10">
          💖
        </span>
        <span className="absolute top-[60%] left-[12%] text-3xl opacity-10">
          🌸
        </span>
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/15 border border-primary/30 text-primary text-sm font-display font-semibold mb-4">
            <Heart className="w-4 h-4 fill-primary" />A Final Message 💖
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-foreground mt-3">
            You've Got This, Aru! 🐾
          </h2>
        </motion.div>

        {/* Personal love letter card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="relative mb-14 rounded-3xl overflow-hidden shadow-warm bg-background border border-primary/20"
        >
          {/* Gradient shimmer stripe */}
          <div
            className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.72 0.16 340), oklch(0.8 0.12 280))",
            }}
            aria-hidden="true"
          />

          <div className="px-8 sm:px-12 py-12 text-center">
            {/* Heart icon */}
            <motion.div
              initial={{ scale: 0, rotate: -15 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{
                type: "spring",
                stiffness: 220,
                damping: 16,
                delay: 0.2,
              }}
              className="inline-flex w-16 h-16 rounded-full items-center justify-center mb-6 shadow-warm"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.72 0.16 340), oklch(0.8 0.12 280))",
              }}
            >
              <Heart className="w-8 h-8 text-primary-foreground fill-primary-foreground" />
            </motion.div>

            <motion.blockquote
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="font-body text-xl sm:text-2xl text-foreground/90 leading-relaxed italic mb-6 max-w-2xl mx-auto"
            >
              "Aru, this is your plan made with love. You have everything you
              need. Trust the process, be kind to yourself, and know that I
              believe in you every single day." 🌸
            </motion.blockquote>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="font-display font-semibold text-primary text-lg"
            >
              — Your biggest fan 💖
            </motion.p>
          </div>
        </motion.div>

        {/* Mindset cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <h3 className="text-center font-display font-bold text-2xl text-foreground mb-8">
            Your Mindset Toolkit 🐾
          </h3>
          <div className="grid sm:grid-cols-3 gap-5">
            {MINDSET_CARDS.map((card, i) => (
              <motion.div
                key={card.title}
                data-ocid={`mindset-card-${i + 1}`}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.12 }}
                className={`flex flex-col gap-4 p-6 rounded-2xl border card-hover ${card.glowClass} ${card.bgClass}`}
              >
                <div className="w-11 h-11 rounded-xl bg-background/50 flex items-center justify-center shadow-subtle">
                  <card.icon className={`w-5 h-5 ${card.colorClass}`} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-base text-foreground mb-2">
                    {card.title}
                  </h4>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    {card.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Closing heart footer */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-center"
        >
          <div className="inline-flex flex-col items-center gap-4 px-8 py-8 rounded-3xl bg-background border border-primary/20 shadow-warm max-w-lg mx-auto w-full">
            <div className="flex gap-2">
              {["🌸", "🐾", "💪", "✨", "💖"].map((emoji, idx) => (
                <motion.span
                  key={emoji}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    type: "spring",
                    stiffness: 250,
                    damping: 14,
                    delay: 0.2 + idx * 0.07,
                  }}
                  className="text-2xl"
                  role="img"
                  aria-label="emoji"
                >
                  {emoji}
                </motion.span>
              ))}
            </div>
            <p className="font-display font-bold text-2xl text-foreground leading-tight">
              You've got this, Aru! 🐾
            </p>
            <p className="font-body text-muted-foreground text-sm leading-relaxed max-w-xs">
              Every day you follow this plan is a day you invest in the best
              version of yourself. The journey is yours — own it completely! 🌸
            </p>
            <div
              className="w-20 h-1 rounded-full"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.72 0.16 340), oklch(0.8 0.12 280))",
              }}
              aria-hidden="true"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
