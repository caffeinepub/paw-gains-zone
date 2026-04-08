import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import type { Achievement } from "@/types";
import { useEffect, useState } from "react";
import { useListAchievements } from "../hooks/useBackend";

// ─── Achievement metadata ─────────────────────────────────────────────────────

interface AchievementMeta {
  id: string;
  emoji: string;
  name: string;
  description: string;
  catQuip: string;
}

const ACHIEVEMENTS: AchievementMeta[] = [
  {
    id: "firstWorkout",
    emoji: "🏋️‍♀️",
    name: "First Sweat Sesh",
    description: "Log your first workout",
    catQuip: "You did it, purrson! 💪",
  },
  {
    id: "firstMeal",
    emoji: "🍱",
    name: "First Bite Logged",
    description: "Log your first meal",
    catQuip: "Nom nom nom! 😸",
  },
  {
    id: "streak7",
    emoji: "🔥",
    name: "7-Day Purrfect Streak",
    description: "Stay active 7 days in a row",
    catQuip: "A whole week of paw-some effort! 🐾",
  },
  {
    id: "streak30",
    emoji: "🌟",
    name: "30-Day Legend",
    description: "Stay active 30 days in a row",
    catQuip: "Meow-nificent! You're unstoppable! 🌟",
  },
  {
    id: "streak60",
    emoji: "👑",
    name: "60-Day Queen",
    description: "Stay active 60 days in a row",
    catQuip: "Absolute queen energy, Aru! 👑",
  },
  {
    id: "water50Glasses",
    emoji: "💧",
    name: "Hydration Hero",
    description: "Log 50 glasses of water total",
    catQuip: "Staying hydrated like a true cat! 😺",
  },
  {
    id: "steps10k",
    emoji: "🐾",
    name: "10K Paw Steps",
    description: "Log 10,000 steps in a day",
    catQuip: "Those paws were made for walking! 🐾",
  },
  {
    id: "sleep8hrs",
    emoji: "😴",
    name: "Beauty Sleep Badge",
    description: "Log 8+ hours of sleep",
    catQuip: "Cat naps level: expert! 😴",
  },
  {
    id: "photos5",
    emoji: "📸",
    name: "Progress Paw-tographer",
    description: "Upload 5 progress photos",
    catQuip: "Say cheese... or should we say fish! 🐟",
  },
  {
    id: "mealPlan1",
    emoji: "📋",
    name: "Meal Plan Maestro",
    description: "Create your first weekly meal plan",
    catQuip: "Planning like a pro purrson! 📋",
  },
  {
    id: "weeklyGoalMet",
    emoji: "🏆",
    name: "Weekly Goal Getter",
    description: "Complete all weekly workout goals",
    catQuip: "Weekly goals? Smashed like a cat smashes things off tables! 🏆",
  },
];

// ─── Sparkle confetti ─────────────────────────────────────────────────────────

const SPARKLE_ITEMS = [
  { id: "sp1", symbol: "✨", top: 15, left: 8, delay: 0 },
  { id: "sp2", symbol: "⭐", top: 25, left: 78, delay: 0.15 },
  { id: "sp3", symbol: "💫", top: 60, left: 20, delay: 0.3 },
  { id: "sp4", symbol: "🌸", top: 70, left: 85, delay: 0.45 },
  { id: "sp5", symbol: "🐾", top: 35, left: 50, delay: 0.6 },
  { id: "sp6", symbol: "✨", top: 80, left: 40, delay: 0.75 },
  { id: "sp7", symbol: "⭐", top: 10, left: 60, delay: 0.9 },
  { id: "sp8", symbol: "💫", top: 50, left: 92, delay: 1.05 },
];

function SparkleParticles() {
  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl"
      aria-hidden="true"
    >
      {SPARKLE_ITEMS.map(({ id, symbol, top, left, delay }) => (
        <span
          key={id}
          className="absolute text-xs animate-bounce"
          style={{
            top: `${top}%`,
            left: `${left}%`,
            animationDelay: `${delay}s`,
            animationDuration: "1s",
            opacity: 0.7,
          }}
        >
          {symbol}
        </span>
      ))}
    </div>
  );
}

// ─── Single achievement card ──────────────────────────────────────────────────

interface AchievementCardProps {
  meta: AchievementMeta;
  earned: boolean;
  earnedEntry?: Achievement;
  isNew?: boolean;
}

function AchievementCard({
  meta,
  earned,
  earnedEntry,
  isNew,
}: AchievementCardProps) {
  return (
    <div
      className={`relative rounded-2xl p-5 flex flex-col gap-3 shadow-soft card-hover transition-smooth border ${
        earned ? "border-primary/40" : "border-border/60 opacity-60 grayscale"
      }`}
      style={
        earned
          ? {
              background:
                "linear-gradient(135deg, oklch(0.96 0.06 340), oklch(0.94 0.07 280))",
            }
          : { background: "oklch(0.95 0.02 280)" }
      }
      data-ocid={`achievement-card-${meta.id}`}
    >
      {isNew && earned && <SparkleParticles />}

      <div className="relative self-center">
        <div
          className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-soft ${
            earned ? "gradient-accent" : "bg-muted"
          }`}
        >
          {meta.emoji}
        </div>
        {earned && (
          <span className="absolute -bottom-1 -right-1 text-xs bg-background border-2 border-primary/40 rounded-full px-1 py-0.5 shadow-subtle">
            ✅
          </span>
        )}
      </div>

      <div className="text-center min-w-0">
        <p className="font-display font-bold text-sm text-foreground leading-tight">
          {meta.name}
        </p>
        <p className="text-xs text-muted-foreground mt-0.5 leading-snug">
          {meta.description}
        </p>
      </div>

      {earned ? (
        <div className="flex flex-col items-center gap-1">
          <Badge
            variant="secondary"
            className="text-xs font-semibold bg-primary/20 text-primary border-primary/30"
          >
            Earned! 🎉
          </Badge>
          {earnedEntry?.earnedAt && (
            <p className="text-[10px] text-muted-foreground">
              {new Date(earnedEntry.earnedAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </p>
          )}
          <p className="text-[11px] text-primary/80 font-medium italic text-center leading-snug">
            {meta.catQuip}
          </p>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-1">
          <Badge
            variant="outline"
            className="text-xs border-muted-foreground/30 text-muted-foreground"
          >
            Locked 🔒
          </Badge>
          <p className="text-[10px] text-muted-foreground text-center">
            {meta.description}
          </p>
        </div>
      )}
    </div>
  );
}

// ─── Loading skeleton ─────────────────────────────────────────────────────────

const SKELETON_IDS = [
  "sk1",
  "sk2",
  "sk3",
  "sk4",
  "sk5",
  "sk6",
  "sk7",
  "sk8",
  "sk9",
  "sk10",
  "sk11",
];

function AchievementsSkeleton() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      {SKELETON_IDS.map((skid) => (
        <div
          key={skid}
          className="rounded-2xl p-5 bg-card border border-border/50 flex flex-col gap-3 items-center"
        >
          <Skeleton className="w-16 h-16 rounded-full" />
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>
      ))}
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export function AchievementsTab() {
  const { data: achievements, isLoading } = useListAchievements();
  const [newlyEarned, setNewlyEarned] = useState<Set<string>>(new Set());

  const earnedMap = new Map<string, Achievement>(
    (achievements ?? []).map((a) => [a.id, a]),
  );
  const earnedCount = earnedMap.size;
  const total = ACHIEVEMENTS.length;

  useEffect(() => {
    if (!achievements) return;
    setNewlyEarned(new Set(achievements.map((a) => a.id)));
  }, [achievements]);

  return (
    <div className="space-y-8" data-ocid="achievements-tab">
      {/* Header banner */}
      <div
        className="rounded-2xl p-6 text-center relative overflow-hidden shadow-warm"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.90 0.10 340), oklch(0.88 0.11 280))",
        }}
      >
        <div
          className="absolute top-2 left-4 text-2xl opacity-30 select-none"
          aria-hidden="true"
        >
          🐾
        </div>
        <div
          className="absolute top-3 right-6 text-xl opacity-20 select-none"
          aria-hidden="true"
        >
          🐾
        </div>
        <div
          className="absolute bottom-2 left-8 text-lg opacity-20 select-none"
          aria-hidden="true"
        >
          🐾
        </div>
        <div
          className="absolute bottom-3 right-4 text-2xl opacity-25 select-none"
          aria-hidden="true"
        >
          🐾
        </div>

        <p className="text-4xl mb-2">🏅</p>
        <h2 className="font-display font-bold text-2xl text-foreground">
          Aru's Achievement Wall
        </h2>
        <p className="text-muted-foreground text-sm mt-1 font-body">
          Every badge is proof of how amazing you are! 🌸
        </p>
        <div className="mt-3 inline-flex items-center gap-2 bg-background/60 rounded-full px-4 py-1.5 text-sm font-semibold text-primary shadow-subtle">
          <span>🏆</span>
          <span>
            {isLoading ? "..." : earnedCount}/{total} badges earned
          </span>
          <span>🐾</span>
        </div>
      </div>

      {/* Progress bar */}
      {!isLoading && (
        <div className="card-cute border border-primary/20">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-foreground font-display">
              Badge Progress
            </span>
            <span className="text-xs text-muted-foreground">
              {earnedCount} of {total} unlocked
            </span>
          </div>
          <div className="h-3 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full gradient-accent rounded-full transition-all duration-700 ease-out"
              style={{ width: `${(earnedCount / total) * 100}%` }}
            />
          </div>
          {earnedCount === total && (
            <p className="text-center text-sm font-semibold text-primary mt-2">
              All badges unlocked! You're a legend, Aru! 👑✨
            </p>
          )}
        </div>
      )}

      {/* Grid */}
      {isLoading ? (
        <AchievementsSkeleton />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {ACHIEVEMENTS.map((meta) => (
            <AchievementCard
              key={meta.id}
              meta={meta}
              earned={earnedMap.has(meta.id)}
              earnedEntry={earnedMap.get(meta.id)}
              isNew={newlyEarned.has(meta.id)}
            />
          ))}
        </div>
      )}

      <p className="text-center text-xs text-muted-foreground pb-2">
        Keep going, Aru! Every badge is a step towards your goals. 🌸🐾
      </p>
    </div>
  );
}
