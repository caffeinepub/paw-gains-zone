interface StreakWidgetProps {
  streak: number;
}

const messages = [
  { min: 0, max: 0, text: "Start your streak today! 🌱", emoji: "🐾" },
  { min: 1, max: 2, text: "Great start, keep going! 🌸", emoji: "🔥" },
  { min: 3, max: 6, text: "You're on fire, Aru! 🔥", emoji: "🔥" },
  { min: 7, max: 13, text: "One whole week! Purr-fect! 🐱", emoji: "⭐" },
  { min: 14, max: 29, text: "Two weeks strong! You legend! 👑", emoji: "💫" },
  { min: 30, max: 999, text: "Unstoppable queen energy! 🏆", emoji: "🏆" },
];

function getMessage(streak: number) {
  return (
    messages.find((m) => streak >= m.min && streak <= m.max) ?? messages[0]
  );
}

export function StreakWidget({ streak }: StreakWidgetProps) {
  const msg = getMessage(streak);

  return (
    <div
      className="card-cute border border-primary/30 bg-card flex items-center gap-5"
      data-ocid="streak-widget"
    >
      {/* Flame stack */}
      <div className="relative flex-shrink-0">
        <div className="w-16 h-16 rounded-2xl gradient-accent flex items-center justify-center shadow-soft">
          <span className="text-3xl" aria-hidden="true">
            {msg.emoji}
          </span>
        </div>
        <span className="absolute -bottom-1 -right-1 bg-background border-2 border-primary/30 rounded-full text-xs px-1.5 py-0.5 font-display font-bold text-primary shadow-subtle">
          🐾
        </span>
      </div>

      {/* Text */}
      <div className="min-w-0 flex-1">
        <p className="font-display font-bold text-2xl text-foreground leading-none">
          {streak}{" "}
          <span className="font-body font-medium text-base text-muted-foreground">
            day{streak === 1 ? "" : "s"}
          </span>
        </p>
        <p className="text-sm font-body text-muted-foreground mt-0.5">
          Tracking streak
        </p>
        <p className="text-xs font-semibold text-primary mt-1">{msg.text}</p>
      </div>

      {/* Paw prints decoration */}
      <div
        className="hidden sm:flex flex-col gap-1 opacity-30 text-primary"
        aria-hidden="true"
      >
        <span className="text-sm">🐾</span>
        <span className="text-xs ml-2">🐾</span>
        <span className="text-sm">🐾</span>
      </div>
    </div>
  );
}
