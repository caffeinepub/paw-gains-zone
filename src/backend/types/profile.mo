import Common "common";

module {
  public type WeightUnit = Common.WeightUnit;

  /// User profile with personal goals
  public type Profile = {
    userId        : Common.UserId;
    name          : Text;
    goalWeight    : Float;
    calorieTarget : Nat;
    weightUnit    : WeightUnit;
    proteinTarget : ?Nat;
    carbsGoal     : ?Nat;
    fatGoal       : ?Nat;
    waterGoal     : ?Nat;
    createdAt     : Common.Timestamp;
    updatedAt     : Common.Timestamp;
  };

  /// Input for creating or updating a profile
  public type ProfileInput = {
    name          : Text;
    goalWeight    : Float;
    calorieTarget : Nat;
    weightUnit    : WeightUnit;
    proteinTarget : ?Nat;
    carbsGoal     : ?Nat;
    fatGoal       : ?Nat;
    waterGoal     : ?Nat;
  };
};
