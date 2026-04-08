import Common "common";

module {
  /// Type of physical activity performed
  public type ActivityType = {
    #walking;
    #running;
    #cycling;
    #yoga;
    #swimming;
    #other;
  };

  /// A single activity / step log entry
  public type ActivityEntry = {
    id           : Nat;
    userId       : Common.UserId;
    date         : Common.DateStr;
    activityType : ActivityType;
    steps        : ?Nat;
    durationMins : ?Nat;
    notes        : ?Text;
    createdAt    : Common.Timestamp;
  };

  /// Input for creating a new activity entry
  public type ActivityEntryInput = {
    date         : Common.DateStr;
    activityType : ActivityType;
    steps        : ?Nat;
    durationMins : ?Nat;
    notes        : ?Text;
  };

  /// Input for updating an existing activity entry (all fields optional)
  public type ActivityEntryUpdate = {
    activityType : ?ActivityType;
    steps        : ?Nat;
    durationMins : ?Nat;
    notes        : ?Text;
  };
};
