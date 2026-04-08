import Common "common";

module {
  /// Menstrual flow intensity
  public type PeriodIntensity = { #light; #medium; #heavy };

  /// Mood during period
  public type PeriodMood = { #Happy; #Calm; #Tired; #Anxious; #Irritable; #Sad };

  /// A single period log entry
  public type PeriodEntry = {
    id           : Nat;
    userId       : Common.UserId;
    startDate    : Common.DateStr;
    durationDays : Nat;
    intensity    : PeriodIntensity;
    notes        : Text;
    crampsLevel  : ?Nat;         // optional 1-5 severity
    mood         : ?PeriodMood;  // optional mood
    flowNotes    : ?Text;        // optional flow-specific notes
    createdAt    : Common.Timestamp;
    updatedAt    : Common.Timestamp;
  };

  /// Input for creating a new period entry
  public type PeriodEntryInput = {
    startDate    : Common.DateStr;
    durationDays : Nat;
    intensity    : PeriodIntensity;
    notes        : Text;
    crampsLevel  : ?Nat;
    mood         : ?PeriodMood;
    flowNotes    : ?Text;
  };

  /// Input for updating an existing period entry (all fields optional)
  public type UpdatePeriodEntryInput = {
    startDate    : ?Common.DateStr;
    durationDays : ?Nat;
    intensity    : ?PeriodIntensity;
    notes        : ?Text;
    crampsLevel  : ?Nat;
    mood         : ?PeriodMood;
    flowNotes    : ?Text;
  };
};
