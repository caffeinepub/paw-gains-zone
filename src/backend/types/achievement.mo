import Common "common";

module {
  /// All possible cat-themed achievement badge identifiers
  public type AchievementId = {
    // First-time milestones
    #firstWorkout;
    #firstMeal;
    #firstPhoto;
    #firstPeriodLog;
    #firstSleep;
    #firstSteps;
    // Streaks
    #streak7;
    #streak30;
    #streak60;
    // Quantity goals
    #water50Glasses;
    #steps10k;
    #sleep8hrs;
    #photos5;
    // Planning & goals
    #mealPlan1;
    #weeklyGoalMet;
  };

  /// A record of an achievement earned by a user
  public type AchievementEntry = {
    id       : AchievementId;
    userId   : Common.UserId;
    earnedAt : Common.Timestamp;
    dateStr  : Common.DateStr;
  };
};
