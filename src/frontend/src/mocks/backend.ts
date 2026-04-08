import type { ActivityEntry, AchievementEntry, backendInterface, FoodEntry, JournalEntry, MachineWeightEntry, MealPlanEntry, NutritionChecklist, PeriodEntry, PhotoEntry, Profile, SleepEntry, WaterEntry, WeightEntry, WorkoutEntry } from "../backend.d";
import { AchievementId, ActivityType, MealTime, PeriodIntensity, PeriodMood, WeightUnit } from "../backend.d";

const NOW = BigInt(Date.now()) * BigInt(1_000_000);
const TODAY = new Date().toISOString().split("T")[0];

const sampleProfile: Profile = {
  calorieTarget: BigInt(1800),
  userId: { toText: () => "aru-user-id" } as unknown as ReturnType<typeof import("@icp-sdk/core/principal").Principal.fromText>,
  goalWeight: 58,
  name: "Aru",
  createdAt: NOW,
  weightUnit: WeightUnit.kg,
  updatedAt: NOW,
  proteinTarget: BigInt(130),
  carbsGoal: BigInt(180),
  fatGoal: BigInt(60),
  waterGoal: BigInt(8),
};

const sampleWeightEntries: WeightEntry[] = [
  { id: BigInt(1), weight: 63.5, userId: sampleProfile.userId, date: TODAY, createdAt: NOW, notes: "Morning weight" },
  { id: BigInt(2), weight: 63.2, userId: sampleProfile.userId, date: "2026-04-06", createdAt: NOW, notes: "" },
  { id: BigInt(3), weight: 63.0, userId: sampleProfile.userId, date: "2026-04-05", createdAt: NOW, notes: "After workout" },
];

const sampleFoodEntries: FoodEntry[] = [
  { id: BigInt(1), userId: sampleProfile.userId, date: TODAY, fatG: 10, calories: BigInt(350), createdAt: NOW, carbsG: 45, mealName: "Oatmeal with berries", mealTime: MealTime.breakfast, proteinG: 12 },
  { id: BigInt(2), userId: sampleProfile.userId, date: TODAY, fatG: 15, calories: BigInt(450), createdAt: NOW, carbsG: 30, mealName: "Grilled chicken salad", mealTime: MealTime.lunch, proteinG: 35 },
  { id: BigInt(3), userId: sampleProfile.userId, date: TODAY, fatG: 8, calories: BigInt(200), createdAt: NOW, carbsG: 20, mealName: "Greek yogurt & nuts", mealTime: MealTime.snack, proteinG: 15 },
];

const sampleWorkoutEntries: WorkoutEntry[] = [
  { id: BigInt(1), repsDone: BigInt(12), userId: sampleProfile.userId, date: TODAY, createdAt: NOW, notes: "Felt great!", exerciseName: "Squats", workoutDay: "Day 1 - Lower Body", setsDone: BigInt(3) },
  { id: BigInt(2), repsDone: BigInt(10), userId: sampleProfile.userId, date: TODAY, createdAt: NOW, notes: "", exerciseName: "Hip Thrusts", workoutDay: "Day 1 - Lower Body", setsDone: BigInt(3) },
];

const sampleNutritionChecklist: NutritionChecklist = {
  id: BigInt(1),
  waterMet: true,
  userId: sampleProfile.userId,
  date: TODAY,
  createdAt: NOW,
  fiberMet: true,
  updatedAt: NOW,
  calorieMet: false,
  proteinMet: true,
};

const samplePeriodEntries: PeriodEntry[] = [
  {
    id: BigInt(1),
    userId: sampleProfile.userId,
    startDate: "2026-03-28",
    durationDays: BigInt(5),
    intensity: PeriodIntensity.medium,
    notes: "Normal cycle",
    crampsLevel: BigInt(2),
    mood: PeriodMood.Tired,
    flowNotes: "Started light, got heavier day 2",
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: BigInt(2),
    userId: sampleProfile.userId,
    startDate: "2026-02-27",
    durationDays: BigInt(4),
    intensity: PeriodIntensity.light,
    notes: "Lighter than usual",
    crampsLevel: BigInt(1),
    mood: PeriodMood.Calm,
    createdAt: NOW,
    updatedAt: NOW,
  },
];

const sampleWaterEntry: WaterEntry = {
  id: BigInt(1),
  userId: sampleProfile.userId,
  date: TODAY,
  glasses: BigInt(6),
  loggedAt: NOW,
};

const sampleMachineWeightEntries: MachineWeightEntry[] = [
  { id: BigInt(1), userId: sampleProfile.userId, date: TODAY, createdAt: NOW, machineName: "Leg Press", weightKg: 40, sets: BigInt(3), reps: BigInt(12), notes: "Good form" },
  { id: BigInt(2), userId: sampleProfile.userId, date: "2026-04-05", createdAt: NOW, machineName: "Leg Press", weightKg: 37.5, sets: BigInt(3), reps: BigInt(12), notes: "" },
  { id: BigInt(3), userId: sampleProfile.userId, date: TODAY, createdAt: NOW, machineName: "Lat Pulldown", weightKg: 25, sets: BigInt(3), reps: BigInt(10), notes: "" },
];

const sampleJournalEntry = {
  id: BigInt(1),
  userId: sampleProfile.userId,
  date: TODAY,
  content: "Today was a great workout day! Feeling strong and motivated. 💪🐱",
  createdAt: NOW,
  updatedAt: NOW,
};

const samplePhotoEntries: PhotoEntry[] = [
  {
    id: BigInt(1),
    userId: sampleProfile.userId,
    date: "2026-03-01",
    photoUrl: "https://placehold.co/400x500/FFB6D9/fff?text=Week+1",
    note: "Starting point! 🌸",
    weightAtTime: 64.0,
    createdAt: NOW,
  },
  {
    id: BigInt(2),
    userId: sampleProfile.userId,
    date: "2026-04-01",
    photoUrl: "https://placehold.co/400x500/E6D7F0/fff?text=Week+5",
    note: "5 weeks in! Feeling stronger 💪",
    weightAtTime: 63.2,
    createdAt: NOW,
  },
];

export const mockBackend: backendInterface = {
  // ─── Food ────────────────────────────────────────────────────────────────────
  addFoodEntry: async (input) => ({ id: BigInt(99), userId: sampleProfile.userId, createdAt: NOW, photoUrl: undefined, ...input }),
  deleteFoodEntry: async () => true,
  getFoodEntriesByDate: async () => sampleFoodEntries,
  getFoodEntry: async () => sampleFoodEntries[0],
  listFoodEntries: async () => sampleFoodEntries,
  updateFoodEntry: async (_, input) => ({ ...sampleFoodEntries[0], ...input }),

  // ─── Weight ──────────────────────────────────────────────────────────────────
  addWeightEntry: async (input) => ({ id: BigInt(99), userId: sampleProfile.userId, createdAt: NOW, ...input }),
  deleteWeightEntry: async () => true,
  getWeightEntry: async () => sampleWeightEntries[0],
  getWeightLast30Days: async () => sampleWeightEntries,
  listWeightEntries: async () => sampleWeightEntries,
  updateWeightEntry: async (_, input) => ({ ...sampleWeightEntries[0], ...input }),

  // ─── Workout ─────────────────────────────────────────────────────────────────
  addWorkoutEntry: async (input) => ({ id: BigInt(99), userId: sampleProfile.userId, createdAt: NOW, ...input }),
  deleteWorkoutEntry: async () => true,
  getWorkoutEntriesByDate: async () => sampleWorkoutEntries,
  getWorkoutEntry: async () => sampleWorkoutEntries[0],
  listWorkoutEntries: async () => sampleWorkoutEntries,
  updateWorkoutEntry: async (_, input) => ({ ...sampleWorkoutEntries[0], ...input }),

  // ─── Nutrition Checklist ──────────────────────────────────────────────────────
  deleteNutritionChecklist: async () => true,
  getNutritionChecklist: async () => sampleNutritionChecklist,
  listNutritionChecklists: async () => [sampleNutritionChecklist],
  upsertNutritionChecklist: async (input) => ({ ...sampleNutritionChecklist, ...input }),

  // ─── Profile ─────────────────────────────────────────────────────────────────
  deleteProfile: async () => undefined,
  getProfile: async () => sampleProfile,
  upsertProfile: async (input) => ({ ...sampleProfile, ...input }),

  // ─── Streak ──────────────────────────────────────────────────────────────────
  getStreak: async () => BigInt(5),

  // ─── AI Food Analysis ────────────────────────────────────────────────────────
  analyzeFoodPhoto: async () => ({
    foodName: "Grilled chicken salad",
    calories: BigInt(450),
    proteinG: 35,
    carbsG: 20,
    fatG: 12,
    confidence: "high",
  }),
  setClaudeApiKey: async () => undefined,

  // ─── Period ──────────────────────────────────────────────────────────────────
  addPeriodEntry: async () => BigInt(99),
  deletePeriodEntry: async () => true,
  getPeriodEntry: async () => samplePeriodEntries[0],
  listPeriodEntries: async () => samplePeriodEntries,
  updatePeriodEntry: async () => true,

  // ─── Water ───────────────────────────────────────────────────────────────────
  addWaterEntry: async () => BigInt(99),
  deleteWaterEntry: async () => true,
  getWaterEntryByDate: async () => sampleWaterEntry,
  listWaterEntries: async () => [sampleWaterEntry],
  updateWaterEntry: async () => true,

  // ─── Machine Weight ───────────────────────────────────────────────────────────
  addMachineWeightEntry: async () => BigInt(99),
  deleteMachineWeightEntry: async () => true,
  getMachineWeightEntriesByMachine: async (name) =>
    sampleMachineWeightEntries.filter((e) => e.machineName === name),
  getMachineWeightEntry: async () => sampleMachineWeightEntries[0],
  listMachineWeightEntries: async () => sampleMachineWeightEntries,
  updateMachineWeightEntry: async () => true,

  // ─── Journal ─────────────────────────────────────────────────────────────────
  deleteJournalEntry: async () => true,
  getJournalEntryByDate: async () => sampleJournalEntry,
  listJournalEntries: async () => [sampleJournalEntry],
  upsertJournalEntry: async () => BigInt(1),

  // ─── Photos ──────────────────────────────────────────────────────────────────
  addPhotoEntry: async (input) => ({
    id: BigInt(99),
    userId: sampleProfile.userId,
    createdAt: NOW,
    ...input,
  }),
  deletePhotoEntry: async () => true,
  getPhotoEntry: async () => samplePhotoEntries[0],
  listPhotoEntries: async () => samplePhotoEntries,
  updatePhotoEntry: async (_, update) => ({ ...samplePhotoEntries[0], ...update }),

  // ─── Sleep ───────────────────────────────────────────────────────────────────
  addSleepEntry: async (input): Promise<SleepEntry> => ({
    id: BigInt(99),
    userId: sampleProfile.userId,
    date: input.date,
    createdAt: NOW,
    hoursSlept: input.hoursSlept,
    energyLevel: input.energyLevel,
  }),
  deleteSleepEntry: async () => true,
  getSleepEntry: async () => null,
  getSleepEntryByDate: async () => null,
  getLast30DaysSleep: async () => [],
  listSleepEntries: async () => [],
  updateSleepEntry: async (): Promise<SleepEntry | null> => null,

  // ─── Activity ────────────────────────────────────────────────────────────────
  addActivityEntry: async (input): Promise<ActivityEntry> => ({
    id: BigInt(99),
    userId: sampleProfile.userId,
    date: input.date,
    createdAt: NOW,
    activityType: input.activityType as ActivityType,
    steps: input.steps,
    durationMins: input.durationMins,
    notes: input.notes,
  }),
  deleteActivityEntry: async () => true,
  getActivityEntry: async () => null,
  getActivityEntriesByDate: async () => [],
  getTotalSteps: async () => BigInt(0),
  listActivityEntries: async () => [],
  updateActivityEntry: async (): Promise<ActivityEntry | null> => null,

  // ─── Achievements ────────────────────────────────────────────────────────────
  awardAchievement: async (): Promise<AchievementEntry | null> => null,
  hasAchievement: async () => false,
  listAchievements: async () => [],
  getAchievement: async () => null,

  // ─── Meal Plans ──────────────────────────────────────────────────────────────
  createMealPlan: async (input): Promise<MealPlanEntry> => ({
    id: BigInt(99),
    userId: sampleProfile.userId,
    name: input.name,
    weekStartDate: input.weekStartDate,
    slots: input.slots,
    createdAt: NOW,
    totalKcal: BigInt(0),
    totalProteinG: BigInt(0),
    totalCarbsG: BigInt(0),
    totalFatG: BigInt(0),
  }),
  deleteMealPlan: async () => true,
  getMealPlan: async () => null,
  listMealPlans: async () => [],
  updateMealPlan: async (): Promise<MealPlanEntry | null> => null,

  // ─── Workout Plans ────────────────────────────────────────────────────────────
  createWorkoutPlan: async (input) => ({
    id: "mock-plan-id",
    name: input.name,
    description: input.description,
    days: input.days,
    isActive: false,
    createdAt: NOW,
    updatedAt: NOW,
  }),
  deleteWorkoutPlan: async () => false,
  getActiveWorkoutPlan: async () => null,
  getWorkoutPlan: async () => null,
  listWorkoutPlans: async () => [],
  setActiveWorkoutPlan: async () => false,
  updateWorkoutPlan: async () => null,
};
