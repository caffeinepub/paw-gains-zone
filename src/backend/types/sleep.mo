import Common "common";

module {
  /// A single sleep log entry
  public type SleepEntry = {
    id          : Nat;
    userId      : Common.UserId;
    date        : Common.DateStr;
    hoursSlept  : Float;
    energyLevel : ?Nat;             // optional 1-5 self-rated
    createdAt   : Common.Timestamp;
  };

  /// Input for creating a new sleep entry
  public type SleepEntryInput = {
    date        : Common.DateStr;
    hoursSlept  : Float;
    energyLevel : ?Nat;
  };

  /// Input for updating an existing sleep entry (all fields optional)
  public type SleepEntryUpdate = {
    hoursSlept  : ?Float;
    energyLevel : ?Nat;
  };
};
