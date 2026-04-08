import Common "common";

module {
  /// Time of day for a meal
  public type MealTime = { #breakfast; #lunch; #dinner; #snack };

  /// A single food/meal log entry
  public type FoodEntry = {
    id        : Nat;
    userId    : Common.UserId;
    date      : Common.DateStr;
    mealName  : Text;
    calories  : Nat;
    proteinG  : Float;
    carbsG    : Float;
    fatG      : Float;
    mealTime  : MealTime;
    photoUrl  : ?Text;
    createdAt : Common.Timestamp;
  };

  /// Input for creating a food entry
  public type FoodEntryInput = {
    date     : Common.DateStr;
    mealName : Text;
    calories : Nat;
    proteinG : Float;
    carbsG   : Float;
    fatG     : Float;
    mealTime : MealTime;
    photoUrl : ?Text;
  };

  /// Input for updating a food entry
  public type FoodEntryUpdate = {
    mealName : Text;
    calories : Nat;
    proteinG : Float;
    carbsG   : Float;
    fatG     : Float;
    mealTime : MealTime;
    photoUrl : ?Text;
  };

  /// Result of AI-based food photo analysis
  public type FoodAnalysis = {
    foodName   : Text;
    calories   : Nat;
    proteinG   : Float;
    carbsG     : Float;
    fatG       : Float;
    confidence : Text;  // "high" | "low" | "failed"
  };
};
