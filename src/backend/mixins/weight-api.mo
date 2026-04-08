import WeightLib "../lib/weight";
import WeightTypes "../types/weight";
import Common "../types/common";
import Time "mo:core/Time";

mixin (weights : WeightLib.State, weightCounter : Common.Counter) {
  /// Add a new weight entry for the caller
  public shared ({ caller }) func addWeightEntry(input : WeightTypes.WeightEntryInput) : async WeightTypes.WeightEntry {
    weightCounter.value += 1;
    WeightLib.addEntry(weights, caller, input, weightCounter.value, Time.now());
  };

  /// Get a single weight entry by ID (caller-scoped)
  public shared query ({ caller }) func getWeightEntry(id : Nat) : async ?WeightTypes.WeightEntry {
    WeightLib.getEntry(weights, caller, id);
  };

  /// Update a weight entry owned by the caller
  public shared ({ caller }) func updateWeightEntry(id : Nat, input : WeightTypes.WeightEntryUpdate) : async ?WeightTypes.WeightEntry {
    WeightLib.updateEntry(weights, caller, id, input);
  };

  /// Delete a weight entry owned by the caller
  public shared ({ caller }) func deleteWeightEntry(id : Nat) : async Bool {
    WeightLib.deleteEntry(weights, caller, id);
  };

  /// List all weight entries for the caller
  public shared query ({ caller }) func listWeightEntries() : async [WeightTypes.WeightEntry] {
    WeightLib.listEntries(weights, caller);
  };

  /// Get weight entries from the last 30 days for the caller
  public shared query ({ caller }) func getWeightLast30Days() : async [WeightTypes.WeightEntry] {
    WeightLib.getLast30Days(weights, caller, Time.now());
  };
};
