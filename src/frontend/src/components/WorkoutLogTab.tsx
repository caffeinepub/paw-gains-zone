import { CatDecor } from "@/components/CatMeme";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  useAddWorkoutEntry,
  useDeleteWorkoutEntry,
  useWorkoutEntriesByDate,
} from "@/hooks/useBackend";
import type { WorkoutEntry } from "@/types";
import { Dumbbell, Loader2, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const WORKOUT_DAYS = [
  "Day 1 – Glutes & Hamstrings",
  "Day 2 – Push (Chest/Shoulders/Triceps)",
  "Day 3 – Fun Cardio",
  "Day 4 – Pull (Back/Biceps)",
  "Day 5 – Legs (Quad Focus)",
  "Day 6 – Full Body",
  "Day 7 – Rest / Active Recovery",
];

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

interface FormState {
  exerciseName: string;
  workoutDay: string;
  durationMinutes: string;
  sets: string;
  reps: string;
  weightKg: string;
  note: string;
}

const EMPTY_FORM: FormState = {
  exerciseName: "",
  workoutDay: WORKOUT_DAYS[0],
  durationMinutes: "",
  sets: "",
  reps: "",
  weightKg: "",
  note: "",
};

export function WorkoutLogTab() {
  const today = todayISO();
  const [selectedDate, setSelectedDate] = useState(today);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);

  const { data: entries = [], isLoading } =
    useWorkoutEntriesByDate(selectedDate);
  const addWorkout = useAddWorkoutEntry();
  const deleteWorkout = useDeleteWorkoutEntry();

  const totalExercises = entries.length;
  const totalMinutes = entries.reduce(
    (s, e) => s + (e.durationMinutes || 0),
    0,
  );

  function setField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.exerciseName) return;
    try {
      await addWorkout.mutateAsync({
        date: selectedDate,
        exerciseName: form.exerciseName,
        workoutDay: form.workoutDay,
        durationMinutes: Number(form.durationMinutes) || 0,
        sets: form.sets ? Number(form.sets) : undefined,
        reps: form.reps || undefined,
        weightKg: form.weightKg ? Number(form.weightKg) : undefined,
        note: form.note || undefined,
        completed: true,
        id: "",
      } as WorkoutEntry);
      toast.success("Workout logged! 💪 Beast mode activated!");
      setForm(EMPTY_FORM);
      setShowForm(false);
    } catch {
      toast.error("Couldn't save — try again 🐾");
    }
  }

  async function handleDelete(entry: WorkoutEntry) {
    try {
      await deleteWorkout.mutateAsync({ id: entry.id, date: entry.date });
      toast.success("Entry removed 🗑️");
    } catch {
      toast.error("Couldn't delete — try again");
    }
  }

  return (
    <div className="space-y-6">
      {/* Date picker + summary */}
      <div className="card-cute border border-border/40">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div>
            <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
              Select date
            </Label>
            <div className="flex gap-2">
              <Input
                data-ocid="workout-date-picker"
                type="date"
                value={selectedDate}
                max={today}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="rounded-xl border-input w-auto"
              />
              <button
                type="button"
                onClick={() => setSelectedDate(today)}
                className={`text-xs px-3 py-1.5 rounded-xl font-body transition-smooth border ${
                  selectedDate === today
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-muted/40 text-muted-foreground hover:bg-muted/60 border-border/40"
                }`}
              >
                Today
              </button>
            </div>
          </div>
          {entries.length > 0 && (
            <div className="flex gap-4 sm:ml-auto">
              <div className="text-center">
                <p className="text-lg font-display font-bold text-primary">
                  {totalExercises}
                </p>
                <p className="text-xs text-muted-foreground">exercises</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-display font-bold text-secondary-foreground">
                  {totalMinutes}
                </p>
                <p className="text-xs text-muted-foreground">min total</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add workout button + form */}
      <div className="card-cute border border-border/40 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CatDecor className="shrink-0" />
            <h3 className="font-display font-bold text-base text-foreground">
              Log Workout 💪
            </h3>
          </div>
          <button
            type="button"
            data-ocid="workout-toggle-form"
            onClick={() => setShowForm(!showForm)}
            className="text-xs font-semibold text-primary hover:underline transition-smooth"
          >
            {showForm ? "− Close form" : "+ Add entry"}
          </button>
        </div>

        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="space-y-4 pt-2 border-t border-border/30"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
                  Exercise Name *
                </Label>
                <Input
                  data-ocid="workout-name-input"
                  placeholder="e.g. Hip Thrust, Romanian Deadlift 🏋️‍♀️"
                  value={form.exerciseName}
                  onChange={(e) => setField("exerciseName", e.target.value)}
                  className="rounded-xl border-input"
                  required
                />
              </div>
              <div className="sm:col-span-2">
                <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
                  Workout Day
                </Label>
                <select
                  data-ocid="workout-day-select"
                  value={form.workoutDay}
                  onChange={(e) => setField("workoutDay", e.target.value)}
                  className="w-full rounded-xl border border-input bg-background text-foreground text-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  {WORKOUT_DAYS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
                  Duration (min)
                </Label>
                <Input
                  type="number"
                  min={0}
                  placeholder="e.g. 45"
                  value={form.durationMinutes}
                  onChange={(e) => setField("durationMinutes", e.target.value)}
                  className="rounded-xl border-input"
                />
              </div>
              <div>
                <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
                  Weight (kg, optional)
                </Label>
                <Input
                  type="number"
                  min={0}
                  step="0.5"
                  placeholder="e.g. 40"
                  value={form.weightKg}
                  onChange={(e) => setField("weightKg", e.target.value)}
                  className="rounded-xl border-input"
                />
              </div>
              <div>
                <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
                  Sets
                </Label>
                <Input
                  type="number"
                  min={0}
                  placeholder="e.g. 4"
                  value={form.sets}
                  onChange={(e) => setField("sets", e.target.value)}
                  className="rounded-xl border-input"
                />
              </div>
              <div>
                <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
                  Reps
                </Label>
                <Input
                  placeholder="e.g. 12 or 10-12"
                  value={form.reps}
                  onChange={(e) => setField("reps", e.target.value)}
                  className="rounded-xl border-input"
                />
              </div>
              <div className="sm:col-span-2">
                <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
                  Notes (optional)
                </Label>
                <Textarea
                  placeholder="How did it feel? Any PRs? 🌸"
                  value={form.note}
                  onChange={(e) => setField("note", e.target.value)}
                  className="rounded-xl border-input text-xs min-h-[40px] h-10 resize-none"
                />
              </div>
            </div>
            <Button
              data-ocid="workout-submit-btn"
              type="submit"
              className="cute-button w-full sm:w-auto"
              disabled={addWorkout.isPending}
            >
              {addWorkout.isPending ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : null}
              {addWorkout.isPending ? "Logging..." : "Log Workout 💪"}
            </Button>
          </form>
        )}
      </div>

      {/* Workout entries list */}
      {isLoading ? (
        <div className="flex justify-center py-10">
          <Loader2 className="w-6 h-6 animate-spin text-primary" />
        </div>
      ) : entries.length === 0 ? (
        <div
          data-ocid="workout-log-empty"
          className="card-cute border border-border/40 text-center py-14"
        >
          <p className="text-4xl mb-3">🏋️‍♀️</p>
          <p className="font-display font-semibold text-foreground">
            No workouts logged yet!
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            Let's start logging, paw-some one! 🐾
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {entries.map((entry) => (
            <div
              key={entry.id}
              data-ocid={`workout-row-${entry.id}`}
              className="card-cute border border-border/40 flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center shrink-0">
                <Dumbbell className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-display font-bold text-sm text-foreground truncate">
                  {entry.exerciseName}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {entry.date}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {entry.durationMinutes > 0 && (
                    <Badge variant="secondary" className="text-xs rounded-lg">
                      {entry.durationMinutes} min
                    </Badge>
                  )}
                  {entry.sets && (
                    <Badge variant="secondary" className="text-xs rounded-lg">
                      {entry.sets} sets
                    </Badge>
                  )}
                  {entry.reps && (
                    <Badge variant="secondary" className="text-xs rounded-lg">
                      {entry.reps} reps
                    </Badge>
                  )}
                  {entry.weightKg && (
                    <Badge variant="secondary" className="text-xs rounded-lg">
                      {entry.weightKg} kg
                    </Badge>
                  )}
                  {entry.completed && (
                    <Badge className="text-xs rounded-lg bg-primary/20 text-primary border-0">
                      ✅ Done
                    </Badge>
                  )}
                </div>
                {entry.note && (
                  <p className="text-xs text-muted-foreground mt-1 italic">
                    "{entry.note}"
                  </p>
                )}
              </div>
              <button
                type="button"
                aria-label="Delete workout entry"
                data-ocid={`workout-delete-${entry.id}`}
                onClick={() => handleDelete(entry)}
                disabled={deleteWorkout.isPending}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth shrink-0"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
