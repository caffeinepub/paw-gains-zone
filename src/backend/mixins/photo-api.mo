import PhotoLib "../lib/photo";
import PhotoTypes "../types/photo";
import Common "../types/common";
import Time "mo:core/Time";

mixin (photos : PhotoLib.State, photoCounter : Common.Counter) {
  /// Add a new progress photo for the caller
  public shared ({ caller }) func addPhotoEntry(input : PhotoTypes.PhotoEntryInput) : async PhotoTypes.PhotoEntry {
    Runtime.trap("not implemented");
  };

  /// Get a single progress photo by ID (caller-scoped)
  public shared query ({ caller }) func getPhotoEntry(id : Nat) : async ?PhotoTypes.PhotoEntry {
    Runtime.trap("not implemented");
  };

  /// Update note/weightAtTime for a photo owned by the caller
  public shared ({ caller }) func updatePhotoEntry(id : Nat, update : PhotoTypes.UpdatePhotoEntryInput) : async ?PhotoTypes.PhotoEntry {
    Runtime.trap("not implemented");
  };

  /// Delete a photo owned by the caller
  public shared ({ caller }) func deletePhotoEntry(id : Nat) : async Bool {
    Runtime.trap("not implemented");
  };

  /// List all progress photos for the caller, sorted by date descending
  public shared query ({ caller }) func listPhotoEntries() : async [PhotoTypes.PhotoEntry] {
    Runtime.trap("not implemented");
  };
};
