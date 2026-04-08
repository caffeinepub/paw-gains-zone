import Common "common";

module {
  /// Daily nutrition goal checklist
  public type NutritionChecklist = {
    id         : Nat;
    userId     : Common.UserId;
    date       : Common.DateStr;
    calorieMet : Bool;
    proteinMet : Bool;
    fiberMet   : Bool;
    waterMet   : Bool;
    createdAt  : Common.Timestamp;
    updatedAt  : Common.Timestamp;
  };

  /// Input for upserting the daily nutrition checklist
  public type NutritionChecklistInput = {
    date       : Common.DateStr;
    calorieMet : Bool;
    proteinMet : Bool;
    fiberMet   : Bool;
    waterMet   : Bool;
  };
};
