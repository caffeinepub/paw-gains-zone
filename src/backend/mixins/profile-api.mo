import ProfileLib "../lib/profile";
import ProfileTypes "../types/profile";
import Time "mo:core/Time";

mixin (profiles : ProfileLib.State) {
  /// Get the caller's profile
  public shared query ({ caller }) func getProfile() : async ?ProfileTypes.Profile {
    ProfileLib.getProfile(profiles, caller);
  };

  /// Create or update the caller's profile
  public shared ({ caller }) func upsertProfile(input : ProfileTypes.ProfileInput) : async ProfileTypes.Profile {
    ProfileLib.upsertProfile(profiles, caller, input, Time.now());
  };

  /// Delete the caller's profile
  public shared ({ caller }) func deleteProfile() : async () {
    ProfileLib.deleteProfile(profiles, caller);
  };
};
