import Map "mo:core/Map";
import List "mo:core/List";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import Types "../types/workoutplan";

module {
  public type State = Map.Map<Common.UserId, List.List<Types.WorkoutPlan>>;

  func getUserList(state : State, userId : Common.UserId) : List.List<Types.WorkoutPlan> {
    switch (state.get(userId)) {
      case (?list) list;
      case null {
        let list = List.empty<Types.WorkoutPlan>();
        state.add(userId, list);
        list;
      };
    };
  };

  /// Convert input exercise to stored exercise (same shape)
  func exerciseFromInput(e : Types.WorkoutPlanExerciseInput) : Types.WorkoutPlanExercise {
    { exerciseId = e.exerciseId; exerciseName = e.exerciseName; sets = e.sets; reps = e.reps; durationMinutes = e.durationMinutes; notes = e.notes };
  };

  /// Convert input day to stored day
  func dayFromInput(d : Types.WorkoutPlanDayInput) : Types.WorkoutPlanDay {
    { weekday = d.weekday; exercises = d.exercises.map<Types.WorkoutPlanExerciseInput, Types.WorkoutPlanExercise>(exerciseFromInput) };
  };

  public func createPlan(
    state   : State,
    counter : Common.Counter,
    userId  : Common.UserId,
    input   : Types.WorkoutPlanInput,
    now     : Common.Timestamp,
  ) : Types.WorkoutPlan {
    counter.value += 1;
    let id = "wp_" # counter.value.toText();
    let plan : Types.WorkoutPlan = {
      id;
      name        = input.name;
      description = input.description;
      days        = input.days.map<Types.WorkoutPlanDayInput, Types.WorkoutPlanDay>(dayFromInput);
      isActive    = false;
      createdAt   = now;
      updatedAt   = now;
    };
    let list = getUserList(state, userId);
    list.add(plan);
    plan;
  };

  public func getPlan(
    state  : State,
    userId : Common.UserId,
    planId : Text,
  ) : ?Types.WorkoutPlan {
    switch (state.get(userId)) {
      case null null;
      case (?list) list.find(func(p : Types.WorkoutPlan) : Bool { p.id == planId });
    };
  };

  public func updatePlan(
    state  : State,
    userId : Common.UserId,
    planId : Text,
    update : Types.WorkoutPlanUpdate,
    now    : Common.Timestamp,
  ) : ?Types.WorkoutPlan {
    switch (state.get(userId)) {
      case null null;
      case (?list) {
        var updated : ?Types.WorkoutPlan = null;
        list.mapInPlace(func(p : Types.WorkoutPlan) : Types.WorkoutPlan {
          if (p.id == planId) {
            let newDays = switch (update.days) {
              case (?ds) ds.map(dayFromInput);
              case null p.days;
            };
            let newPlan : Types.WorkoutPlan = {
              p with
              name        = switch (update.name)        { case (?v) v; case null p.name };
              description = switch (update.description) { case (?v) ?v; case null p.description };
              days        = newDays;
              updatedAt   = now;
            };
            updated := ?newPlan;
            newPlan;
          } else p;
        });
        updated;
      };
    };
  };

  public func deletePlan(
    state  : State,
    userId : Common.UserId,
    planId : Text,
  ) : Bool {
    switch (state.get(userId)) {
      case null false;
      case (?list) {
        let sizeBefore = list.size();
        let filtered = list.filter(func(p : Types.WorkoutPlan) : Bool { p.id != planId });
        list.clear();
        list.append(filtered);
        list.size() < sizeBefore;
      };
    };
  };

  public func listPlans(
    state  : State,
    userId : Common.UserId,
  ) : [Types.WorkoutPlan] {
    switch (state.get(userId)) {
      case null [];
      case (?list) list.toArray();
    };
  };

  /// Sets the given plan as active and deactivates all others for this user.
  /// Returns true if the plan was found, false otherwise.
  public func setActivePlan(
    state  : State,
    userId : Common.UserId,
    planId : Text,
    now    : Common.Timestamp,
  ) : Bool {
    switch (state.get(userId)) {
      case null false;
      case (?list) {
        let found = list.find(func(p : Types.WorkoutPlan) : Bool { p.id == planId });
        switch (found) {
          case null false;
          case (?_) {
            list.mapInPlace(func(p : Types.WorkoutPlan) : Types.WorkoutPlan {
              { p with isActive = p.id == planId; updatedAt = now };
            });
            true;
          };
        };
      };
    };
  };

  public func getActivePlan(
    state  : State,
    userId : Common.UserId,
  ) : ?Types.WorkoutPlan {
    switch (state.get(userId)) {
      case null null;
      case (?list) list.find(func(p : Types.WorkoutPlan) : Bool { p.isActive });
    };
  };
};
