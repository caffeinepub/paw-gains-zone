import WaterLib "../lib/water";
import WaterTypes "../types/water";
import Common "../types/common";
import Time "mo:core/Time";

mixin (waters : WaterLib.State, waterCounter : Common.Counter) {
  /// Add (or upsert) a water entry for the caller on a given date
  public shared ({ caller }) func addWaterEntry(input : WaterTypes.WaterEntryInput) : async Nat {
    Runtime.trap("not implemented");
  };

  /// Get the water entry for the caller on a specific date
  public shared query ({ caller }) func getWaterEntryByDate(date : Common.DateStr) : async ?WaterTypes.WaterEntry {
    Runtime.trap("not implemented");
  };

  /// Update glasses count for a water entry owned by the caller
  public shared ({ caller }) func updateWaterEntry(id : Nat, glasses : Nat) : async Bool {
    Runtime.trap("not implemented");
  };

  /// Delete a water entry owned by the caller
  public shared ({ caller }) func deleteWaterEntry(id : Nat) : async Bool {
    Runtime.trap("not implemented");
  };

  /// List all water entries for the caller
  public shared query ({ caller }) func listWaterEntries() : async [WaterTypes.WaterEntry] {
    Runtime.trap("not implemented");
  };
};
