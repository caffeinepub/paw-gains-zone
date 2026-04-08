import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { EXERCISES } from "@/data/exercises";
import {
  useCreateWorkoutPlan,
  useDeleteWorkoutPlan,
  useListWorkoutPlans,
  useSetActiveWorkoutPlan,
  useUpdateWorkoutPlan,
} from "@/hooks/useBackend";
import type {
  WorkoutPlan,
  WorkoutPlanDay,
  WorkoutPlanExercise,
  WorkoutPlanInput,
} from "@/types";
import { useState } from "react";
import { toast } from "sonner";

const WEEKDAYS = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;

type Weekday = (typeof WEEKDAYS)[number];

const DAY_LABELS: Record<Weekday, string> = {
  monday: "Mon",
  tuesday: "Tue",
  wednesday: "Wed",
  thursday: "Thu",
  friday: "Fri",
  saturday: "Sat",
  sunday: "Sun",
};

type EditExercise = WorkoutPlanExercise & { _key: string };
type EditDays = Record<Weekday, EditExercise[]>;

function makeKey() {
  return Math.random().toString(36).slice(2, 9);
}

function emptyDays(): EditDays {
  return Object.fromEntries(
    WEEKDAYS.map((d) => [d, []]),
  ) as unknown as EditDays;
}

function planToEditDays(plan: WorkoutPlan): EditDays {
  const days = emptyDays();
  for (const day of plan.days) {
    const wd = day.weekday.toLowerCase() as Weekday;
    if (wd in days) {
      days[wd] = day.exercises.map((e) => ({ ...e, _key: makeKey() }));
    }
  }
  return days;
}

function editDaysToPlanDays(days: EditDays): WorkoutPlanDay[] {
  return WEEKDAYS.filter((d) => days[d].length > 0).map((d) => ({
    weekday: d,
    exercises: days[d].map(({ _key: _k, ...ex }) => ex),
  }));
}

// ─── Exercise picker search ───────────────────────────────────────────────────

function ExercisePicker({
  onSelect,
  onClose,
}: {
  onSelect: (name: string, id: string) => void;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [customName, setCustomName] = useState("");

  const filtered = query.trim()
    ? EXERCISES.filter((e) =>
        e.name.toLowerCase().includes(query.toLowerCase()),
      ).slice(0, 8)
    : EXERCISES.slice(0, 8);

  return (
    <div className="bg-card border border-border/40 rounded-2xl shadow-soft p-4 space-y-3">
      <Input
        autoFocus
        placeholder="Search exercises... 🐾"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="rounded-xl border-border/40 text-sm"
        data-ocid="exercise-picker-search"
      />
      <div className="space-y-1 max-h-48 overflow-y-auto">
        {filtered.map((ex) => (
          <button
            key={ex.id}
            type="button"
            onClick={() => onSelect(ex.name, ex.id)}
            className="w-full text-left px-3 py-2 rounded-xl text-sm hover:bg-primary/10 hover:text-primary transition-smooth flex items-center gap-2"
            data-ocid={`exercise-picker-item-${ex.id}`}
          >
            <span>{ex.emoji}</span>
            <span className="truncate font-medium">{ex.name}</span>
            <span className="text-xs text-muted-foreground ml-auto flex-shrink-0">
              {ex.sets}×{ex.reps}
            </span>
          </button>
        ))}
      </div>
      {/* Custom exercise */}
      <div className="border-t border-border/30 pt-3 space-y-2">
        <p className="text-xs text-muted-foreground font-semibold">
          Or type a custom exercise:
        </p>
        <div className="flex gap-2">
          <Input
            placeholder="e.g. Jump rope, Plank..."
            value={customName}
            onChange={(e) => setCustomName(e.target.value)}
            className="rounded-xl border-border/40 text-sm flex-1"
            onKeyDown={(e) => {
              if (e.key === "Enter" && customName.trim()) {
                onSelect(customName.trim(), "custom");
              }
            }}
            data-ocid="exercise-picker-custom"
          />
          <Button
            type="button"
            size="sm"
            disabled={!customName.trim()}
            onClick={() => onSelect(customName.trim(), "custom")}
            className="cute-button py-2 px-3 text-xs"
          >
            Add
          </Button>
        </div>
      </div>
      <button
        type="button"
        onClick={onClose}
        className="text-xs text-muted-foreground hover:text-foreground transition-smooth w-full text-center pt-1"
      >
        ✕ Cancel
      </button>
    </div>
  );
}

// ─── Day card editor ──────────────────────────────────────────────────────────

function DayCard({
  day,
  exercises,
  onChange,
}: {
  day: Weekday;
  exercises: EditExercise[];
  onChange: (exs: EditExercise[]) => void;
}) {
  const [showPicker, setShowPicker] = useState(false);

  function addExercise(name: string, id: string) {
    const defaults = EXERCISES.find((e) => e.id === id);
    onChange([
      ...exercises,
      {
        _key: makeKey(),
        exerciseId: id,
        exerciseName: name,
        sets: defaults ? Number.parseInt(defaults.sets) || 3 : 3,
        reps: defaults?.reps ?? "10-12",
        durationMinutes: undefined,
        notes: "",
      },
    ]);
    setShowPicker(false);
  }

  function removeExercise(key: string) {
    onChange(exercises.filter((e) => e._key !== key));
  }

  function updateExercise(key: string, patch: Partial<EditExercise>) {
    onChange(exercises.map((e) => (e._key === key ? { ...e, ...patch } : e)));
  }

  return (
    <div className="bg-card border border-border/30 rounded-2xl p-4 space-y-3 shadow-subtle">
      <div className="flex items-center justify-between">
        <h4 className="font-display font-bold text-sm text-foreground capitalize">
          🐾 {DAY_LABELS[day]} ({day})
        </h4>
        <button
          type="button"
          onClick={() => setShowPicker((v) => !v)}
          className="text-xs cute-button py-1.5 px-3"
          data-ocid={`add-exercise-${day}`}
        >
          + Add
        </button>
      </div>

      {showPicker && (
        <ExercisePicker
          onSelect={addExercise}
          onClose={() => setShowPicker(false)}
        />
      )}

      {exercises.length === 0 ? (
        <p className="text-xs text-muted-foreground italic">
          Rest day 🛋️ — tap + Add to fill it in!
        </p>
      ) : (
        <div className="space-y-2">
          {exercises.map((ex) => (
            <div
              key={ex._key}
              className="bg-muted/30 border border-border/20 rounded-xl p-3 space-y-2"
              data-ocid={`exercise-row-${ex._key}`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-foreground truncate flex-1">
                  {ex.exerciseName}
                </p>
                <button
                  type="button"
                  onClick={() => removeExercise(ex._key)}
                  aria-label="Remove exercise"
                  className="text-destructive hover:opacity-70 text-sm transition-smooth flex-shrink-0"
                  data-ocid={`remove-exercise-${ex._key}`}
                >
                  ✕
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <Label className="text-xs text-muted-foreground mb-1 block">
                    Sets
                  </Label>
                  <Input
                    type="number"
                    min={1}
                    value={ex.sets}
                    onChange={(e) =>
                      updateExercise(ex._key, {
                        sets: Number.parseInt(e.target.value) || 1,
                      })
                    }
                    className="h-8 text-xs rounded-xl border-border/40"
                  />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground mb-1 block">
                    Reps
                  </Label>
                  <Input
                    value={ex.reps}
                    onChange={(e) =>
                      updateExercise(ex._key, { reps: e.target.value })
                    }
                    className="h-8 text-xs rounded-xl border-border/40"
                    placeholder="e.g. 10-12"
                  />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground mb-1 block">
                    Mins
                  </Label>
                  <Input
                    type="number"
                    min={0}
                    value={ex.durationMinutes ?? ""}
                    onChange={(e) =>
                      updateExercise(ex._key, {
                        durationMinutes: e.target.value
                          ? Number.parseInt(e.target.value)
                          : undefined,
                      })
                    }
                    className="h-8 text-xs rounded-xl border-border/40"
                    placeholder="opt."
                  />
                </div>
              </div>
              <Input
                value={ex.notes ?? ""}
                onChange={(e) =>
                  updateExercise(ex._key, { notes: e.target.value })
                }
                className="h-8 text-xs rounded-xl border-border/40"
                placeholder="Notes (optional)"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Plan editor form ─────────────────────────────────────────────────────────

function PlanEditor({
  initial,
  onSave,
  onCancel,
  isSaving,
}: {
  initial?: WorkoutPlan;
  onSave: (input: WorkoutPlanInput) => void;
  onCancel: () => void;
  isSaving: boolean;
}) {
  const [name, setName] = useState(initial?.name ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [days, setDays] = useState<EditDays>(
    initial ? planToEditDays(initial) : emptyDays(),
  );

  function handleSave() {
    if (!name.trim()) {
      toast.error("Plan needs a name, meow! 🐱");
      return;
    }
    onSave({
      name: name.trim(),
      description: description.trim() || undefined,
      days: editDaysToPlanDays(days),
    });
  }

  return (
    <div
      className="card-cute border border-primary/20 space-y-5"
      data-ocid="workout-plan-editor"
    >
      <div className="flex items-center gap-2">
        <span className="text-2xl">🗓️</span>
        <h3 className="font-display font-bold text-lg text-foreground">
          {initial ? "Edit Plan" : "New Purrfect Plan"} 🐾
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-sm font-semibold text-foreground">
            Plan Name *
          </Label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Aru's Power Plan 💪"
            className="rounded-xl border-border/40"
            data-ocid="plan-name-input"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-sm font-semibold text-foreground">
            Description
          </Label>
          <Input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g. 4-day strength split"
            className="rounded-xl border-border/40"
            data-ocid="plan-description-input"
          />
        </div>
      </div>

      <div>
        <p className="text-sm font-semibold text-foreground mb-3">
          Weekly Schedule 🐾
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {WEEKDAYS.map((day) => (
            <DayCard
              key={day}
              day={day}
              exercises={days[day]}
              onChange={(exs) => setDays((prev) => ({ ...prev, [day]: exs }))}
            />
          ))}
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <Button
          type="button"
          onClick={handleSave}
          disabled={isSaving || !name.trim()}
          className="cute-button flex-1"
          data-ocid="save-plan-btn"
        >
          {isSaving ? "Saving... 🐾" : "Save Pawsome Plan 🌸"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="rounded-2xl border-border/40"
          data-ocid="cancel-plan-btn"
        >
          Cancel
        </Button>
      </div>
    </div>
  );
}

// ─── Plan card ────────────────────────────────────────────────────────────────

function PlanCard({
  plan,
  onActivate,
  onEdit,
  onDelete,
  isActivating,
}: {
  plan: WorkoutPlan;
  onActivate: () => void;
  onEdit: () => void;
  onDelete: () => void;
  isActivating: boolean;
}) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const totalExercises = plan.days.reduce((s, d) => s + d.exercises.length, 0);
  const activeDays = plan.days.filter((d) => d.exercises.length > 0).length;

  return (
    <div
      data-ocid={`plan-card-${plan.id}`}
      className={`card-cute border transition-smooth ${
        plan.isActive
          ? "border-primary/40 bg-primary/5 shadow-warm"
          : "border-border/30"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h3 className="font-display font-bold text-base text-foreground truncate">
              {plan.name}
            </h3>
            {plan.isActive && (
              <Badge className="bg-primary/15 text-primary border-primary/20 text-xs font-semibold">
                Active 🌸
              </Badge>
            )}
          </div>
          {plan.description && (
            <p className="text-xs text-muted-foreground mb-2">
              {plan.description}
            </p>
          )}
          <div className="flex gap-3 text-xs text-muted-foreground">
            <span>
              🗓️ {activeDays} day{activeDays !== 1 ? "s" : ""}
            </span>
            <span>
              💪 {totalExercises} exercise{totalExercises !== 1 ? "s" : ""}
            </span>
          </div>
        </div>
      </div>

      <div className="flex gap-2 mt-4 flex-wrap">
        {!plan.isActive && (
          <Button
            type="button"
            size="sm"
            onClick={onActivate}
            disabled={isActivating}
            className="cute-button py-1.5 px-4 text-xs"
            data-ocid={`activate-plan-${plan.id}`}
          >
            {isActivating ? "Activating..." : "Activate 🐾"}
          </Button>
        )}
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={onEdit}
          className="rounded-xl border-border/40 text-xs"
          data-ocid={`edit-plan-${plan.id}`}
        >
          ✏️ Edit
        </Button>
        {confirmDelete ? (
          <>
            <Button
              type="button"
              size="sm"
              variant="destructive"
              onClick={onDelete}
              className="rounded-xl text-xs"
              data-ocid={`confirm-delete-plan-${plan.id}`}
            >
              Delete
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => setConfirmDelete(false)}
              className="rounded-xl border-border/40 text-xs"
            >
              Cancel
            </Button>
          </>
        ) : (
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => setConfirmDelete(true)}
            className="rounded-xl border-destructive/30 text-destructive hover:bg-destructive/10 text-xs"
            data-ocid={`delete-plan-${plan.id}`}
          >
            🗑️ Delete
          </Button>
        )}
      </div>
    </div>
  );
}

// ─── Main tab ─────────────────────────────────────────────────────────────────

export function WorkoutPlanTab() {
  const { data: plans = [], isLoading } = useListWorkoutPlans();
  const createPlan = useCreateWorkoutPlan();
  const updatePlan = useUpdateWorkoutPlan();
  const deletePlan = useDeleteWorkoutPlan();
  const setActive = useSetActiveWorkoutPlan();

  const [mode, setMode] = useState<"list" | "create" | { edit: WorkoutPlan }>(
    "list",
  );

  async function handleCreate(input: WorkoutPlanInput) {
    try {
      await createPlan.mutateAsync(input);
      toast.success("Purrfect plan saved! 🐾✨");
      setMode("list");
    } catch {
      toast.error("Couldn't save plan — please try again!");
    }
  }

  async function handleUpdate(plan: WorkoutPlan, input: WorkoutPlanInput) {
    try {
      await updatePlan.mutateAsync({ id: plan.id, input });
      toast.success("Plan updated! Looking paw-some! 🌸");
      setMode("list");
    } catch {
      toast.error("Couldn't update plan — please try again!");
    }
  }

  async function handleDelete(planId: string) {
    try {
      await deletePlan.mutateAsync(planId);
      toast.success("Plan deleted 🐾");
    } catch {
      toast.error("Couldn't delete plan!");
    }
  }

  async function handleActivate(planId: string) {
    try {
      await setActive.mutateAsync(planId);
      toast.success("Plan activated! Time to get paw-erful! 💪🌸");
    } catch {
      toast.error("Couldn't activate plan!");
    }
  }

  // ─── Editor mode ────────────────────────────────────────────────────────────

  if (mode === "create") {
    return (
      <PlanEditor
        onSave={handleCreate}
        onCancel={() => setMode("list")}
        isSaving={createPlan.isPending}
      />
    );
  }

  if (typeof mode === "object" && "edit" in mode) {
    return (
      <PlanEditor
        initial={mode.edit}
        onSave={(input) => handleUpdate(mode.edit, input)}
        onCancel={() => setMode("list")}
        isSaving={updatePlan.isPending}
      />
    );
  }

  // ─── List mode ──────────────────────────────────────────────────────────────

  return (
    <div className="space-y-5" data-ocid="workout-plans-tab">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-xl text-foreground">
            Workout Plans 🗓️🐾
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Build your purrfect weekly plan and activate it!
          </p>
        </div>
        <Button
          type="button"
          onClick={() => setMode("create")}
          className="cute-button text-sm py-2 px-4"
          data-ocid="create-plan-btn"
        >
          + New Plan
        </Button>
      </div>

      {isLoading && (
        <div className="space-y-3">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="card-cute border border-border/30 animate-pulse"
            >
              <div className="h-4 bg-muted/60 rounded-full w-1/3 mb-3" />
              <div className="h-3 bg-muted/40 rounded-full w-2/3" />
            </div>
          ))}
        </div>
      )}

      {!isLoading && plans.length === 0 && (
        <div
          data-ocid="workout-plans-empty"
          className="card-cute border border-dashed border-primary/30 text-center py-12 space-y-3"
        >
          <span className="text-5xl">🐱</span>
          <p className="font-display font-bold text-base text-foreground">
            No plans yet — let's build one!
          </p>
          <p className="text-xs text-muted-foreground">
            Create your first purrfect workout plan and activate it for the
            week. 🌸
          </p>
          <Button
            type="button"
            onClick={() => setMode("create")}
            className="cute-button text-sm py-2 px-6 mt-2"
            data-ocid="create-first-plan-btn"
          >
            Create First Plan 🐾
          </Button>
        </div>
      )}

      {!isLoading && plans.length > 0 && (
        <div className="space-y-4">
          {/* Active plan first */}
          {[...plans]
            .sort((a, b) => (b.isActive ? 1 : 0) - (a.isActive ? 1 : 0))
            .map((plan) => (
              <PlanCard
                key={plan.id}
                plan={plan}
                onActivate={() => handleActivate(plan.id)}
                onEdit={() => setMode({ edit: plan })}
                onDelete={() => handleDelete(plan.id)}
                isActivating={setActive.isPending}
              />
            ))}
        </div>
      )}
    </div>
  );
}
