import Map "mo:core/Map";


import ProfileLib "lib/profile";
import WeightLib  "lib/weight";
import FoodLib    "lib/food";
import WorkoutLib "lib/workout";
import NutritionLib "lib/nutrition";
import StreakLib   "lib/streak";
import PeriodLib  "lib/period";
import WaterLib   "lib/water";
import MachineLib "lib/machine";
import JournalLib "lib/journal";
import PhotoLib   "lib/photo";
import SleepLib   "lib/sleep";
import ActivityLib "lib/activity";
import MealPlanLib "lib/mealplan";
import AchievementLib "lib/achievement";
import WorkoutPlanLib "lib/workoutplan";

import ProfileApi  "mixins/profile-api";
import WeightApi   "mixins/weight-api";
import FoodApi     "mixins/food-api";
import WorkoutApi  "mixins/workout-api";
import NutritionApi "mixins/nutrition-api";
import StreakApi    "mixins/streak-api";
import PeriodApi   "mixins/period-api";
import WaterApi    "mixins/water-api";
import MachineApi  "mixins/machine-api";
import JournalApi  "mixins/journal-api";
import PhotoApi    "mixins/photo-api";
import SleepApi    "mixins/sleep-api";
import ActivityApi "mixins/activity-api";
import MealPlanApi "mixins/mealplan-api";
import AchievementApi "mixins/achievement-api";
import WorkoutPlanApi "mixins/workoutplan-api";


actor {
  // ── Shared state ──────────────────────────────────────────────────────────
  let profiles            : ProfileLib.State    = Map.empty();
  let weights             : WeightLib.State     = Map.empty();
  let foods               : FoodLib.State       = Map.empty();
  let workouts            : WorkoutLib.State    = Map.empty();
  let nutritionChecklists : NutritionLib.State  = Map.empty();
  let streaks             : StreakLib.State     = Map.empty();
  let periods             : PeriodLib.State     = Map.empty();
  let waters              : WaterLib.State      = Map.empty();
  let machines            : MachineLib.State    = Map.empty();
  let journals            : JournalLib.State    = Map.empty();
  let photos              : PhotoLib.State      = Map.empty();
  let sleeps              : SleepLib.State      = Map.empty();
  let activities          : ActivityLib.State   = Map.empty();
  let mealPlans           : MealPlanLib.State   = Map.empty();
  let achievements        : AchievementLib.State = Map.empty();
  let workoutPlans        : WorkoutPlanLib.State = Map.empty();

  let weightCounter      = { var value : Nat = 0 };
  let foodCounter        = { var value : Nat = 0 };
  let workoutCounter     = { var value : Nat = 0 };
  let nutritionCounter   = { var value : Nat = 0 };
  let claudeApiKey       = { var value : Text = "" };
  let periodCounter      = { var value : Nat = 0 };
  let waterCounter       = { var value : Nat = 0 };
  let machineCounter     = { var value : Nat = 0 };
  let journalCounter     = { var value : Nat = 0 };
  let photoCounter       = { var value : Nat = 0 };
  let sleepCounter       = { var value : Nat = 0 };
  let activityCounter    = { var value : Nat = 0 };
  let mealPlanCounter    = { var value : Nat = 0 };
  let workoutPlanCounter = { var value : Nat = 0 };

  // ── Mixin composition ─────────────────────────────────────────────────────
  include ProfileApi(profiles);
  include WeightApi(weights, weightCounter);
  include FoodApi(foods, foodCounter, streaks, claudeApiKey);
  include WorkoutApi(workouts, workoutCounter, streaks);
  include NutritionApi(nutritionChecklists, nutritionCounter, streaks);
  include StreakApi(streaks);
  include PeriodApi(periods, periodCounter);
  include WaterApi(waters, waterCounter);
  include MachineApi(machines, machineCounter);
  include JournalApi(journals, journalCounter);
  include PhotoApi(photos, photoCounter);
  include SleepApi(sleeps, sleepCounter);
  include ActivityApi(activities, activityCounter);
  include MealPlanApi(mealPlans, mealPlanCounter);
  include AchievementApi(achievements);
  include WorkoutPlanApi(workoutPlans, workoutPlanCounter);
};
