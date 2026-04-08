import Common "common";

module {
  /// A completed exercise log entry
  public type WorkoutEntry = {
    id           : Nat;
    userId       : Common.UserId;
    date         : Common.DateStr;
    exerciseName : Text;
    workoutDay   : Text;
    setsDone     : Nat;
    repsDone     : Nat;
    notes        : Text;
    createdAt    : Common.Timestamp;
  };

  /// Input for creating a workout entry
  public type WorkoutEntryInput = {
    date         : Common.DateStr;
    exerciseName : Text;
    workoutDay   : Text;
    setsDone     : Nat;
    repsDone     : Nat;
    notes        : Text;
  };

  /// Input for updating a workout entry
  public type WorkoutEntryUpdate = {
    exerciseName : Text;
    workoutDay   : Text;
    setsDone     : Nat;
    repsDone     : Nat;
    notes        : Text;
  };
};
