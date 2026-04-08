import AchievementLib "../lib/achievement";
import AchievementTypes "../types/achievement";
import Common "../types/common";
import Time "mo:core/Time";

mixin (achievements : AchievementLib.State) {
  /// Award an achievement to the caller. Returns null if already earned.
  public shared ({ caller }) func awardAchievement(id : AchievementTypes.AchievementId, dateStr : Common.DateStr) : async ?AchievementTypes.AchievementEntry {
    AchievementLib.awardAchievement(achievements, caller, id, Time.now(), dateStr);
  };

  /// Check whether the caller has a specific achievement
  public shared query ({ caller }) func hasAchievement(id : AchievementTypes.AchievementId) : async Bool {
    AchievementLib.hasAchievement(achievements, caller, id);
  };

  /// List all achievements earned by the caller
  public shared query ({ caller }) func listAchievements() : async [AchievementTypes.AchievementEntry] {
    AchievementLib.listAchievements(achievements, caller);
  };

  /// Get a specific achievement for the caller (if earned)
  public shared query ({ caller }) func getAchievement(id : AchievementTypes.AchievementId) : async ?AchievementTypes.AchievementEntry {
    AchievementLib.getAchievement(achievements, caller, id);
  };
};
