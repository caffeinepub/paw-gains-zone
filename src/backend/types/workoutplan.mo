import Common "common";

module {
  /// A single exercise entry within a workout plan day
  public type WorkoutPlanExercise = {
    exerciseId      : Text;
    exerciseName    : Text;
    sets            : Nat;
    reps            : Text;
    durationMinutes : ?Nat;
    notes           : ?Text;
  };

  /// A day in the workout plan, keyed by weekday name
  public type WorkoutPlanDay = {
    weekday   : Text;
    exercises : [WorkoutPlanExercise];
  };

  /// A full workout plan owned by a user
  public type WorkoutPlan = {
    id          : Text;
    name        : Text;
    description : ?Text;
    days        : [WorkoutPlanDay];
    isActive    : Bool;
    createdAt   : Common.Timestamp;
    updatedAt   : Common.Timestamp;
  };

  /// Input type for creating a new workout plan
  public type WorkoutPlanExerciseInput = {
    exerciseId      : Text;
    exerciseName    : Text;
    sets            : Nat;
    reps            : Text;
    durationMinutes : ?Nat;
    notes           : ?Text;
  };

  public type WorkoutPlanDayInput = {
    weekday   : Text;
    exercises : [WorkoutPlanExerciseInput];
  };

  public type WorkoutPlanInput = {
    name        : Text;
    description : ?Text;
    days        : [WorkoutPlanDayInput];
  };

  /// Input type for updating an existing workout plan (all fields optional)
  public type WorkoutPlanUpdate = {
    name        : ?Text;
    description : ?Text;
    days        : ?[WorkoutPlanDayInput];
  };
};
