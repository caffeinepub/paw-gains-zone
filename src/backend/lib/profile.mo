import Types "../types/profile";
import Common "../types/common";
import Map "mo:core/Map";
import Time "mo:core/Time";

module {
  public type State = Map.Map<Common.UserId, Types.Profile>;

  public func getProfile(
    state  : State,
    userId : Common.UserId,
  ) : ?Types.Profile {
    state.get(userId);
  };

  public func upsertProfile(
    state     : State,
    userId    : Common.UserId,
    input     : Types.ProfileInput,
    timestamp : Common.Timestamp,
  ) : Types.Profile {
    let existing = state.get(userId);
    let createdAt = switch (existing) {
      case (?p) p.createdAt;
      case null timestamp;
    };
    let profile : Types.Profile = {
      userId;
      name          = input.name;
      goalWeight    = input.goalWeight;
      calorieTarget = input.calorieTarget;
      weightUnit    = input.weightUnit;
      proteinTarget = input.proteinTarget;
      carbsGoal     = input.carbsGoal;
      fatGoal       = input.fatGoal;
      waterGoal     = input.waterGoal;
      createdAt;
      updatedAt = timestamp;
    };
    state.add(userId, profile);
    profile;
  };

  public func deleteProfile(
    state  : State,
    userId : Common.UserId,
  ) : () {
    state.remove(userId);
  };
};
