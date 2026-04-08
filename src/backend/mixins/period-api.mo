import PeriodLib "../lib/period";
import PeriodTypes "../types/period";
import Common "../types/common";
import Time "mo:core/Time";

mixin (periods : PeriodLib.State, periodCounter : Common.Counter) {
  /// Add a new period entry for the caller
  public shared ({ caller }) func addPeriodEntry(input : PeriodTypes.PeriodEntryInput) : async Nat {
    Runtime.trap("not implemented");
  };

  /// Get a single period entry by ID (caller-scoped)
  public shared query ({ caller }) func getPeriodEntry(id : Nat) : async ?PeriodTypes.PeriodEntry {
    Runtime.trap("not implemented");
  };

  /// Update a period entry owned by the caller
  public shared ({ caller }) func updatePeriodEntry(id : Nat, input : PeriodTypes.UpdatePeriodEntryInput) : async Bool {
    Runtime.trap("not implemented");
  };

  /// Delete a period entry owned by the caller
  public shared ({ caller }) func deletePeriodEntry(id : Nat) : async Bool {
    Runtime.trap("not implemented");
  };

  /// List all period entries for the caller, sorted descending by startDate
  public shared query ({ caller }) func listPeriodEntries() : async [PeriodTypes.PeriodEntry] {
    Runtime.trap("not implemented");
  };
};
