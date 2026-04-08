import Common "common";

module {
  /// A gym machine weight training log entry
  public type MachineWeightEntry = {
    id          : Nat;
    userId      : Common.UserId;
    date        : Common.DateStr;
    machineName : Text;
    weightKg    : Float;
    sets        : Nat;
    reps        : Nat;
    notes       : Text;
    createdAt   : Common.Timestamp;
  };

  /// Input for creating a new machine weight entry
  public type MachineWeightEntryInput = {
    date        : Common.DateStr;
    machineName : Text;
    weightKg    : Float;
    sets        : Nat;
    reps        : Nat;
    notes       : Text;
  };

  /// Input for updating an existing machine weight entry (all fields optional)
  public type UpdateMachineWeightEntryInput = {
    date        : ?Common.DateStr;
    machineName : ?Text;
    weightKg    : ?Float;
    sets        : ?Nat;
    reps        : ?Nat;
    notes       : ?Text;
  };
};
