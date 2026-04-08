import Common "common";

module {
  /// Daily water intake log (one entry per day, upserted by date)
  public type WaterEntry = {
    id       : Nat;
    userId   : Common.UserId;
    date     : Common.DateStr;
    glasses  : Nat;
    loggedAt : Common.Timestamp;
  };

  /// Input for logging water intake for a specific date
  public type WaterEntryInput = {
    date    : Common.DateStr;
    glasses : Nat;
  };
};
