import WorkoutLib "../lib/workout";
import WorkoutTypes "../types/workout";
import StreakLib "../lib/streak";
import Common "../types/common";
import Time "mo:core/Time";

mixin (workouts : WorkoutLib.State, workoutCounter : Common.Counter, streaks : StreakLib.State) {
  /// Add a new workout entry for the caller
  public shared ({ caller }) func addWorkoutEntry(input : WorkoutTypes.WorkoutEntryInput) : async WorkoutTypes.WorkoutEntry {
    workoutCounter.value += 1;
    let entry = WorkoutLib.addEntry(workouts, caller, input, workoutCounter.value, Time.now());
    StreakLib.recordActivity(streaks, caller, input.date);
    entry;
  };

  /// Get a single workout entry by ID (caller-scoped)
  public shared query ({ caller }) func getWorkoutEntry(id : Nat) : async ?WorkoutTypes.WorkoutEntry {
    WorkoutLib.getEntry(workouts, caller, id);
  };

  /// Update a workout entry owned by the caller
  public shared ({ caller }) func updateWorkoutEntry(id : Nat, input : WorkoutTypes.WorkoutEntryUpdate) : async ?WorkoutTypes.WorkoutEntry {
    WorkoutLib.updateEntry(workouts, caller, id, input);
  };

  /// Delete a workout entry owned by the caller
  public shared ({ caller }) func deleteWorkoutEntry(id : Nat) : async Bool {
    WorkoutLib.deleteEntry(workouts, caller, id);
  };

  /// List all workout entries for the caller
  public shared query ({ caller }) func listWorkoutEntries() : async [WorkoutTypes.WorkoutEntry] {
    WorkoutLib.listEntries(workouts, caller);
  };

  /// Get workout completions for a specific date
  public shared query ({ caller }) func getWorkoutEntriesByDate(date : Common.DateStr) : async [WorkoutTypes.WorkoutEntry] {
    WorkoutLib.getTodayEntries(workouts, caller, date);
  };
};
