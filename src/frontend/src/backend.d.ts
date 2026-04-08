import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface SleepEntryUpdate {
    hoursSlept?: number;
    energyLevel?: bigint;
}
export interface MealPlanEntry {
    id: bigint;
    totalProteinG: bigint;
    weekStartDate: DateStr;
    userId: UserId;
    name: string;
    createdAt: Timestamp;
    totalFatG: bigint;
    totalKcal: bigint;
    slots: Array<MealPlanSlot>;
    totalCarbsG: bigint;
}
export type Timestamp = bigint;
export interface JournalEntryInput {
    content: string;
    date: DateStr;
}
export interface WaterEntryInput {
    glasses: bigint;
    date: DateStr;
}
export interface WorkoutPlanExercise {
    exerciseId: string;
    reps: string;
    sets: bigint;
    durationMinutes?: bigint;
    notes?: string;
    exerciseName: string;
}
export interface WorkoutPlanUpdate {
    days?: Array<WorkoutPlanDayInput>;
    name?: string;
    description?: string;
}
export interface Profile {
    proteinTarget?: bigint;
    calorieTarget: bigint;
    userId: UserId;
    goalWeight: number;
    name: string;
    createdAt: Timestamp;
    fatGoal?: bigint;
    carbsGoal?: bigint;
    weightUnit: WeightUnit;
    updatedAt: Timestamp;
    waterGoal?: bigint;
}
export interface PeriodEntryInput {
    durationDays: bigint;
    mood?: PeriodMood;
    notes: string;
    crampsLevel?: bigint;
    intensity: PeriodIntensity;
    startDate: DateStr;
    flowNotes?: string;
}
export interface WorkoutPlanDayInput {
    weekday: string;
    exercises: Array<WorkoutPlanExerciseInput>;
}
export interface MachineWeightEntry {
    id: bigint;
    userId: UserId;
    date: DateStr;
    createdAt: Timestamp;
    reps: bigint;
    sets: bigint;
    weightKg: number;
    notes: string;
    machineName: string;
}
export interface FoodEntryUpdate {
    fatG: number;
    calories: bigint;
    photoUrl?: string;
    carbsG: number;
    mealName: string;
    mealTime: MealTime;
    proteinG: number;
}
export interface WorkoutPlan {
    id: string;
    days: Array<WorkoutPlanDay>;
    name: string;
    createdAt: Timestamp;
    description?: string;
    isActive: boolean;
    updatedAt: Timestamp;
}
export interface FoodEntryInput {
    date: DateStr;
    fatG: number;
    calories: bigint;
    photoUrl?: string;
    carbsG: number;
    mealName: string;
    mealTime: MealTime;
    proteinG: number;
}
export interface FoodAnalysis {
    fatG: number;
    calories: bigint;
    carbsG: number;
    confidence: string;
    proteinG: number;
    foodName: string;
}
export interface NutritionChecklistInput {
    waterMet: boolean;
    date: DateStr;
    fiberMet: boolean;
    calorieMet: boolean;
    proteinMet: boolean;
}
export interface FoodEntry {
    id: bigint;
    userId: UserId;
    date: DateStr;
    fatG: number;
    calories: bigint;
    createdAt: Timestamp;
    photoUrl?: string;
    carbsG: number;
    mealName: string;
    mealTime: MealTime;
    proteinG: number;
}
export interface WorkoutPlanInput {
    days: Array<WorkoutPlanDayInput>;
    name: string;
    description?: string;
}
export interface ActivityEntryInput {
    durationMins?: bigint;
    activityType: ActivityType;
    date: DateStr;
    steps?: bigint;
    notes?: string;
}
export interface AchievementEntry {
    id: AchievementId;
    dateStr: DateStr;
    userId: UserId;
    earnedAt: Timestamp;
}
export interface WorkoutEntryUpdate {
    repsDone: bigint;
    notes: string;
    exerciseName: string;
    workoutDay: string;
    setsDone: bigint;
}
export interface WorkoutPlanExerciseInput {
    exerciseId: string;
    reps: string;
    sets: bigint;
    durationMinutes?: bigint;
    notes?: string;
    exerciseName: string;
}
export interface WeightEntryInput {
    weight: number;
    date: DateStr;
    notes: string;
}
export interface UpdatePeriodEntryInput {
    durationDays?: bigint;
    mood?: PeriodMood;
    notes?: string;
    crampsLevel?: bigint;
    intensity?: PeriodIntensity;
    startDate?: DateStr;
    flowNotes?: string;
}
export interface PhotoEntry {
    id: bigint;
    weightAtTime?: number;
    userId: UserId;
    date: DateStr;
    note?: string;
    createdAt: Timestamp;
    photoUrl: string;
}
export type DateStr = string;
export interface WorkoutPlanDay {
    weekday: string;
    exercises: Array<WorkoutPlanExercise>;
}
export interface SleepEntryInput {
    date: DateStr;
    hoursSlept: number;
    energyLevel?: bigint;
}
export interface PhotoEntryInput {
    weightAtTime?: number;
    date: DateStr;
    note?: string;
    photoUrl: string;
}
export interface SleepEntry {
    id: bigint;
    userId: UserId;
    date: DateStr;
    createdAt: Timestamp;
    hoursSlept: number;
    energyLevel?: bigint;
}
export interface ActivityEntryUpdate {
    durationMins?: bigint;
    activityType?: ActivityType;
    steps?: bigint;
    notes?: string;
}
export interface WeightEntryUpdate {
    weight: number;
    notes: string;
}
export type MealPlanSlot = [DateStr, MealSlot, string, bigint, bigint, bigint, bigint];
export interface WorkoutEntry {
    id: bigint;
    repsDone: bigint;
    userId: UserId;
    date: DateStr;
    createdAt: Timestamp;
    notes: string;
    exerciseName: string;
    workoutDay: string;
    setsDone: bigint;
}
export interface MealPlanUpdate {
    name?: string;
    slots?: Array<MealPlanSlot>;
}
export type UserId = Principal;
export interface NutritionChecklist {
    id: bigint;
    waterMet: boolean;
    userId: UserId;
    date: DateStr;
    createdAt: Timestamp;
    fiberMet: boolean;
    updatedAt: Timestamp;
    calorieMet: boolean;
    proteinMet: boolean;
}
export interface WaterEntry {
    id: bigint;
    glasses: bigint;
    userId: UserId;
    date: DateStr;
    loggedAt: Timestamp;
}
export interface JournalEntry {
    id: bigint;
    content: string;
    userId: UserId;
    date: DateStr;
    createdAt: Timestamp;
    updatedAt: Timestamp;
}
export interface UpdatePhotoEntryInput {
    weightAtTime?: number;
    note?: string;
}
export interface UpdateMachineWeightEntryInput {
    date?: DateStr;
    reps?: bigint;
    sets?: bigint;
    weightKg?: number;
    notes?: string;
    machineName?: string;
}
export interface PeriodEntry {
    id: bigint;
    durationDays: bigint;
    userId: UserId;
    mood?: PeriodMood;
    createdAt: Timestamp;
    updatedAt: Timestamp;
    notes: string;
    crampsLevel?: bigint;
    intensity: PeriodIntensity;
    startDate: DateStr;
    flowNotes?: string;
}
export interface MachineWeightEntryInput {
    date: DateStr;
    reps: bigint;
    sets: bigint;
    weightKg: number;
    notes: string;
    machineName: string;
}
export interface MealPlanInput {
    weekStartDate: DateStr;
    name: string;
    slots: Array<MealPlanSlot>;
}
export interface ActivityEntry {
    id: bigint;
    durationMins?: bigint;
    activityType: ActivityType;
    userId: UserId;
    date: DateStr;
    createdAt: Timestamp;
    steps?: bigint;
    notes?: string;
}
export interface ProfileInput {
    proteinTarget?: bigint;
    calorieTarget: bigint;
    goalWeight: number;
    name: string;
    fatGoal?: bigint;
    carbsGoal?: bigint;
    weightUnit: WeightUnit;
    waterGoal?: bigint;
}
export interface WeightEntry {
    id: bigint;
    weight: number;
    userId: UserId;
    date: DateStr;
    createdAt: Timestamp;
    notes: string;
}
export interface WorkoutEntryInput {
    repsDone: bigint;
    date: DateStr;
    notes: string;
    exerciseName: string;
    workoutDay: string;
    setsDone: bigint;
}
export enum AchievementId {
    sleep8hrs = "sleep8hrs",
    water50Glasses = "water50Glasses",
    streak30 = "streak30",
    streak60 = "streak60",
    firstPeriodLog = "firstPeriodLog",
    weeklyGoalMet = "weeklyGoalMet",
    mealPlan1 = "mealPlan1",
    steps10k = "steps10k",
    firstSleep = "firstSleep",
    firstSteps = "firstSteps",
    firstWorkout = "firstWorkout",
    streak7 = "streak7",
    photos5 = "photos5",
    firstMeal = "firstMeal",
    firstPhoto = "firstPhoto"
}
export enum ActivityType {
    swimming = "swimming",
    other = "other",
    yoga = "yoga",
    walking = "walking",
    cycling = "cycling",
    running = "running"
}
export enum MealTime {
    breakfast = "breakfast",
    lunch = "lunch",
    snack = "snack",
    dinner = "dinner"
}
export enum PeriodIntensity {
    heavy = "heavy",
    light = "light",
    medium = "medium"
}
export enum PeriodMood {
    Sad = "Sad",
    Irritable = "Irritable",
    Calm = "Calm",
    Tired = "Tired",
    Happy = "Happy",
    Anxious = "Anxious"
}
export enum WeightUnit {
    kg = "kg",
    lbs = "lbs"
}
export interface backendInterface {
    addActivityEntry(input: ActivityEntryInput): Promise<ActivityEntry>;
    addFoodEntry(input: FoodEntryInput): Promise<FoodEntry>;
    addMachineWeightEntry(input: MachineWeightEntryInput): Promise<bigint>;
    addPeriodEntry(input: PeriodEntryInput): Promise<bigint>;
    addPhotoEntry(input: PhotoEntryInput): Promise<PhotoEntry>;
    addSleepEntry(input: SleepEntryInput): Promise<SleepEntry>;
    addWaterEntry(input: WaterEntryInput): Promise<bigint>;
    addWeightEntry(input: WeightEntryInput): Promise<WeightEntry>;
    addWorkoutEntry(input: WorkoutEntryInput): Promise<WorkoutEntry>;
    analyzeFoodPhoto(photoBase64: string, mediaType: string): Promise<FoodAnalysis>;
    awardAchievement(id: AchievementId, dateStr: DateStr): Promise<AchievementEntry | null>;
    createMealPlan(input: MealPlanInput): Promise<MealPlanEntry>;
    createWorkoutPlan(input: WorkoutPlanInput): Promise<WorkoutPlan>;
    deleteActivityEntry(id: bigint): Promise<boolean>;
    deleteFoodEntry(id: bigint): Promise<boolean>;
    deleteJournalEntry(date: DateStr): Promise<boolean>;
    deleteMachineWeightEntry(id: bigint): Promise<boolean>;
    deleteMealPlan(id: bigint): Promise<boolean>;
    deleteNutritionChecklist(date: DateStr): Promise<boolean>;
    deletePeriodEntry(id: bigint): Promise<boolean>;
    deletePhotoEntry(id: bigint): Promise<boolean>;
    deleteProfile(): Promise<void>;
    deleteSleepEntry(id: bigint): Promise<boolean>;
    deleteWaterEntry(id: bigint): Promise<boolean>;
    deleteWeightEntry(id: bigint): Promise<boolean>;
    deleteWorkoutEntry(id: bigint): Promise<boolean>;
    deleteWorkoutPlan(planId: string): Promise<boolean>;
    getAchievement(id: AchievementId): Promise<AchievementEntry | null>;
    getActiveWorkoutPlan(): Promise<WorkoutPlan | null>;
    getActivityEntriesByDate(date: DateStr): Promise<Array<ActivityEntry>>;
    getActivityEntry(id: bigint): Promise<ActivityEntry | null>;
    getFoodEntriesByDate(date: DateStr): Promise<Array<FoodEntry>>;
    getFoodEntry(id: bigint): Promise<FoodEntry | null>;
    getJournalEntryByDate(date: DateStr): Promise<JournalEntry | null>;
    getLast30DaysSleep(): Promise<Array<SleepEntry>>;
    getMachineWeightEntriesByMachine(machineName: string): Promise<Array<MachineWeightEntry>>;
    getMachineWeightEntry(id: bigint): Promise<MachineWeightEntry | null>;
    getMealPlan(id: bigint): Promise<MealPlanEntry | null>;
    getNutritionChecklist(date: DateStr): Promise<NutritionChecklist | null>;
    getPeriodEntry(id: bigint): Promise<PeriodEntry | null>;
    getPhotoEntry(id: bigint): Promise<PhotoEntry | null>;
    getProfile(): Promise<Profile | null>;
    getSleepEntry(id: bigint): Promise<SleepEntry | null>;
    getSleepEntryByDate(date: DateStr): Promise<SleepEntry | null>;
    getStreak(today: DateStr): Promise<bigint>;
    getTotalSteps(fromDate: DateStr, toDate: DateStr): Promise<bigint>;
    getWaterEntryByDate(date: DateStr): Promise<WaterEntry | null>;
    getWeightEntry(id: bigint): Promise<WeightEntry | null>;
    getWeightLast30Days(): Promise<Array<WeightEntry>>;
    getWorkoutEntriesByDate(date: DateStr): Promise<Array<WorkoutEntry>>;
    getWorkoutEntry(id: bigint): Promise<WorkoutEntry | null>;
    getWorkoutPlan(planId: string): Promise<WorkoutPlan | null>;
    hasAchievement(id: AchievementId): Promise<boolean>;
    listAchievements(): Promise<Array<AchievementEntry>>;
    listActivityEntries(): Promise<Array<ActivityEntry>>;
    listFoodEntries(): Promise<Array<FoodEntry>>;
    listJournalEntries(): Promise<Array<JournalEntry>>;
    listMachineWeightEntries(): Promise<Array<MachineWeightEntry>>;
    listMealPlans(): Promise<Array<MealPlanEntry>>;
    listNutritionChecklists(): Promise<Array<NutritionChecklist>>;
    listPeriodEntries(): Promise<Array<PeriodEntry>>;
    listPhotoEntries(): Promise<Array<PhotoEntry>>;
    listSleepEntries(): Promise<Array<SleepEntry>>;
    listWaterEntries(): Promise<Array<WaterEntry>>;
    listWeightEntries(): Promise<Array<WeightEntry>>;
    listWorkoutEntries(): Promise<Array<WorkoutEntry>>;
    listWorkoutPlans(): Promise<Array<WorkoutPlan>>;
    setActiveWorkoutPlan(planId: string): Promise<boolean>;
    setClaudeApiKey(apiKey: string): Promise<void>;
    updateActivityEntry(id: bigint, update: ActivityEntryUpdate): Promise<ActivityEntry | null>;
    updateFoodEntry(id: bigint, input: FoodEntryUpdate): Promise<FoodEntry | null>;
    updateMachineWeightEntry(id: bigint, input: UpdateMachineWeightEntryInput): Promise<boolean>;
    updateMealPlan(id: bigint, update: MealPlanUpdate): Promise<MealPlanEntry | null>;
    updatePeriodEntry(id: bigint, input: UpdatePeriodEntryInput): Promise<boolean>;
    updatePhotoEntry(id: bigint, update: UpdatePhotoEntryInput): Promise<PhotoEntry | null>;
    updateSleepEntry(id: bigint, update: SleepEntryUpdate): Promise<SleepEntry | null>;
    updateWaterEntry(id: bigint, glasses: bigint): Promise<boolean>;
    updateWeightEntry(id: bigint, input: WeightEntryUpdate): Promise<WeightEntry | null>;
    updateWorkoutEntry(id: bigint, input: WorkoutEntryUpdate): Promise<WorkoutEntry | null>;
    updateWorkoutPlan(planId: string, update: WorkoutPlanUpdate): Promise<WorkoutPlan | null>;
    upsertJournalEntry(input: JournalEntryInput): Promise<bigint>;
    upsertNutritionChecklist(input: NutritionChecklistInput): Promise<NutritionChecklist>;
    upsertProfile(input: ProfileInput): Promise<Profile>;
}
