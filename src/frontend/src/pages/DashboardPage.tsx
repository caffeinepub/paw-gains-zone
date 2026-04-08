import { AchievementsWidget } from "@/components/AchievementsWidget";
import { CalorieBar } from "@/components/CalorieBar";
import { CatDecor, CatMeme } from "@/components/CatMeme";
import { HydrationReminderWidget } from "@/components/HydrationReminderWidget";
import { JournalPreviewWidget } from "@/components/JournalPreviewWidget";
import { MacroBarsWidget } from "@/components/MacroBarsWidget";
import { MotivationalQuoteWidget } from "@/components/MotivationalQuoteWidget";
import { NutritionChecklistWidget } from "@/components/NutritionChecklist";
import { PeriodWidget } from "@/components/PeriodWidget";
import { PeriodWorkoutSuggestions } from "@/components/PeriodWorkoutSuggestions";
import { FoodLogModal, WeightLogModal } from "@/components/QuickLogModal";
import { StreakWidget } from "@/components/StreakWidget";
import { WaterWidget } from "@/components/WaterWidget";
import { WorkoutChecklist } from "@/components/WorkoutChecklist";
import { WorkoutPlanWidget } from "@/components/WorkoutPlanWidget";
import { WorkoutReminderWidget } from "@/components/WorkoutReminderWidget";
import { Button } from "@/components/ui/button";
import {
  useActivityEntryByDate,
  useAddFoodEntry,
  useAddWeightEntry,
  useAddWorkoutEntry,
  useFoodEntriesByDate,
  useNutritionChecklist,
  useProfile,
  useSleepEntryByDate,
  useStreak,
  useUpsertNutritionChecklist,
  useWeightLast30Days,
  useWorkoutEntriesByDate,
} from "@/hooks/useBackend";
import type { FoodEntry, NutritionChecklist, WeightEntry } from "@/types";
import { useState } from "react";
import { toast } from "sonner";

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

function WeightWidget({ weightHistory }: { weightHistory: WeightEntry[] }) {
  if (weightHistory.length === 0) {
    return (
      <div className="card-cute border border-border/30 flex items-center gap-4">
        <span className="text-3xl">⚖️</span>
        <div>
          <p className="font-display font-bold text-base text-foreground">
            No weight logged yet
          </p>
          <p className="text-xs text-muted-foreground">
            Log your weight to track progress! 🌸
          </p>
        </div>
      </div>
    );
  }

  const latest = weightHistory[weightHistory.length - 1];
  const prev =
    weightHistory.length > 1 ? weightHistory[weightHistory.length - 2] : null;
  const diff = prev ? latest.weightKg - prev.weightKg : null;
  const trend =
    diff === null ? null : diff < -0.1 ? "down" : diff > 0.1 ? "up" : "same";

  return (
    <div
      className="card-cute border border-border/30 flex items-center gap-4"
      data-ocid="weight-widget"
    >
      <div className="w-14 h-14 rounded-2xl bg-secondary/20 flex items-center justify-center flex-shrink-0">
        <span className="text-2xl">⚖️</span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">
          Current Weight
        </p>
        <div className="flex items-end gap-2">
          <span className="font-display font-bold text-2xl text-foreground">
            {latest.weightKg}
            <span className="text-sm font-body text-muted-foreground font-normal ml-1">
              kg
            </span>
          </span>
          {trend && (
            <span
              className={`text-sm font-bold pb-0.5 ${
                trend === "down"
                  ? "text-emerald-600"
                  : trend === "up"
                    ? "text-destructive"
                    : "text-muted-foreground"
              }`}
            >
              {trend === "down" ? "↓" : trend === "up" ? "↑" : "→"}
              {diff !== null && ` ${Math.abs(diff).toFixed(1)}kg`}
            </span>
          )}
        </div>
        {prev && (
          <p className="text-xs text-muted-foreground mt-0.5">
            {trend === "down"
              ? "Down from last log! 🎉"
              : trend === "up"
                ? "Up slightly — keep going! 💪"
                : "Holding steady! 🌸"}
          </p>
        )}
      </div>
    </div>
  );
}

export function DashboardPage() {
  const today = todayISO();
  const [weightModalOpen, setWeightModalOpen] = useState(false);
  const [foodModalOpen, setFoodModalOpen] = useState(false);

  const { data: profile } = useProfile();
  const { data: streak = 0 } = useStreak();
  const { data: foodEntries = [] } = useFoodEntriesByDate(today);
  const { data: workoutEntries = [] } = useWorkoutEntriesByDate(today);
  const { data: checklist } = useNutritionChecklist(today);
  const { data: weightHistory = [] } = useWeightLast30Days();
  const { data: sleepToday } = useSleepEntryByDate(today);
  const { data: activityToday } = useActivityEntryByDate(today);

  const addFood = useAddFoodEntry();
  const addWorkout = useAddWorkoutEntry();
  const addWeight = useAddWeightEntry();
  const upsertChecklist = useUpsertNutritionChecklist();

  // Computed totals
  const totalCalories = foodEntries.reduce((s, f) => s + f.calories, 0);
  const totalProtein = foodEntries.reduce((s, f) => s + f.proteinG, 0);
  const totalCarbs = foodEntries.reduce((s, f) => s + f.carbsG, 0);
  const totalFat = foodEntries.reduce((s, f) => s + f.fatG, 0);
  const calorieGoal = profile?.dailyCalorieGoal ?? 1400;
  const proteinGoal = profile?.dailyProteinGoal ?? 95;
  const waterGlasses = checklist?.waterGlasses ?? 0;

  // Sleep / steps computed
  const todaySteps = activityToday?.steps ?? 0;
  const sleepHours = sleepToday?.hoursSlept;

  const dateLabel = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  async function handleLogWeight(weight: number, note: string) {
    try {
      await addWeight.mutateAsync({ date: today, weightKg: weight, note });
      toast.success("Weight logged! You're doing amazing! 💪");
      setWeightModalOpen(false);
    } catch {
      toast.error("Couldn't save — please try again!");
    }
  }

  async function handleLogFood(entry: Omit<FoodEntry, "id">) {
    try {
      await addFood.mutateAsync(entry);
      toast.success("Food logged! Tracking like a pro! 🍎");
      setFoodModalOpen(false);
    } catch {
      toast.error("Couldn't save — please try again!");
    }
  }

  async function handleLogExercise(exerciseName: string) {
    try {
      await addWorkout.mutateAsync({
        date: today,
        exerciseName,
        durationMinutes: 0,
        completed: true,
      });
      toast.success(`${exerciseName} done! Paw-some work! 🐾`);
    } catch {
      toast.error("Couldn't save — please try again!");
    }
  }

  async function handleToggleChecklist(
    key: keyof Omit<
      NutritionChecklist,
      "id" | "date" | "mood" | "waterGlasses"
    >,
  ) {
    const current = checklist ?? {
      id: today,
      date: today,
      waterGlasses: waterGlasses,
      proteinHit: false,
      vegetablesEaten: false,
      avoidedJunk: false,
      mood: 3 as const,
    };
    try {
      await upsertChecklist.mutateAsync({ ...current, [key]: !current[key] });
    } catch {
      toast.error("Couldn't update checklist!");
    }
  }

  async function handleWaterChange(glasses: number) {
    const current = checklist ?? {
      id: today,
      date: today,
      waterGlasses: 0,
      proteinHit: false,
      vegetablesEaten: false,
      avoidedJunk: false,
      mood: 3 as const,
    };
    try {
      await upsertChecklist.mutateAsync({ ...current, waterGlasses: glasses });
    } catch {
      toast.error("Couldn't update water intake!");
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* ─── Greeting Header ──────────────────────────────────────────────────── */}
      <div className="card-cute border border-primary/20 bg-card">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <CatDecor />
              <h1 className="font-display font-bold text-2xl sm:text-3xl text-foreground">
                {getGreeting()}, Aru! 🌸
              </h1>
            </div>
            <p className="text-sm text-muted-foreground font-body">
              {dateLabel}
            </p>
            <p className="text-sm font-semibold text-primary mt-1">
              Every day you show up is a win! You've got this! 🐾✨
            </p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button
              type="button"
              data-ocid="open-weight-modal-btn"
              onClick={() => setWeightModalOpen(true)}
              variant="outline"
              className="rounded-2xl text-xs border-primary/30 text-primary hover:bg-primary/10"
            >
              ⚖️ Log Weight
            </Button>
            <Button
              type="button"
              data-ocid="open-food-modal-btn"
              onClick={() => setFoodModalOpen(true)}
              className="cute-button text-xs py-2 px-4"
            >
              🍎 Log Food
            </Button>
          </div>
        </div>
      </div>

      {/* ─── Motivational Quote ───────────────────────────────────────────────── */}
      <MotivationalQuoteWidget />

      {/* ─── Streak Widget ────────────────────────────────────────────────────── */}
      <StreakWidget streak={streak} />

      {/* ─── Weight at a glance ───────────────────────────────────────────────── */}
      <WeightWidget weightHistory={weightHistory} />

      {/* ─── Calorie Bar ──────────────────────────────────────────────────────── */}
      <CalorieBar
        calories={totalCalories}
        calorieGoal={calorieGoal}
        proteinG={totalProtein}
        proteinGoal={proteinGoal}
        carbsG={totalCarbs}
        fatG={totalFat}
      />

      {/* ─── Today's Sleep + Activity Quick View ──────────────────────────────── */}
      <div className="grid grid-cols-2 gap-4">
        {/* Sleep */}
        <div
          data-ocid="sleep-quick-view"
          className="card-cute border border-secondary/30 flex items-center gap-3"
        >
          <span className="text-3xl">😴</span>
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">
              Sleep
            </p>
            {sleepHours !== undefined ? (
              <>
                <p className="font-display font-bold text-lg text-foreground">
                  {sleepHours}h
                </p>
                <p
                  className={`text-xs font-medium ${sleepHours < 7 ? "text-destructive" : "text-emerald-600"}`}
                >
                  {sleepHours < 7 ? "Get some rest! 🌙" : "Great sleep! ✨"}
                </p>
              </>
            ) : (
              <p className="text-xs text-muted-foreground">Not logged 🌙</p>
            )}
          </div>
        </div>

        {/* Activity */}
        <div
          data-ocid="activity-quick-view"
          className="card-cute border border-primary/20 flex items-center gap-3"
        >
          <span className="text-3xl">🐾</span>
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">
              Steps
            </p>
            {todaySteps > 0 ? (
              <>
                <p className="font-display font-bold text-lg text-foreground">
                  {todaySteps.toLocaleString()}
                </p>
                <p
                  className={`text-xs font-medium ${todaySteps >= 6000 ? "text-emerald-600" : "text-muted-foreground"}`}
                >
                  {todaySteps >= 6000
                    ? "Goal reached! 🎉"
                    : "Keep walking! 🚶‍♀️"}
                </p>
              </>
            ) : (
              <p className="text-xs text-muted-foreground">Not logged 🚶‍♀️</p>
            )}
          </div>
        </div>
      </div>

      {/* ─── Two-column grid: Workout + Nutrition ─────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <WorkoutChecklist
          workoutEntries={workoutEntries}
          onLogExercise={handleLogExercise}
          isLogging={addWorkout.isPending}
        />
        <NutritionChecklistWidget
          checklist={checklist}
          onToggle={handleToggleChecklist}
          isPending={upsertChecklist.isPending}
          waterGlasses={waterGlasses}
          onWaterChange={handleWaterChange}
        />
      </div>

      {/* ─── Reminders grid: Workout + Hydration ──────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <WorkoutReminderWidget />
        <HydrationReminderWidget />
      </div>

      {/* ─── Active Workout Plan ──────────────────────────────────────────────── */}
      <WorkoutPlanWidget />

      {/* ─── Today's food log ─────────────────────────────────────────────────── */}
      {foodEntries.length > 0 && (
        <div className="card-cute border border-border/30 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-semibold text-base text-foreground">
              🍽️ Today's Food Log
            </h3>
            <span className="text-xs bg-muted/60 text-muted-foreground px-2 py-0.5 rounded-full">
              {foodEntries.length} item{foodEntries.length !== 1 ? "s" : ""}
            </span>
          </div>
          <div className="space-y-2">
            {foodEntries.map((entry) => (
              <div
                key={entry.id}
                data-ocid={`food-log-row-${entry.id}`}
                className="flex items-center justify-between bg-muted/30 rounded-xl px-3 py-2.5 border border-border/20"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-foreground truncate">
                    {entry.name}
                  </p>
                  <p className="text-xs text-muted-foreground capitalize">
                    {entry.mealType} · P: {entry.proteinG}g · C: {entry.carbsG}g
                    · F: {entry.fatG}g
                  </p>
                </div>
                <span className="text-sm font-bold text-primary ml-3 flex-shrink-0">
                  {entry.calories} kcal
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ─── Cat meme motivational card ───────────────────────────────────────── */}
      <div className="card-cute border border-primary/20 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
        <CatMeme size="lg" />
        <div className="flex-1">
          <p className="font-display font-bold text-xl text-foreground mb-1">
            Aru is a FITNESS QUEEN! 👑
          </p>
          <p className="text-sm text-muted-foreground font-body">
            Every workout, every logged meal, every glass of water — it all adds
            up. Your future self is cheering you on! 🐾💪
          </p>
          <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-3">
            {[
              "Strong 💪",
              "Beautiful 🌸",
              "Unstoppable 🔥",
              "Cat-approved 🐱",
            ].map((tag) => (
              <span
                key={tag}
                className="text-xs bg-primary/10 text-primary px-2.5 py-1 rounded-full font-semibold border border-primary/20"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ─── Water + Period side by side ──────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <WaterWidget today={today} waterGoal={profile?.waterGoal ?? 8} />
        <PeriodWidget />
      </div>

      {/* ─── Period-Aware Workout Suggestions ────────────────────────────────── */}
      <PeriodWorkoutSuggestions />

      {/* ─── Macro Bars full width ────────────────────────────────────────────── */}
      <MacroBarsWidget foodEntries={foodEntries} profile={profile ?? null} />

      {/* ─── Achievements ─────────────────────────────────────────────────────── */}
      <AchievementsWidget />

      {/* ─── Journal Preview full width ───────────────────────────────────────── */}
      <JournalPreviewWidget today={today} />

      {/* ─── Modals ───────────────────────────────────────────────────────────── */}
      <WeightLogModal
        open={weightModalOpen}
        onClose={() => setWeightModalOpen(false)}
        onSubmit={handleLogWeight}
        isLoading={addWeight.isPending}
      />
      <FoodLogModal
        open={foodModalOpen}
        onClose={() => setFoodModalOpen(false)}
        onSubmit={handleLogFood}
        isLoading={addFood.isPending}
        today={today}
      />
    </div>
  );
}
