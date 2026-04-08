import Common "common";

module {
  /// A daily journal entry (one per day per user, upserted by date)
  public type JournalEntry = {
    id        : Nat;
    userId    : Common.UserId;
    date      : Common.DateStr;
    content   : Text;
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  /// Input for creating or upserting a journal entry
  public type JournalEntryInput = {
    date    : Common.DateStr;
    content : Text;
  };

  /// Input for updating the content of an existing journal entry
  public type UpdateJournalEntryInput = {
    content : Text;
  };
};
