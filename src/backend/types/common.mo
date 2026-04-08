module {
  /// Unique identifier for a user (their Internet Identity principal)
  public type UserId = Principal;

  /// Timestamp in nanoseconds (from Time.now())
  public type Timestamp = Int;

  /// Date string in ISO format: "YYYY-MM-DD"
  public type DateStr = Text;

  /// Unit preference for weight display
  public type WeightUnit = { #kg; #lbs };

  /// Mutable counter — injectable into mixins as a reference
  public type Counter = { var value : Nat };
};
