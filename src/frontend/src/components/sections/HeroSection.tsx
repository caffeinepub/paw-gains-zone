import { Heart } from "lucide-react";
import { motion } from "motion/react";

export function HeroSection() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center overflow-hidden bg-background"
    >
      {/* Decorative pink glow blobs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full opacity-20 bg-primary" />
        <div className="absolute bottom-[-15%] right-[-8%] w-[600px] h-[600px] rounded-full opacity-10 bg-secondary" />
        {/* Cute paw prints scattered */}
        <span className="absolute top-[15%] right-[10%] text-4xl opacity-10 rotate-12">
          🐾
        </span>
        <span className="absolute bottom-[20%] left-[8%] text-3xl opacity-10 -rotate-12">
          🐾
        </span>
        <span className="absolute top-[50%] right-[5%] text-2xl opacity-10 rotate-6">
          🐾
        </span>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 w-fit"
          >
            <Heart className="w-4 h-4 text-primary fill-primary" />
            <span className="text-primary text-sm font-display font-semibold tracking-wide">
              Made with love, just for you 🐾
            </span>
          </motion.div>

          <h1 className="font-display font-bold text-5xl lg:text-6xl text-foreground leading-tight">
            🐱 Aru's{" "}
            <span className="relative text-primary">
              Fitness Plan
              <span
                className="absolute -bottom-1 left-0 w-full h-[3px] rounded-full opacity-60 bg-primary"
                aria-hidden="true"
              />
            </span>{" "}
            ✨
          </h1>

          <p className="font-body text-lg text-muted-foreground leading-relaxed max-w-md">
            A purr-sonally crafted, step-by-step guide built around{" "}
            <em>your</em> goals, your pace, and your adorable self. Every
            workout, every tip — designed so you feel strong, confident, and
            never alone on this journey! 🌸💪
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <motion.button
              type="button"
              data-ocid="hero-cta-start"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollToSection("workout-overview")}
              className="px-8 py-3 rounded-2xl font-display font-semibold text-base transition-smooth bg-primary text-primary-foreground shadow-warm hover:opacity-90"
            >
              See My Plan ✨
            </motion.button>
            <motion.button
              type="button"
              data-ocid="hero-cta-cardio"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollToSection("cardio")}
              className="px-8 py-3 rounded-2xl font-display font-semibold text-base border border-primary/30 bg-card text-foreground transition-smooth hover:border-primary/60 hover:bg-primary/10"
            >
              Cardio Ideas 🏃‍♀️
            </motion.button>
          </div>

          {/* Quick stats */}
          <div className="flex gap-6 pt-4 border-t border-primary/20">
            {[
              { label: "Training Days", value: "5 days", emoji: "💪" },
              { label: "Rest Days", value: "2 days", emoji: "💤" },
              { label: "Weekly Target", value: "6-8k steps", emoji: "🐾" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="font-display font-bold text-xl text-primary">
                  {stat.emoji} {stat.value}
                </span>
                <span className="text-xs text-muted-foreground font-body">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Hero image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
          className="flex justify-center lg:justify-end"
        >
          <div
            className="relative rounded-3xl overflow-hidden shadow-warm border-2 border-primary/30"
            style={{ maxWidth: 480 }}
          >
            <img
              src="/assets/generated/aru-hero-cat.dim_800x500.png"
              alt="Cute cat lifting weights — Aru's fitness companion"
              className="w-full h-auto object-cover"
            />
            {/* Overlay badge */}
            <div className="absolute bottom-4 left-4 right-4 rounded-xl px-4 py-3 backdrop-blur-sm bg-card/85 border border-primary/20">
              <p className="font-display text-sm font-semibold text-foreground">
                🐾 You've got this, Aru! 🐾
              </p>
              <p className="text-xs text-muted-foreground font-body">
                Every rep counts. Every step matters. You're a superstar! 🌸
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
