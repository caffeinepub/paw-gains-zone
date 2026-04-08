import SleepLib "../lib/sleep";
import SleepTypes "../types/sleep";
import Common "../types/common";
import Time "mo:core/Time";

mixin (sleeps : SleepLib.State, sleepCounter : Common.Counter) {
  /// Add a new sleep entry for the caller
  public shared ({ caller }) func addSleepEntry(input : SleepTypes.SleepEntryInput) : async SleepTypes.SleepEntry {
    SleepLib.addEntryWithTime(sleeps, sleepCounter, caller, input, Time.now());
  };

  /// Get a single sleep entry by ID (caller-scoped)
  public shared query ({ caller }) func getSleepEntry(id : Nat) : async ?SleepTypes.SleepEntry {
    SleepLib.getEntry(sleeps, caller, id);
  };

  /// Get a sleep entry for a specific date (caller-scoped)
  public shared query ({ caller }) func getSleepEntryByDate(date : Common.DateStr) : async ?SleepTypes.SleepEntry {
    SleepLib.getEntryByDate(sleeps, caller, date);
  };

  /// Update a sleep entry owned by the caller
  public shared ({ caller }) func updateSleepEntry(id : Nat, update : SleepTypes.SleepEntryUpdate) : async ?SleepTypes.SleepEntry {
    SleepLib.updateEntry(sleeps, caller, id, update);
  };

  /// Delete a sleep entry owned by the caller
  public shared ({ caller }) func deleteSleepEntry(id : Nat) : async Bool {
    SleepLib.deleteEntry(sleeps, caller, id);
  };

  /// List all sleep entries for the caller
  public shared query ({ caller }) func listSleepEntries() : async [SleepTypes.SleepEntry] {
    SleepLib.listEntries(sleeps, caller);
  };

  /// Get the last 30 sleep entries sorted by date descending
  public shared query ({ caller }) func getLast30DaysSleep() : async [SleepTypes.SleepEntry] {
    SleepLib.getLast30Days(sleeps, caller);
  };
};
