import { Button } from "@/components/ui/button";
import { useState } from "react";

const QUOTES = [
  "You're paws-itively unstoppable, Aru! 🐾",
  "Every rep brings Aru closer to her dream body! 🌟",
  "Cats land on their feet, and so does Aru! 💪",
  "Aru is doing amazing — one purr-fect workout at a time! 🐱",
  "You've got this, Aru! Even cats take rest days 😸",
  "Aru's consistency is her superpower 🦸‍♀️🐾",
  "Strong, fierce, and feline-fabulous — that's Aru! 🐈✨",
  "Every small effort counts, Aru. Keep going! 🌸",
  "Aru shows up, and that's already a win! 🏆",
  "The only bad workout is the one Aru didn't do — and she did it! 💃",
  "Aru is building the body she deserves, one step at a time 🐾",
  "Cat energy: nap, pounce, repeat. Aru edition: rest, train, thrive! 😻",
  "Be the kind of strong that surprises you, Aru! 💥",
  "Your future self is sending you love, Aru! 💌🐱",
  "Progress is progress, no matter how small — keep it up, Aru! 🌺",
  "Aru's dedication is giving main character energy! 🎬🐾",
  "You're not just building muscles, Aru — you're building confidence! ✨",
  "Even the mightiest cat started as a tiny kitten. Keep growing, Aru! 🐱",
  "Aru + gym = unstoppable force of nature! 🌪️💪",
  "Today's effort is tomorrow's result, Aru! 🎯",
  "Purr-sistence is key — and Aru has it in spades! 🐾",
  "Aru, you make hard work look cute! 😼💕",
  "Cats don't quit, and neither does Aru! 🐈‍⬛",
  "Every workout is a love letter to your body, Aru! 💌",
  "Sweat today, shine tomorrow, Aru! ✨🌟",
  "Aru is the main character and fitness is her superpower! 🦸‍♀️",
  "Just like a cat always lands on her feet, Aru always comes back stronger! 🐱",
  "Meow means YES — yes to gains, yes to goals, yes to Aru! 😸",
  "Aru's glow-up journey is already beautiful in progress! 🌸",
  "The gym is Aru's kingdom, and she rules it with grace! 👑🐾",
  "Keep going, Aru — the best is absolutely yet to come! 💫",
  "One workout at a time, one day at a time. You've got this, Aru! 🌈",
];

function getDailyQuoteIndex(): number {
  const today = new Date();
  const seed =
    today.getFullYear() * 10000 +
    (today.getMonth() + 1) * 100 +
    today.getDate();
  return seed % QUOTES.length;
}

export function MotivationalQuoteWidget() {
  const [offset, setOffset] = useState(0);
  const baseIndex = getDailyQuoteIndex();
  const currentIndex = (baseIndex + offset) % QUOTES.length;
  const quote = QUOTES[currentIndex];

  function nextQuote() {
    setOffset((o) => o + 1);
  }

  return (
    <div
      data-ocid="motivational-quote-widget"
      className="rounded-2xl p-6 shadow-warm transition-smooth relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.78 0.14 340 / 0.85), oklch(0.82 0.11 280 / 0.9))",
      }}
    >
      {/* Decorative cat paw prints */}
      <div className="absolute top-2 right-4 text-5xl opacity-10 pointer-events-none select-none">
        🐾
      </div>
      <div className="absolute bottom-2 left-3 text-4xl opacity-10 pointer-events-none select-none">
        🐾
      </div>

      <div className="relative space-y-4">
        <div className="flex items-center gap-2">
          <span className="text-2xl">✨</span>
          <h3 className="font-display font-bold text-base text-foreground">
            Daily Pep Talk
          </h3>
        </div>

        <blockquote className="font-display font-bold text-lg sm:text-xl text-foreground leading-snug text-balance">
          "{quote}"
        </blockquote>

        <div className="flex items-center justify-between pt-1">
          <span className="text-xs text-muted-foreground font-medium">
            💕 Just for you, Aru
          </span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            data-ocid="next-quote-btn"
            onClick={nextQuote}
            className="rounded-xl text-xs border-primary/30 text-primary hover:bg-primary/10 h-7 px-3"
          >
            Next quote ✨
          </Button>
        </div>
      </div>
    </div>
  );
}
