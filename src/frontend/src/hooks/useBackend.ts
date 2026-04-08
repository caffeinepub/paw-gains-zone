import { createActor } from "@/backend";
import type {
  PeriodIntensity as BackendPeriodIntensity,
  PeriodMood as BackendPeriodMood,
} from "@/backend.d";
import type {
  Achievement,
  ActivityEntry,
  ActivityEntryInput,
  FoodEntry,
  JournalEntry,
  JournalEntryInput,
  MachineWeightEntry,
  MachineWeightEntryInput,
  MealPlan,
  MealPlanInput,
  MealPlanSlot,
  NutritionChecklist,
  PeriodEntry,
  PeriodEntryInput,
  PeriodIntensity,
  PeriodMood,
  PhotoEntry,
  PhotoEntryInput,
  SleepEntry,
  SleepEntryInput,
  UserProfile,
  WaterEntry,
  WaterEntryInput,
  WeightEntry,
  WorkoutEntry,
  WorkoutPlan,
  WorkoutPlanInput,
} from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// ─── Actor helper ─────────────────────────────────────────────────────────────

function useBackendActor() {
  return useActor(createActor);
}

// ─── Intensity / Mood conversion helpers ──────────────────────────────────────

function toBackendIntensity(
  intensity: PeriodIntensity,
): BackendPeriodIntensity {
  return intensity as unknown as BackendPeriodIntensity;
}

function fromBackendIntensity(
  intensity: BackendPeriodIntensity,
): PeriodIntensity {
  return intensity as unknown as PeriodIntensity;
}

function toBackendMood(mood: PeriodMood): BackendPeriodMood {
  return mood as unknown as BackendPeriodMood;
}

function fromBackendMood(mood: BackendPeriodMood): PeriodMood {
  return mood as unknown as PeriodMood;
}

// ─── Weight ───────────────────────────────────────────────────────────────────

export function useWeightEntries() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<WeightEntry[]>({
    queryKey: ["weightEntries"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await (
        actor as unknown as { listWeightEntries: () => Promise<WeightEntry[]> }
      ).listWeightEntries();
      return raw;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useWeightLast30Days() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<WeightEntry[]>({
    queryKey: ["weightLast30Days"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await (
        actor as unknown as {
          getWeightLast30Days: () => Promise<WeightEntry[]>;
        }
      ).getWeightLast30Days();
      return raw;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddWeightEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (entry: Omit<WeightEntry, "id">) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          addWeightEntry: (e: Omit<WeightEntry, "id">) => Promise<WeightEntry>;
        }
      ).addWeightEntry(entry);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["weightEntries"] });
      qc.invalidateQueries({ queryKey: ["weightLast30Days"] });
    },
  });
}

export function useDeleteWeightEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as { deleteWeightEntry: (id: bigint) => Promise<void> }
      ).deleteWeightEntry(BigInt(id));
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["weightEntries"] });
      qc.invalidateQueries({ queryKey: ["weightLast30Days"] });
    },
  });
}

// ─── Food ─────────────────────────────────────────────────────────────────────

export function useFoodEntriesByDate(date: string) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<FoodEntry[]>({
    queryKey: ["foodEntries", date],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await (
        actor as unknown as {
          getFoodEntriesByDate: (d: string) => Promise<FoodEntry[]>;
        }
      ).getFoodEntriesByDate(date);
      return raw;
    },
    enabled: !!actor && !isFetching && !!date,
  });
}

export function useAddFoodEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (entry: Omit<FoodEntry, "id">) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          addFoodEntry: (e: Omit<FoodEntry, "id">) => Promise<FoodEntry>;
        }
      ).addFoodEntry(entry);
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["foodEntries", vars.date] });
    },
  });
}

export function useDeleteFoodEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (vars: { id: string; date: string }) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as { deleteFoodEntry: (id: bigint) => Promise<void> }
      ).deleteFoodEntry(BigInt(vars.id));
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["foodEntries", vars.date] });
    },
  });
}

// ─── Food Photo AI Analysis ────────────────────────────────────────────────────

export interface FoodAnalysisResult {
  foodName: string;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  confidence: string;
}

export function useAnalyzeFoodPhoto() {
  const { actor } = useBackendActor();
  return useMutation({
    mutationFn: async (vars: {
      photoBase64: string;
      mediaType: string;
    }): Promise<FoodAnalysisResult> => {
      if (!actor) throw new Error("Not connected");
      const raw = await (
        actor as unknown as {
          analyzeFoodPhoto: (
            photoBase64: string,
            mediaType: string,
          ) => Promise<{
            foodName: string;
            calories: bigint;
            proteinG: number;
            carbsG: number;
            fatG: number;
            confidence: string;
          }>;
        }
      ).analyzeFoodPhoto(vars.photoBase64, vars.mediaType);
      return {
        foodName: raw.foodName,
        calories: Number(raw.calories),
        proteinG: raw.proteinG,
        carbsG: raw.carbsG,
        fatG: raw.fatG,
        confidence: raw.confidence,
      };
    },
  });
}

// ─── Workout ──────────────────────────────────────────────────────────────────

export function useWorkoutEntriesByDate(date: string) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<WorkoutEntry[]>({
    queryKey: ["workoutEntries", date],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await (
        actor as unknown as {
          getWorkoutEntriesByDate: (d: string) => Promise<WorkoutEntry[]>;
        }
      ).getWorkoutEntriesByDate(date);
      return raw;
    },
    enabled: !!actor && !isFetching && !!date,
  });
}

export function useAddWorkoutEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (entry: Omit<WorkoutEntry, "id">) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          addWorkoutEntry: (
            e: Omit<WorkoutEntry, "id">,
          ) => Promise<WorkoutEntry>;
        }
      ).addWorkoutEntry(entry);
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["workoutEntries", vars.date] });
    },
  });
}

export function useDeleteWorkoutEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (vars: { id: string; date: string }) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          deleteWorkoutEntry: (id: bigint) => Promise<void>;
        }
      ).deleteWorkoutEntry(BigInt(vars.id));
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["workoutEntries", vars.date] });
    },
  });
}

// ─── Nutrition Checklist ──────────────────────────────────────────────────────

export function useNutritionChecklist(date: string) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<NutritionChecklist | null>({
    queryKey: ["nutritionChecklist", date],
    queryFn: async () => {
      if (!actor) return null;
      const raw = await (
        actor as unknown as {
          getNutritionChecklist: (
            d: string,
          ) => Promise<NutritionChecklist | null>;
        }
      ).getNutritionChecklist(date);
      return raw ?? null;
    },
    enabled: !!actor && !isFetching && !!date,
  });
}

export function useUpsertNutritionChecklist() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (checklist: NutritionChecklist) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          upsertNutritionChecklist: (
            c: NutritionChecklist,
          ) => Promise<NutritionChecklist>;
        }
      ).upsertNutritionChecklist(checklist);
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["nutritionChecklist", vars.date] });
    },
  });
}

// ─── Profile ──────────────────────────────────────────────────────────────────

export function useProfile() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<UserProfile | null>({
    queryKey: ["profile"],
    queryFn: async () => {
      if (!actor) return null;
      const raw = await (
        actor as unknown as { getProfile: () => Promise<UserProfile | null> }
      ).getProfile();
      return raw ?? null;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpsertProfile() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          upsertProfile: (p: UserProfile) => Promise<UserProfile>;
        }
      ).upsertProfile(profile);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["profile"] });
    },
  });
}

// ─── Streak ───────────────────────────────────────────────────────────────────

export function useStreak() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<number>({
    queryKey: ["streak"],
    queryFn: async () => {
      if (!actor) return 0;
      const today = new Date().toISOString().split("T")[0];
      const raw = await (
        actor as unknown as {
          getStreak: (today: string) => Promise<bigint>;
        }
      ).getStreak(today);
      return Number(raw);
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Period Tracking ──────────────────────────────────────────────────────────

export function usePeriodEntries() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<PeriodEntry[]>({
    queryKey: ["periodEntries"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await (
        actor as unknown as {
          listPeriodEntries: () => Promise<
            Array<{
              id: bigint;
              startDate: string;
              durationDays: bigint;
              intensity: BackendPeriodIntensity;
              notes: string;
              crampsLevel?: bigint;
              mood?: BackendPeriodMood;
              flowNotes?: string;
            }>
          >;
        }
      ).listPeriodEntries();
      return raw
        .map((e) => ({
          id: String(e.id),
          startDate: e.startDate,
          durationDays: Number(e.durationDays),
          intensity: fromBackendIntensity(e.intensity),
          notes: e.notes,
          crampsLevel:
            e.crampsLevel !== undefined ? Number(e.crampsLevel) : undefined,
          mood: e.mood !== undefined ? fromBackendMood(e.mood) : undefined,
          flowNotes: e.flowNotes,
        }))
        .sort(
          (a, b) =>
            new Date(b.startDate).getTime() - new Date(a.startDate).getTime(),
        );
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddPeriodEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: PeriodEntryInput) => {
      if (!actor) throw new Error("Not connected");
      const id = await (
        actor as unknown as {
          addPeriodEntry: (i: {
            startDate: string;
            durationDays: bigint;
            intensity: BackendPeriodIntensity;
            notes: string;
            crampsLevel?: bigint;
            mood?: BackendPeriodMood;
            flowNotes?: string;
          }) => Promise<bigint>;
        }
      ).addPeriodEntry({
        startDate: input.startDate,
        durationDays: BigInt(input.durationDays),
        intensity: toBackendIntensity(input.intensity),
        notes: input.notes,
        crampsLevel:
          input.crampsLevel !== undefined
            ? BigInt(input.crampsLevel)
            : undefined,
        mood: input.mood !== undefined ? toBackendMood(input.mood) : undefined,
        flowNotes: input.flowNotes,
      });
      return String(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["periodEntries"] });
    },
  });
}

export function useUpdatePeriodEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (vars: {
      id: string;
      input: Partial<PeriodEntryInput>;
    }) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          updatePeriodEntry: (
            id: bigint,
            input: {
              startDate?: string;
              durationDays?: bigint;
              intensity?: BackendPeriodIntensity;
              notes?: string;
              crampsLevel?: bigint;
              mood?: BackendPeriodMood;
              flowNotes?: string;
            },
          ) => Promise<boolean>;
        }
      ).updatePeriodEntry(BigInt(vars.id), {
        startDate: vars.input.startDate,
        durationDays:
          vars.input.durationDays !== undefined
            ? BigInt(vars.input.durationDays)
            : undefined,
        intensity: vars.input.intensity
          ? toBackendIntensity(vars.input.intensity)
          : undefined,
        notes: vars.input.notes,
        crampsLevel:
          vars.input.crampsLevel !== undefined
            ? BigInt(vars.input.crampsLevel)
            : undefined,
        mood: vars.input.mood ? toBackendMood(vars.input.mood) : undefined,
        flowNotes: vars.input.flowNotes,
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["periodEntries"] });
    },
  });
}

export function useDeletePeriodEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          deletePeriodEntry: (id: bigint) => Promise<boolean>;
        }
      ).deletePeriodEntry(BigInt(id));
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["periodEntries"] });
    },
  });
}

// ─── Water Tracking ───────────────────────────────────────────────────────────

export function useWaterEntryByDate(date: string) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<WaterEntry | null>({
    queryKey: ["waterEntry", date],
    queryFn: async () => {
      if (!actor) return null;
      const raw = await (
        actor as unknown as {
          getWaterEntryByDate: (d: string) => Promise<{
            id: bigint;
            date: string;
            glasses: bigint;
          } | null>;
        }
      ).getWaterEntryByDate(date);
      if (!raw) return null;
      return {
        id: String(raw.id),
        date: raw.date,
        glasses: Number(raw.glasses),
      };
    },
    enabled: !!actor && !isFetching && !!date,
  });
}

export function useListWaterEntries() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<WaterEntry[]>({
    queryKey: ["waterEntries"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await (
        actor as unknown as {
          listWaterEntries: () => Promise<
            Array<{ id: bigint; date: string; glasses: bigint }>
          >;
        }
      ).listWaterEntries();
      return raw.map((e) => ({
        id: String(e.id),
        date: e.date,
        glasses: Number(e.glasses),
      }));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddWaterEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: WaterEntryInput) => {
      if (!actor) throw new Error("Not connected");
      const id = await (
        actor as unknown as {
          addWaterEntry: (i: {
            date: string;
            glasses: bigint;
          }) => Promise<bigint>;
        }
      ).addWaterEntry({ date: input.date, glasses: BigInt(input.glasses) });
      return String(id);
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["waterEntry", vars.date] });
      qc.invalidateQueries({ queryKey: ["waterEntries"] });
    },
  });
}

export function useUpdateWaterEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (vars: { id: string; glasses: number; date: string }) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          updateWaterEntry: (id: bigint, glasses: bigint) => Promise<boolean>;
        }
      ).updateWaterEntry(BigInt(vars.id), BigInt(vars.glasses));
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["waterEntry", vars.date] });
      qc.invalidateQueries({ queryKey: ["waterEntries"] });
    },
  });
}

export function useDeleteWaterEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (vars: { id: string; date: string }) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          deleteWaterEntry: (id: bigint) => Promise<boolean>;
        }
      ).deleteWaterEntry(BigInt(vars.id));
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["waterEntry", vars.date] });
      qc.invalidateQueries({ queryKey: ["waterEntries"] });
    },
  });
}

// ─── Machine Weight Tracking ──────────────────────────────────────────────────

export function useMachineWeightEntries() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<MachineWeightEntry[]>({
    queryKey: ["machineWeightEntries"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await (
        actor as unknown as {
          listMachineWeightEntries: () => Promise<
            Array<{
              id: bigint;
              date: string;
              machineName: string;
              weightKg: number;
              sets: bigint;
              reps: bigint;
              notes: string;
            }>
          >;
        }
      ).listMachineWeightEntries();
      return raw.map((e) => ({
        id: String(e.id),
        date: e.date,
        machineName: e.machineName,
        weightKg: e.weightKg,
        sets: Number(e.sets),
        reps: Number(e.reps),
        notes: e.notes,
      }));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMachineWeightEntriesByMachine(machineName: string) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<MachineWeightEntry[]>({
    queryKey: ["machineWeightEntries", "byMachine", machineName],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await (
        actor as unknown as {
          getMachineWeightEntriesByMachine: (name: string) => Promise<
            Array<{
              id: bigint;
              date: string;
              machineName: string;
              weightKg: number;
              sets: bigint;
              reps: bigint;
              notes: string;
            }>
          >;
        }
      ).getMachineWeightEntriesByMachine(machineName);
      return raw.map((e) => ({
        id: String(e.id),
        date: e.date,
        machineName: e.machineName,
        weightKg: e.weightKg,
        sets: Number(e.sets),
        reps: Number(e.reps),
        notes: e.notes,
      }));
    },
    enabled: !!actor && !isFetching && !!machineName,
  });
}

export function useAddMachineWeightEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: MachineWeightEntryInput) => {
      if (!actor) throw new Error("Not connected");
      const id = await (
        actor as unknown as {
          addMachineWeightEntry: (i: {
            date: string;
            machineName: string;
            weightKg: number;
            sets: bigint;
            reps: bigint;
            notes: string;
          }) => Promise<bigint>;
        }
      ).addMachineWeightEntry({
        date: input.date,
        machineName: input.machineName,
        weightKg: input.weightKg,
        sets: BigInt(input.sets),
        reps: BigInt(input.reps),
        notes: input.notes,
      });
      return String(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["machineWeightEntries"] });
    },
  });
}

export function useUpdateMachineWeightEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (vars: {
      id: string;
      input: Partial<MachineWeightEntryInput>;
    }) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          updateMachineWeightEntry: (
            id: bigint,
            input: {
              date?: string;
              machineName?: string;
              weightKg?: number;
              sets?: bigint;
              reps?: bigint;
              notes?: string;
            },
          ) => Promise<boolean>;
        }
      ).updateMachineWeightEntry(BigInt(vars.id), {
        date: vars.input.date,
        machineName: vars.input.machineName,
        weightKg: vars.input.weightKg,
        sets:
          vars.input.sets !== undefined ? BigInt(vars.input.sets) : undefined,
        reps:
          vars.input.reps !== undefined ? BigInt(vars.input.reps) : undefined,
        notes: vars.input.notes,
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["machineWeightEntries"] });
    },
  });
}

export function useDeleteMachineWeightEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          deleteMachineWeightEntry: (id: bigint) => Promise<boolean>;
        }
      ).deleteMachineWeightEntry(BigInt(id));
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["machineWeightEntries"] });
    },
  });
}

// ─── Journal ──────────────────────────────────────────────────────────────────

export function useJournalEntryByDate(date: string) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<JournalEntry | null>({
    queryKey: ["journalEntry", date],
    queryFn: async () => {
      if (!actor) return null;
      const raw = await (
        actor as unknown as {
          getJournalEntryByDate: (d: string) => Promise<{
            id: bigint;
            date: string;
            content: string;
          } | null>;
        }
      ).getJournalEntryByDate(date);
      if (!raw) return null;
      return { id: String(raw.id), date: raw.date, content: raw.content };
    },
    enabled: !!actor && !isFetching && !!date,
  });
}

export function useListJournalEntries() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<JournalEntry[]>({
    queryKey: ["journalEntries"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await (
        actor as unknown as {
          listJournalEntries: () => Promise<
            Array<{ id: bigint; date: string; content: string }>
          >;
        }
      ).listJournalEntries();
      return raw.map((e) => ({
        id: String(e.id),
        date: e.date,
        content: e.content,
      }));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpsertJournalEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: JournalEntryInput) => {
      if (!actor) throw new Error("Not connected");
      const id = await (
        actor as unknown as {
          upsertJournalEntry: (i: {
            date: string;
            content: string;
          }) => Promise<bigint>;
        }
      ).upsertJournalEntry(input);
      return String(id);
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["journalEntry", vars.date] });
      qc.invalidateQueries({ queryKey: ["journalEntries"] });
    },
  });
}

export function useDeleteJournalEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (vars: { date: string }) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          deleteJournalEntry: (date: string) => Promise<boolean>;
        }
      ).deleteJournalEntry(vars.date);
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["journalEntry", vars.date] });
      qc.invalidateQueries({ queryKey: ["journalEntries"] });
    },
  });
}

export function useSetClaudeApiKey() {
  const { actor } = useBackendActor();
  return useMutation({
    mutationFn: async (apiKey: string) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          setClaudeApiKey: (key: string) => Promise<void>;
        }
      ).setClaudeApiKey(apiKey);
    },
  });
}

// ─── Photo Entries ────────────────────────────────────────────────────────────

export function useListPhotoEntries() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<PhotoEntry[]>({
    queryKey: ["photoEntries"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await (
        actor as unknown as {
          listPhotoEntries: () => Promise<
            Array<{
              id: bigint;
              date: string;
              photoUrl: string;
              note?: string;
              weightAtTime?: number;
            }>
          >;
        }
      ).listPhotoEntries();
      return raw
        .map((e) => ({
          id: String(e.id),
          date: e.date,
          photoUrl: e.photoUrl,
          note: e.note,
          weightAtTime: e.weightAtTime,
        }))
        .sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
        );
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddPhotoEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: PhotoEntryInput) => {
      if (!actor) throw new Error("Not connected");
      const raw = await (
        actor as unknown as {
          addPhotoEntry: (i: {
            date: string;
            photoUrl: string;
            note?: string;
            weightAtTime?: number;
          }) => Promise<{
            id: bigint;
            date: string;
            photoUrl: string;
            note?: string;
            weightAtTime?: number;
          }>;
        }
      ).addPhotoEntry(input);
      return {
        id: String(raw.id),
        date: raw.date,
        photoUrl: raw.photoUrl,
        note: raw.note,
        weightAtTime: raw.weightAtTime,
      };
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["photoEntries"] });
    },
  });
}

export function useUpdatePhotoEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (vars: {
      id: string;
      note?: string;
      weightAtTime?: number;
    }) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          updatePhotoEntry: (
            id: bigint,
            update: { note?: string; weightAtTime?: number },
          ) => Promise<{ id: bigint } | null>;
        }
      ).updatePhotoEntry(BigInt(vars.id), {
        note: vars.note,
        weightAtTime: vars.weightAtTime,
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["photoEntries"] });
    },
  });
}

export function useDeletePhotoEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          deletePhotoEntry: (id: bigint) => Promise<boolean>;
        }
      ).deletePhotoEntry(BigInt(id));
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["photoEntries"] });
    },
  });
}

// ─── Sleep Tracking ───────────────────────────────────────────────────────────

export function useSleepEntryByDate(date: string) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<SleepEntry | null>({
    queryKey: ["sleepEntry", date],
    queryFn: async () => {
      if (!actor) return null;
      const raw = await (
        actor as unknown as {
          getSleepEntryByDate: (d: string) => Promise<{
            id: bigint;
            date: string;
            hoursSlept: number;
            energyLevel?: bigint;
          } | null>;
        }
      ).getSleepEntryByDate(date);
      if (!raw) return null;
      return {
        id: String(raw.id),
        date: raw.date,
        hoursSlept: raw.hoursSlept,
        energyLevel:
          raw.energyLevel !== undefined ? Number(raw.energyLevel) : undefined,
      };
    },
    enabled: !!actor && !isFetching && !!date,
  });
}

export function useListSleepEntries() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<SleepEntry[]>({
    queryKey: ["sleepEntries"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await (
        actor as unknown as {
          listSleepEntries: () => Promise<
            Array<{
              id: bigint;
              date: string;
              hoursSlept: number;
              energyLevel?: bigint;
            }>
          >;
        }
      ).listSleepEntries();
      return raw.map((e) => ({
        id: String(e.id),
        date: e.date,
        hoursSlept: e.hoursSlept,
        energyLevel:
          e.energyLevel !== undefined ? Number(e.energyLevel) : undefined,
      }));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSleepLast30Days() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<SleepEntry[]>({
    queryKey: ["sleepLast30Days"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await (
        actor as unknown as {
          getLast30DaysSleep: () => Promise<
            Array<{
              id: bigint;
              date: string;
              hoursSlept: number;
              energyLevel?: bigint;
            }>
          >;
        }
      ).getLast30DaysSleep();
      return raw.map((e) => ({
        id: String(e.id),
        date: e.date,
        hoursSlept: e.hoursSlept,
        energyLevel:
          e.energyLevel !== undefined ? Number(e.energyLevel) : undefined,
      }));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddSleepEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: SleepEntryInput) => {
      if (!actor) throw new Error("Not connected");
      const id = await (
        actor as unknown as {
          addSleepEntry: (i: {
            date: string;
            hoursSlept: number;
            energyLevel?: bigint;
          }) => Promise<bigint>;
        }
      ).addSleepEntry({
        date: input.date,
        hoursSlept: input.hoursSlept,
        energyLevel:
          input.energyLevel !== undefined
            ? BigInt(input.energyLevel)
            : undefined,
      });
      return String(id);
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["sleepEntry", vars.date] });
      qc.invalidateQueries({ queryKey: ["sleepEntries"] });
      qc.invalidateQueries({ queryKey: ["sleepLast30Days"] });
    },
  });
}

export function useUpdateSleepEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (vars: {
      id: string;
      input: Partial<SleepEntryInput>;
    }) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          updateSleepEntry: (
            id: bigint,
            input: {
              date?: string;
              hoursSlept?: number;
              energyLevel?: bigint;
            },
          ) => Promise<boolean>;
        }
      ).updateSleepEntry(BigInt(vars.id), {
        date: vars.input.date,
        hoursSlept: vars.input.hoursSlept,
        energyLevel:
          vars.input.energyLevel !== undefined
            ? BigInt(vars.input.energyLevel)
            : undefined,
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["sleepEntries"] });
      qc.invalidateQueries({ queryKey: ["sleepLast30Days"] });
    },
  });
}

export function useDeleteSleepEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (vars: { id: string; date: string }) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          deleteSleepEntry: (id: bigint) => Promise<boolean>;
        }
      ).deleteSleepEntry(BigInt(vars.id));
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["sleepEntry", vars.date] });
      qc.invalidateQueries({ queryKey: ["sleepEntries"] });
      qc.invalidateQueries({ queryKey: ["sleepLast30Days"] });
    },
  });
}

// ─── Activity / Steps Tracking ────────────────────────────────────────────────

export function useActivityEntryByDate(date: string) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<ActivityEntry | null>({
    queryKey: ["activityEntry", date],
    queryFn: async () => {
      if (!actor) return null;
      const raw = await (
        actor as unknown as {
          getActivityEntriesByDate: (d: string) => Promise<{
            id: bigint;
            date: string;
            activityType: string;
            steps?: bigint;
            durationMins: bigint;
            notes?: string;
          } | null>;
        }
      ).getActivityEntriesByDate(date);
      if (!raw) return null;
      return {
        id: String(raw.id),
        date: raw.date,
        activityType: raw.activityType,
        steps: raw.steps !== undefined ? Number(raw.steps) : undefined,
        durationMins: Number(raw.durationMins),
        notes: raw.notes,
      };
    },
    enabled: !!actor && !isFetching && !!date,
  });
}

export function useListActivityEntries() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<ActivityEntry[]>({
    queryKey: ["activityEntries"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await (
        actor as unknown as {
          listActivityEntries: () => Promise<
            Array<{
              id: bigint;
              date: string;
              activityType: string;
              steps?: bigint;
              durationMins: bigint;
              notes?: string;
            }>
          >;
        }
      ).listActivityEntries();
      return raw.map((e) => ({
        id: String(e.id),
        date: e.date,
        activityType: e.activityType,
        steps: e.steps !== undefined ? Number(e.steps) : undefined,
        durationMins: Number(e.durationMins),
        notes: e.notes,
      }));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddActivityEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: ActivityEntryInput) => {
      if (!actor) throw new Error("Not connected");
      const id = await (
        actor as unknown as {
          addActivityEntry: (i: {
            date: string;
            activityType: string;
            steps?: bigint;
            durationMins: bigint;
            notes?: string;
          }) => Promise<bigint>;
        }
      ).addActivityEntry({
        date: input.date,
        activityType: input.activityType,
        steps: input.steps !== undefined ? BigInt(input.steps) : undefined,
        durationMins: BigInt(input.durationMins),
        notes: input.notes,
      });
      return String(id);
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["activityEntry", vars.date] });
      qc.invalidateQueries({ queryKey: ["activityEntries"] });
    },
  });
}

export function useUpdateActivityEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (vars: {
      id: string;
      input: Partial<ActivityEntryInput>;
    }) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          updateActivityEntry: (
            id: bigint,
            input: {
              date?: string;
              activityType?: string;
              steps?: bigint;
              durationMins?: bigint;
              notes?: string;
            },
          ) => Promise<boolean>;
        }
      ).updateActivityEntry(BigInt(vars.id), {
        date: vars.input.date,
        activityType: vars.input.activityType,
        steps:
          vars.input.steps !== undefined ? BigInt(vars.input.steps) : undefined,
        durationMins:
          vars.input.durationMins !== undefined
            ? BigInt(vars.input.durationMins)
            : undefined,
        notes: vars.input.notes,
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["activityEntries"] });
    },
  });
}

export function useDeleteActivityEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (vars: { id: string; date: string }) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          deleteActivityEntry: (id: bigint) => Promise<boolean>;
        }
      ).deleteActivityEntry(BigInt(vars.id));
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["activityEntry", vars.date] });
      qc.invalidateQueries({ queryKey: ["activityEntries"] });
    },
  });
}

// ─── Achievements ─────────────────────────────────────────────────────────────

export function useListAchievements() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Achievement[]>({
    queryKey: ["achievements"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await (
        actor as unknown as {
          listAchievements: () => Promise<
            Array<{
              id: string;
              earnedAt: bigint;
            }>
          >;
        }
      ).listAchievements();
      return raw.map((e) => ({
        id: e.id,
        name: e.id, // enriched by component layer
        description: "",
        earnedAt: new Date(Number(e.earnedAt) / 1_000_000).toISOString(),
        emoji: "🏆",
      }));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useHasAchievement(id: string) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<boolean>({
    queryKey: ["achievement", id],
    queryFn: async () => {
      if (!actor) return false;
      return (
        actor as unknown as {
          hasAchievement: (id: string) => Promise<boolean>;
        }
      ).hasAchievement(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useAwardAchievement() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (vars: { id: string; dateStr?: string }) => {
      if (!actor) throw new Error("Not connected");
      const today = vars.dateStr ?? new Date().toISOString().split("T")[0];
      return (
        actor as unknown as {
          awardAchievement: (
            id: string,
            dateStr: string,
          ) => Promise<{ id: string; earnedAt: bigint } | null>;
        }
      ).awardAchievement(vars.id, today);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["achievements"] });
    },
  });
}

// ─── Meal Plans ───────────────────────────────────────────────────────────────

type BackendMealPlanSlot = {
  date: string;
  slotType: string;
  mealName: string;
  kcal: bigint;
  protein: number;
  carbs: number;
  fat: number;
};

type BackendDayTotal = {
  kcal: bigint;
  protein: number;
  carbs: number;
  fat: number;
};

type BackendMealPlan = {
  id: bigint;
  name: string;
  weekStartDate: string;
  slots: BackendMealPlanSlot[];
  dailyTotals: Array<[string, BackendDayTotal]>;
};

function fromBackendMealPlan(raw: BackendMealPlan): MealPlan {
  const dailyTotals: Record<
    string,
    { kcal: number; protein: number; carbs: number; fat: number }
  > = {};
  for (const [date, totals] of raw.dailyTotals) {
    dailyTotals[date] = {
      kcal: Number(totals.kcal),
      protein: totals.protein,
      carbs: totals.carbs,
      fat: totals.fat,
    };
  }
  return {
    id: String(raw.id),
    name: raw.name,
    weekStartDate: raw.weekStartDate,
    slots: raw.slots.map((s) => ({
      date: s.date,
      slotType: s.slotType,
      mealName: s.mealName,
      kcal: Number(s.kcal),
      protein: s.protein,
      carbs: s.carbs,
      fat: s.fat,
    })),
    dailyTotals,
  };
}

function toBackendSlots(slots: MealPlanSlot[]): BackendMealPlanSlot[] {
  return slots.map((s) => ({
    date: s.date,
    slotType: s.slotType,
    mealName: s.mealName,
    kcal: BigInt(s.kcal),
    protein: s.protein,
    carbs: s.carbs,
    fat: s.fat,
  }));
}

export function useListMealPlans() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<MealPlan[]>({
    queryKey: ["mealPlans"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await (
        actor as unknown as {
          listMealPlans: () => Promise<BackendMealPlan[]>;
        }
      ).listMealPlans();
      return raw.map(fromBackendMealPlan);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetMealPlan(id: string) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<MealPlan | null>({
    queryKey: ["mealPlan", id],
    queryFn: async () => {
      if (!actor) return null;
      const raw = await (
        actor as unknown as {
          getMealPlan: (id: bigint) => Promise<BackendMealPlan | null>;
        }
      ).getMealPlan(BigInt(id));
      if (!raw) return null;
      return fromBackendMealPlan(raw);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useCreateMealPlan() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: MealPlanInput) => {
      if (!actor) throw new Error("Not connected");
      const raw = await (
        actor as unknown as {
          createMealPlan: (i: {
            name: string;
            weekStartDate: string;
            slots: BackendMealPlanSlot[];
          }) => Promise<BackendMealPlan>;
        }
      ).createMealPlan({
        name: input.name,
        weekStartDate: input.weekStartDate,
        slots: toBackendSlots(input.slots),
      });
      return fromBackendMealPlan(raw);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["mealPlans"] });
    },
  });
}

export function useUpdateMealPlan() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (vars: {
      id: string;
      input: Partial<MealPlanInput>;
    }) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          updateMealPlan: (
            id: bigint,
            input: {
              name?: string;
              weekStartDate?: string;
              slots?: BackendMealPlanSlot[];
            },
          ) => Promise<boolean>;
        }
      ).updateMealPlan(BigInt(vars.id), {
        name: vars.input.name,
        weekStartDate: vars.input.weekStartDate,
        slots: vars.input.slots ? toBackendSlots(vars.input.slots) : undefined,
      });
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["mealPlan", vars.id] });
      qc.invalidateQueries({ queryKey: ["mealPlans"] });
    },
  });
}

export function useDeleteMealPlan() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          deleteMealPlan: (id: bigint) => Promise<boolean>;
        }
      ).deleteMealPlan(BigInt(id));
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["mealPlans"] });
    },
  });
}

// ─── Workout Plans ────────────────────────────────────────────────────────────

type BackendWorkoutPlanExercise = {
  exerciseId: string;
  exerciseName: string;
  sets: bigint;
  reps: string;
  durationMinutes?: bigint;
  notes?: string;
};

type BackendWorkoutPlanDay = {
  weekday: string;
  exercises: BackendWorkoutPlanExercise[];
};

type BackendWorkoutPlan = {
  id: string;
  name: string;
  description?: string;
  days: BackendWorkoutPlanDay[];
  isActive: boolean;
  createdAt: bigint;
  updatedAt: bigint;
};

function fromBackendWorkoutPlan(raw: BackendWorkoutPlan): WorkoutPlan {
  return {
    id: raw.id,
    name: raw.name,
    description: raw.description,
    isActive: raw.isActive,
    createdAt: raw.createdAt,
    updatedAt: raw.updatedAt,
    days: raw.days.map((d) => ({
      weekday: d.weekday,
      exercises: d.exercises.map((e) => ({
        exerciseId: e.exerciseId,
        exerciseName: e.exerciseName,
        sets: Number(e.sets),
        reps: e.reps,
        durationMinutes:
          e.durationMinutes !== undefined
            ? Number(e.durationMinutes)
            : undefined,
        notes: e.notes,
      })),
    })),
  };
}

function toBackendWorkoutPlanDays(
  days: WorkoutPlan["days"],
): BackendWorkoutPlanDay[] {
  return days.map((d) => ({
    weekday: d.weekday,
    exercises: d.exercises.map((e) => ({
      exerciseId: e.exerciseId,
      exerciseName: e.exerciseName,
      sets: BigInt(e.sets),
      reps: e.reps,
      durationMinutes:
        e.durationMinutes !== undefined ? BigInt(e.durationMinutes) : undefined,
      notes: e.notes,
    })),
  }));
}

export function useListWorkoutPlans() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<WorkoutPlan[]>({
    queryKey: ["workoutPlans"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await (
        actor as unknown as {
          listWorkoutPlans: () => Promise<BackendWorkoutPlan[]>;
        }
      ).listWorkoutPlans();
      return raw.map(fromBackendWorkoutPlan);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetActiveWorkoutPlan() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<WorkoutPlan | null>({
    queryKey: ["activeWorkoutPlan"],
    queryFn: async () => {
      if (!actor) return null;
      const raw = await (
        actor as unknown as {
          getActiveWorkoutPlan: () => Promise<BackendWorkoutPlan | null>;
        }
      ).getActiveWorkoutPlan();
      if (!raw) return null;
      return fromBackendWorkoutPlan(raw);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateWorkoutPlan() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: WorkoutPlanInput) => {
      if (!actor) throw new Error("Not connected");
      const raw = await (
        actor as unknown as {
          createWorkoutPlan: (i: {
            name: string;
            description?: string;
            days: BackendWorkoutPlanDay[];
          }) => Promise<BackendWorkoutPlan>;
        }
      ).createWorkoutPlan({
        name: input.name,
        description: input.description,
        days: toBackendWorkoutPlanDays(input.days),
      });
      return fromBackendWorkoutPlan(raw);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["workoutPlans"] });
      qc.invalidateQueries({ queryKey: ["activeWorkoutPlan"] });
    },
  });
}

export function useUpdateWorkoutPlan() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (vars: {
      id: string;
      input: Partial<WorkoutPlanInput>;
    }) => {
      if (!actor) throw new Error("Not connected");
      const raw = await (
        actor as unknown as {
          updateWorkoutPlan: (
            planId: string,
            update: {
              name?: string;
              description?: string;
              days?: BackendWorkoutPlanDay[];
            },
          ) => Promise<BackendWorkoutPlan | null>;
        }
      ).updateWorkoutPlan(vars.id, {
        name: vars.input.name,
        description: vars.input.description,
        days: vars.input.days
          ? toBackendWorkoutPlanDays(vars.input.days)
          : undefined,
      });
      if (!raw) return null;
      return fromBackendWorkoutPlan(raw);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["workoutPlans"] });
      qc.invalidateQueries({ queryKey: ["activeWorkoutPlan"] });
    },
  });
}

export function useDeleteWorkoutPlan() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (planId: string) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          deleteWorkoutPlan: (planId: string) => Promise<boolean>;
        }
      ).deleteWorkoutPlan(planId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["workoutPlans"] });
      qc.invalidateQueries({ queryKey: ["activeWorkoutPlan"] });
    },
  });
}

export function useSetActiveWorkoutPlan() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (planId: string) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          setActiveWorkoutPlan: (planId: string) => Promise<boolean>;
        }
      ).setActiveWorkoutPlan(planId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["workoutPlans"] });
      qc.invalidateQueries({ queryKey: ["activeWorkoutPlan"] });
    },
  });
}
