import ActivityLib "../lib/activity";
import ActivityTypes "../types/activity";
import Common "../types/common";
import Time "mo:core/Time";

mixin (activities : ActivityLib.State, activityCounter : Common.Counter) {
  /// Add a new activity entry for the caller
  public shared ({ caller }) func addActivityEntry(input : ActivityTypes.ActivityEntryInput) : async ActivityTypes.ActivityEntry {
    ActivityLib.addEntry(activities, activityCounter, caller, input, Time.now());
  };

  /// Get a single activity entry by ID (caller-scoped)
  public shared query ({ caller }) func getActivityEntry(id : Nat) : async ?ActivityTypes.ActivityEntry {
    ActivityLib.getEntry(activities, caller, id);
  };

  /// Get all activity entries for a specific date (caller-scoped)
  public shared query ({ caller }) func getActivityEntriesByDate(date : Common.DateStr) : async [ActivityTypes.ActivityEntry] {
    ActivityLib.getEntryByDate(activities, caller, date);
  };

  /// Update an activity entry owned by the caller
  public shared ({ caller }) func updateActivityEntry(id : Nat, update : ActivityTypes.ActivityEntryUpdate) : async ?ActivityTypes.ActivityEntry {
    ActivityLib.updateEntry(activities, caller, id, update);
  };

  /// Delete an activity entry owned by the caller
  public shared ({ caller }) func deleteActivityEntry(id : Nat) : async Bool {
    ActivityLib.deleteEntry(activities, caller, id);
  };

  /// List all activity entries for the caller
  public shared query ({ caller }) func listActivityEntries() : async [ActivityTypes.ActivityEntry] {
    ActivityLib.listEntries(activities, caller);
  };

  /// Get total steps in a date range (inclusive) for the caller
  public shared query ({ caller }) func getTotalSteps(fromDate : Common.DateStr, toDate : Common.DateStr) : async Nat {
    ActivityLib.getTotalSteps(activities, caller, fromDate, toDate);
  };
};
