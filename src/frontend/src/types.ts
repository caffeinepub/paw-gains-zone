// ─── Navigation ───────────────────────────────────────────────────────────────

export interface NavLink {
  label: string;
  href: string;
  emoji: string;
}

// ─── Workout / Exercise ───────────────────────────────────────────────────────

export type DifficultyLevel = "Beginner" | "Intermediate" | "Advanced";
export type MuscleGroup =
  | "Full Body"
  | "Upper Body"
  | "Lower Body"
  | "Core"
  | "Cardio"
  | "Flexibility";

export interface Exercise {
  id: string;
  name: string;
  description: string;
  sets?: number;
  reps?: string;
  duration?: string;
  restSeconds?: number;
  tips: string[];
  muscles: MuscleGroup[];
  imageUrl?: string;
  youtubeId?: string;
}

export interface WorkoutProgram {
  id: string;
  title: string;
  tagline: string;
  description: string;
  duration: string;
  frequency: string;
  level: DifficultyLevel;
  goal: string;
  exercises: Exercise[];
  emoji: string;
}

// ─── Nutrition ────────────────────────────────────────────────────────────────

export interface MealOption {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  description: string;
  benefits: string[];
  category: "breakfast" | "lunch" | "dinner" | "snack";
}

export interface NutritionGuideline {
  title: string;
  description: string;
  emoji: string;
}

// ─── Progress Tracking ────────────────────────────────────────────────────────

export interface WeeklyGoal {
  id: string;
  label: string;
  target: number;
  unit: string;
  emoji: string;
}

export interface DailyLog {
  date: string; // ISO
  workoutCompleted: boolean;
  workoutNote?: string;
  caloriesIn: number;
  waterGlasses: number;
  mood: 1 | 2 | 3 | 4 | 5;
  weight?: number;
}

// ─── Section ──────────────────────────────────────────────────────────────────

export interface SectionMeta {
  id: string;
  label: string;
  emoji: string;
}

// ─── Backend Tracking Types ───────────────────────────────────────────────────

export interface WeightEntry {
  id: string;
  date: string; // ISO date string
  weightKg: number;
  note?: string;
}

export interface FoodEntry {
  id: string;
  date: string; // ISO date string
  name: string;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  mealType: "breakfast" | "lunch" | "dinner" | "snack";
  note?: string;
  photoUrl?: string;
}

export interface WorkoutEntry {
  id: string;
  date: string; // ISO date string
  exerciseName: string;
  durationMinutes: number;
  sets?: number;
  reps?: string;
  weightKg?: number;
  note?: string;
  completed: boolean;
}

export interface NutritionChecklist {
  id: string;
  date: string; // ISO date string
  waterGlasses: number;
  proteinHit: boolean;
  vegetablesEaten: boolean;
  avoidedJunk: boolean;
  mood: 1 | 2 | 3 | 4 | 5;
}

export interface UserProfile {
  name: string;
  goalWeightKg: number;
  currentWeightKg: number;
  dailyCalorieGoal: number;
  dailyProteinGoal: number;
  workoutsPerWeek: number;
  startDate: string; // ISO date string
  // Extended macro + water goals
  carbsGoal?: number;
  fatGoal?: number;
  waterGoal?: number;
  proteinTarget?: number;
}

// ─── Period Tracking ──────────────────────────────────────────────────────────

export type PeriodIntensity = "light" | "medium" | "heavy";
export type PeriodMood =
  | "Happy"
  | "Calm"
  | "Tired"
  | "Anxious"
  | "Irritable"
  | "Sad";

export interface PeriodEntry {
  id: string;
  startDate: string; // ISO date string
  durationDays: number;
  intensity: PeriodIntensity;
  notes: string;
  crampsLevel?: number; // 1–5
  mood?: PeriodMood;
  flowNotes?: string;
}

export interface PeriodEntryInput {
  startDate: string;
  durationDays: number;
  intensity: PeriodIntensity;
  notes: string;
  crampsLevel?: number;
  mood?: PeriodMood;
  flowNotes?: string;
}

// ─── Water Tracking ───────────────────────────────────────────────────────────

export interface WaterEntry {
  id: string;
  date: string; // ISO date string
  glasses: number;
}

export interface WaterEntryInput {
  date: string;
  glasses: number;
}

// ─── Machine Weight Tracking ──────────────────────────────────────────────────

export interface MachineWeightEntry {
  id: string;
  date: string; // ISO date string
  machineName: string;
  weightKg: number;
  sets: number;
  reps: number;
  notes: string;
}

export interface MachineWeightEntryInput {
  date: string;
  machineName: string;
  weightKg: number;
  sets: number;
  reps: number;
  notes: string;
}

// ─── Journal ──────────────────────────────────────────────────────────────────

export interface JournalEntry {
  id: string;
  date: string; // ISO date string
  content: string;
}

export interface JournalEntryInput {
  date: string;
  content: string;
}

// ─── Progress Photos ──────────────────────────────────────────────────────────

export interface PhotoEntry {
  id: string;
  date: string; // ISO date string
  photoUrl: string;
  note?: string;
  weightAtTime?: number;
}

export interface PhotoEntryInput {
  date: string;
  photoUrl: string;
  note?: string;
  weightAtTime?: number;
}

// ─── Sleep Tracking ───────────────────────────────────────────────────────────

export interface SleepEntry {
  id: string;
  date: string; // ISO date string
  hoursSlept: number;
  energyLevel?: number; // 1–5
}

export interface SleepEntryInput {
  date: string;
  hoursSlept: number;
  energyLevel?: number;
}

// ─── Activity / Steps ─────────────────────────────────────────────────────────

export interface ActivityEntry {
  id: string;
  date: string; // ISO date string
  activityType: string; // walking | running | cycling | yoga | swimming | other
  steps?: number;
  durationMins: number;
  notes?: string;
}

export interface ActivityEntryInput {
  date: string;
  activityType: string;
  steps?: number;
  durationMins: number;
  notes?: string;
}

// ─── Achievements ─────────────────────────────────────────────────────────────

export interface Achievement {
  id: string;
  name: string;
  description: string;
  earnedAt: string; // ISO timestamp string
  emoji: string;
}

// ─── Meal Plans ───────────────────────────────────────────────────────────────

export interface MealPlanSlot {
  date: string; // ISO date string
  slotType: string; // breakfast | lunch | dinner | snack
  mealName: string;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface MealPlanDayTotals {
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface MealPlan {
  id: string;
  name: string;
  weekStartDate: string; // ISO date string
  slots: MealPlanSlot[];
  dailyTotals: Record<string, MealPlanDayTotals>;
}

export interface MealPlanInput {
  name: string;
  weekStartDate: string;
  slots: MealPlanSlot[];
}

// ─── Workout Plans ────────────────────────────────────────────────────────────

export interface WorkoutPlanExercise {
  exerciseId: string;
  exerciseName: string;
  sets: number;
  reps: string;
  durationMinutes?: number;
  notes?: string;
}

export interface WorkoutPlanDay {
  weekday: string; // "monday" | "tuesday" | ... | "sunday"
  exercises: WorkoutPlanExercise[];
}

export interface WorkoutPlan {
  id: string;
  name: string;
  description?: string;
  days: WorkoutPlanDay[];
  isActive: boolean;
  createdAt: bigint;
  updatedAt: bigint;
}

export interface WorkoutPlanInput {
  name: string;
  description?: string;
  days: WorkoutPlanDay[];
}
