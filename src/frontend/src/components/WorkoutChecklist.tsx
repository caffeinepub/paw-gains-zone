import type { WorkoutEntry } from "@/types";

// 7-day workout plan schedule
const WORKOUT_PLAN: Record<
  number,
  { day: string; label: string; emoji: string; exercises: string[] }
> = {
  0: {
    day: "Sunday",
    label: "Active Rest / Stretching",
    emoji: "🧘‍♀️",
    exercises: [
      "Full body stretch (10 min)",
      "Hip flexor stretch",
      "Cat-cow stretch",
      "Child's pose",
      "Light walk (20 min)",
    ],
  },
  1: {
    day: "Monday",
    label: "Leg Day 🦵",
    emoji: "🏋️‍♀️",
    exercises: [
      "Squats — 4×12",
      "Romanian Deadlifts — 3×12",
      "Leg Press — 3×15",
      "Walking Lunges — 3×12 each",
      "Calf Raises — 4×20",
    ],
  },
  2: {
    day: "Tuesday",
    label: "Upper Body Push 💪",
    emoji: "💪",
    exercises: [
      "Dumbbell Shoulder Press — 3×12",
      "Chest Press — 3×12",
      "Lateral Raises — 3×15",
      "Tricep Dips — 3×12",
      "Push-ups — 3×max",
    ],
  },
  3: {
    day: "Wednesday",
    label: "Fun Cardio Day 🎉",
    emoji: "🏃‍♀️",
    exercises: [
      "Level Up Walk (30 min)",
      "Interval sprint x6",
      "Jump rope (5 min)",
      "Bicycle crunches — 3×20",
      "Plank hold — 3×45s",
    ],
  },
  4: {
    day: "Thursday",
    label: "Back & Biceps 🏋️",
    emoji: "🏋️‍♀️",
    exercises: [
      "Lat Pulldowns — 3×12",
      "Seated Cable Rows — 3×12",
      "Dumbbell Curls — 3×12",
      "Face Pulls — 3×15",
      "Hammer Curls — 3×12",
    ],
  },
  5: {
    day: "Friday",
    label: "Full Body Blast 🔥",
    emoji: "🔥",
    exercises: [
      "Deadlifts — 3×10",
      "Goblet Squats — 3×15",
      "Kettlebell Swings — 3×15",
      "Burpees — 3×10",
      "Mountain Climbers — 3×20",
    ],
  },
  6: {
    day: "Saturday",
    label: "Core & Stretching ✨",
    emoji: "✨",
    exercises: [
      "Plank — 3×60s",
      "Russian Twists — 3×20",
      "Leg Raises — 3×15",
      "Dead Bug — 3×12",
      "Full body yoga (15 min)",
    ],
  },
};

interface WorkoutChecklistProps {
  workoutEntries: WorkoutEntry[];
  onLogExercise: (exerciseName: string) => void;
  isLogging: boolean;
}

export function WorkoutChecklist({
  workoutEntries,
  onLogExercise,
  isLogging,
}: WorkoutChecklistProps) {
  const dayOfWeek = new Date().getDay();
  const schedule = WORKOUT_PLAN[dayOfWeek];
  const loggedNames = new Set(workoutEntries.map((e) => e.exerciseName));
  const completedCount = schedule.exercises.filter((ex) =>
    loggedNames.has(ex),
  ).length;

  return (
    <div
      className="card-cute border border-secondary/30 space-y-3"
      data-ocid="workout-checklist"
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-display font-semibold text-base text-foreground flex items-center gap-2">
            <span>{schedule.emoji}</span> Today's Workout
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            {schedule.day} — {schedule.label}
          </p>
        </div>
        <span className="text-xs font-bold bg-secondary/20 text-secondary-foreground px-2 py-0.5 rounded-full flex-shrink-0">
          {completedCount}/{schedule.exercises.length}
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full rounded-full bg-secondary transition-all duration-500"
          style={{
            width: `${(completedCount / schedule.exercises.length) * 100}%`,
          }}
        />
      </div>

      {completedCount === schedule.exercises.length && completedCount > 0 && (
        <div className="text-center py-1">
          <p className="text-sm font-bold text-primary">
            🎉 Workout complete! You're amazing, Aru!
          </p>
        </div>
      )}

      <div className="space-y-2">
        {schedule.exercises.map((ex) => {
          const done = loggedNames.has(ex);
          return (
            <button
              type="button"
              key={ex}
              data-ocid={`exercise-${ex.replace(/\s+/g, "-").toLowerCase()}`}
              onClick={() => !done && !isLogging && onLogExercise(ex)}
              disabled={done || isLogging}
              className={`w-full flex items-center gap-3 p-3 rounded-xl border text-left transition-smooth ${
                done
                  ? "bg-primary/10 border-primary/30 opacity-80"
                  : "bg-muted/30 border-border/40 hover:bg-primary/5 hover:border-primary/20 cursor-pointer"
              }`}
            >
              <span className="text-base flex-shrink-0">
                {done ? "✅" : "⬜"}
              </span>
              <span
                className={`text-sm font-body flex-1 min-w-0 ${
                  done
                    ? "text-muted-foreground line-through"
                    : "text-foreground font-medium"
                }`}
              >
                {ex}
              </span>
              {!done && (
                <span className="text-xs text-primary font-semibold flex-shrink-0">
                  Tap to log
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
