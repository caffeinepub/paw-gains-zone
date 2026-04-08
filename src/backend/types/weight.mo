import Common "common";

module {
  /// A single daily weight entry
  public type WeightEntry = {
    id        : Nat;
    userId    : Common.UserId;
    date      : Common.DateStr;
    weight    : Float;
    notes     : Text;
    createdAt : Common.Timestamp;
  };

  /// Input for creating a weight entry
  public type WeightEntryInput = {
    date   : Common.DateStr;
    weight : Float;
    notes  : Text;
  };

  /// Input for updating a weight entry
  public type WeightEntryUpdate = {
    weight : Float;
    notes  : Text;
  };
};
