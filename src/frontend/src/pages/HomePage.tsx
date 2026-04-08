import { CatMeme } from "@/components/CatMeme";
import { CardioSection } from "@/components/sections/CardioSection";
import { FinalMessageSection } from "@/components/sections/FinalMessageSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { LightActivitySection } from "@/components/sections/LightActivitySection";
import { LowerBodySection } from "@/components/sections/LowerBodySection";
import { MealPlanSection } from "@/components/sections/MealPlanSection";
import { NutritionTargetsSection } from "@/components/sections/NutritionTargetsSection";
import { TipsForSuccessSection } from "@/components/sections/TipsForSuccessSection";
import { UpperBodySection } from "@/components/sections/UpperBodySection";
import { WatchOutSection } from "@/components/sections/WatchOutSection";
import { WhatToEatSection } from "@/components/sections/WhatToEatSection";
import { WorkoutOverviewSection } from "@/components/sections/WorkoutOverviewSection";
import { Link } from "@tanstack/react-router";

const CAT_DIVIDERS: { caption: string; bg: string }[] = [
  { caption: "Let's get those gains, Aru! 💪🐾", bg: "bg-card" },
  { caption: "You're doing paw-some! 🐾✨", bg: "bg-background" },
  { caption: "Cardio time — you've got this! 🏃‍♀️🐱", bg: "bg-card" },
  { caption: "Rest day? You EARNED it! 🌿😺", bg: "bg-background" },
  { caption: "Fueling your purr-fect body! 🍎🐈", bg: "bg-card" },
  { caption: "Nom nom nom... smartly! 🥗🐾", bg: "bg-background" },
  { caption: "Watch out for sneaky calories! 🚨😼", bg: "bg-card" },
  { caption: "Meow-tivated and thriving! 🌟🐱", bg: "bg-background" },
];

function CatDivider({ caption, bg }: { caption: string; bg: string }) {
  return (
    <div className={`${bg} py-8 flex flex-col items-center gap-3`}>
      <div className="flex items-center gap-6">
        <div className="h-px flex-1 max-w-xs bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        <CatMeme size="sm" captionOverride={caption} />
        <div className="h-px flex-1 max-w-xs bg-gradient-to-l from-transparent via-primary/30 to-transparent" />
      </div>
    </div>
  );
}

export function HomePage() {
  return (
    <div>
      <HeroSection />

      <CatDivider caption={CAT_DIVIDERS[0].caption} bg={CAT_DIVIDERS[0].bg} />
      <WorkoutOverviewSection />

      <CatDivider caption={CAT_DIVIDERS[1].caption} bg={CAT_DIVIDERS[1].bg} />
      <LowerBodySection />

      <CatDivider caption={CAT_DIVIDERS[2].caption} bg={CAT_DIVIDERS[2].bg} />
      <UpperBodySection />

      <CatDivider caption={CAT_DIVIDERS[3].caption} bg={CAT_DIVIDERS[3].bg} />
      <CardioSection />

      <CatDivider caption={CAT_DIVIDERS[4].caption} bg={CAT_DIVIDERS[4].bg} />
      <LightActivitySection />

      <CatDivider caption={CAT_DIVIDERS[5].caption} bg={CAT_DIVIDERS[5].bg} />
      <NutritionTargetsSection />

      <CatDivider caption={CAT_DIVIDERS[6].caption} bg={CAT_DIVIDERS[6].bg} />
      <WhatToEatSection />

      <CatDivider caption={CAT_DIVIDERS[7].caption} bg={CAT_DIVIDERS[7].bg} />
      <MealPlanSection />

      <CatDivider
        caption="Stay sharp, Aru — sneaky traps ahead! 👀🐾"
        bg="bg-card"
      />
      <WatchOutSection />

      <CatDivider
        caption="Small habits = BIG results! 🌸😻"
        bg="bg-background"
      />
      <TipsForSuccessSection />

      <CatDivider caption="This cat is SO proud of you! 💖🐱" bg="bg-card" />
      <FinalMessageSection />

      {/* ─── Quick nav to new features ─────────────────────────────────────── */}
      <section className="bg-card border-t border-border py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="flex justify-center mb-6">
            <CatMeme
              size="md"
              captionOverride="Ready to track your paw-gress? 🐾"
            />
          </div>
          <h2 className="font-display font-bold text-2xl text-foreground mb-3">
            Track Your Paw-gress! 📊
          </h2>
          <p className="text-muted-foreground font-body text-sm max-w-md mx-auto mb-6">
            Log your workouts, food, and weight to see how far you've come.
            You're doing amazing, Aru! 🌸
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              to="/exercises"
              data-ocid="home-exercise-cta"
              className="cute-button inline-flex items-center gap-2"
            >
              💪 Exercise Library
            </Link>
            <Link
              to="/dashboard"
              data-ocid="home-dashboard-cta"
              className="inline-flex items-center gap-2 border border-primary/40 text-foreground bg-background rounded-2xl px-6 py-3 font-semibold shadow-subtle transition-smooth hover:bg-primary/10"
            >
              📊 My Dashboard
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
