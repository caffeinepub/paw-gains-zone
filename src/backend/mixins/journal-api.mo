import JournalLib "../lib/journal";
import JournalTypes "../types/journal";
import Common "../types/common";
import Time "mo:core/Time";

mixin (journals : JournalLib.State, journalCounter : Common.Counter) {
  /// Create or update the journal entry for the caller on the given date
  public shared ({ caller }) func upsertJournalEntry(input : JournalTypes.JournalEntryInput) : async Nat {
    Runtime.trap("not implemented");
  };

  /// Get the journal entry for the caller on a specific date
  public shared query ({ caller }) func getJournalEntryByDate(date : Common.DateStr) : async ?JournalTypes.JournalEntry {
    Runtime.trap("not implemented");
  };

  /// Delete the journal entry for the caller on a specific date
  public shared ({ caller }) func deleteJournalEntry(date : Common.DateStr) : async Bool {
    Runtime.trap("not implemented");
  };

  /// List all journal entries for the caller, sorted descending by date
  public shared query ({ caller }) func listJournalEntries() : async [JournalTypes.JournalEntry] {
    Runtime.trap("not implemented");
  };
};
