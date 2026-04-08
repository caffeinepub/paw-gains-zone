import StreakLib "../lib/streak";
import Common "../types/common";

mixin (streaks : StreakLib.State) {
  /// Get the current consecutive-day streak for the caller
  /// `today` is a DateStr ("YYYY-MM-DD") passed by the client
  public shared query ({ caller }) func getStreak(today : Common.DateStr) : async Nat {
    StreakLib.getStreak(streaks, caller, today);
  };
};
