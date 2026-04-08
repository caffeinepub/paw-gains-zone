import Common "common";

module {
  /// Which meal slot a plan item belongs to
  public type MealSlot = { #breakfast; #lunch; #dinner; #snack };

  /// A single slot row: (date, slot, mealName, kcal, proteinG, carbsG, fatG)
  public type MealPlanSlot = (Common.DateStr, MealSlot, Text, Nat, Nat, Nat, Nat);

  /// A full weekly meal plan entry
  public type MealPlanEntry = {
    id            : Nat;
    userId        : Common.UserId;
    name          : Text;
    weekStartDate : Common.DateStr;
    slots         : [MealPlanSlot];
    totalKcal     : Nat;
    totalProteinG : Nat;
    totalCarbsG   : Nat;
    totalFatG     : Nat;
    createdAt     : Common.Timestamp;
  };

  /// Input for creating a new meal plan
  public type MealPlanInput = {
    name          : Text;
    weekStartDate : Common.DateStr;
    slots         : [MealPlanSlot];
  };

  /// Input for updating an existing meal plan (all fields optional)
  public type MealPlanUpdate = {
    name  : ?Text;
    slots : ?[MealPlanSlot];
  };
};
