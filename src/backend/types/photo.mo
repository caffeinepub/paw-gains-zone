import Common "common";

module {
  /// A progress photo entry
  public type PhotoEntry = {
    id            : Nat;
    userId        : Common.UserId;
    date          : Common.DateStr;
    photoUrl      : Text;         // base64 dataURL (same as FoodEntry.photoUrl)
    note          : ?Text;        // optional caption/note
    weightAtTime  : ?Float;       // optional weight when photo was taken
    createdAt     : Common.Timestamp;
  };

  /// Input for adding a progress photo
  public type PhotoEntryInput = {
    date         : Common.DateStr;
    photoUrl     : Text;
    note         : ?Text;
    weightAtTime : ?Float;
  };

  /// Input for updating a progress photo (mutable fields only)
  public type UpdatePhotoEntryInput = {
    note         : ?Text;
    weightAtTime : ?Float;
  };
};
