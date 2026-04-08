import { ActivityLogTab } from "@/components/ActivityLogTab";
import { CatMeme } from "@/components/CatMeme";
import { FoodLogTab } from "@/components/FoodLogTab";
import { FoodPhotosTab } from "@/components/FoodPhotosTab";
import { JournalTab } from "@/components/JournalTab";
import { MachineWeightLogTab } from "@/components/MachineWeightLogTab";
import { MealPlanTab } from "@/components/MealPlanTab";
import { PeriodLogTab } from "@/components/PeriodLogTab";
import { ProgressPhotoTab } from "@/components/ProgressPhotoTab";
import { SleepLogTab } from "@/components/SleepLogTab";
import { WaterLogTab } from "@/components/WaterLogTab";
import { WeightLogTab } from "@/components/WeightLogTab";
import { WorkoutLogTab } from "@/components/WorkoutLogTab";
import { WorkoutPlanTab } from "@/components/WorkoutPlanTab";
import { useState } from "react";

type TabId =
  | "weight"
  | "food"
  | "workout"
  | "photos"
  | "water"
  | "period"
  | "machines"
  | "journal"
  | "progress"
  | "sleep"
  | "activity"
  | "mealplan"
  | "workoutplans";

const TABS: { id: TabId; label: string; emoji: string }[] = [
  { id: "weight", label: "Weight", emoji: "⚖️" },
  { id: "food", label: "Food", emoji: "🍎" },
  { id: "workout", label: "Workouts", emoji: "💪" },
  { id: "photos", label: "Food Photos", emoji: "📸" },
  { id: "water", label: "Water", emoji: "💧" },
  { id: "period", label: "Period", emoji: "🌸" },
  { id: "machines", label: "Machines", emoji: "🏋️" },
  { id: "journal", label: "Journal", emoji: "📓" },
  { id: "progress", label: "Progress", emoji: "🖼️" },
  { id: "sleep", label: "Sleep", emoji: "😴" },
  { id: "activity", label: "Activity", emoji: "🐾" },
  { id: "mealplan", label: "Meal Plan", emoji: "📋" },
  { id: "workoutplans", label: "Workout Plans", emoji: "🗓️" },
];

export function LogsPage() {
  const [activeTab, setActiveTab] = useState<TabId>("weight");

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display font-bold text-3xl text-foreground">
            My Logs 📝
          </h1>
          <p className="text-muted-foreground font-body text-sm mt-1">
            Your personal record of all the hard work you've put in! 🌸
          </p>
        </div>
        <CatMeme size="sm" captionOverride="Every log counts! 📝🐾" />
      </div>

      {/* Tab nav — scrollable on mobile */}
      <div
        className="overflow-x-auto pb-1 mb-6"
        role="tablist"
        aria-label="Log sections"
      >
        <div className="flex gap-2 min-w-max bg-muted/30 p-1.5 rounded-2xl border border-border/30">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              data-ocid={`logs-tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-smooth ${
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground shadow-soft"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
              }`}
            >
              <span>{tab.emoji}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab panels */}
      {activeTab === "weight" && <WeightLogTab />}
      {activeTab === "food" && <FoodLogTab />}
      {activeTab === "workout" && <WorkoutLogTab />}
      {activeTab === "photos" && <FoodPhotosTab />}
      {activeTab === "water" && <WaterLogTab />}
      {activeTab === "period" && <PeriodLogTab />}
      {activeTab === "machines" && <MachineWeightLogTab />}
      {activeTab === "journal" && <JournalTab />}
      {activeTab === "progress" && <ProgressPhotoTab />}
      {activeTab === "sleep" && <SleepLogTab />}
      {activeTab === "activity" && <ActivityLogTab />}
      {activeTab === "mealplan" && <MealPlanTab />}
      {activeTab === "workoutplans" && <WorkoutPlanTab />}
    </div>
  );
}
