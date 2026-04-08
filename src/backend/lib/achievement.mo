import Map "mo:core/Map";
import List "mo:core/List";
import Common "../types/common";
import Types "../types/achievement";

module {
  public type State = Map.Map<Common.UserId, List.List<Types.AchievementEntry>>;

  func getUserList(state : State, userId : Common.UserId) : List.List<Types.AchievementEntry> {
    switch (state.get(userId)) {
      case (?list) list;
      case null {
        let list = List.empty<Types.AchievementEntry>();
        state.add(userId, list);
        list;
      };
    };
  };

  func sameId(a : Types.AchievementId, b : Types.AchievementId) : Bool {
    switch (a, b) {
      case (#firstWorkout,   #firstWorkout)   true;
      case (#firstMeal,      #firstMeal)      true;
      case (#firstPhoto,     #firstPhoto)     true;
      case (#firstPeriodLog, #firstPeriodLog) true;
      case (#firstSleep,     #firstSleep)     true;
      case (#firstSteps,     #firstSteps)     true;
      case (#streak7,        #streak7)        true;
      case (#streak30,       #streak30)       true;
      case (#streak60,       #streak60)       true;
      case (#water50Glasses, #water50Glasses) true;
      case (#steps10k,       #steps10k)       true;
      case (#sleep8hrs,      #sleep8hrs)      true;
      case (#photos5,        #photos5)        true;
      case (#mealPlan1,      #mealPlan1)      true;
      case (#weeklyGoalMet,  #weeklyGoalMet)  true;
      case _                                  false;
    };
  };

  /// Awards an achievement if not already earned. Returns null if duplicate.
  public func awardAchievement(
    state     : State,
    userId    : Common.UserId,
    id        : Types.AchievementId,
    timestamp : Common.Timestamp,
    dateStr   : Common.DateStr,
  ) : ?Types.AchievementEntry {
    let list = getUserList(state, userId);
    switch (list.find(func(e : Types.AchievementEntry) : Bool { sameId(e.id, id) })) {
      case (?_) null; // already earned
      case null {
        let entry : Types.AchievementEntry = {
          id       = id;
          userId;
          earnedAt = timestamp;
          dateStr;
        };
        list.add(entry);
        ?entry;
      };
    };
  };

  public func hasAchievement(
    state  : State,
    userId : Common.UserId,
    id     : Types.AchievementId,
  ) : Bool {
    switch (state.get(userId)) {
      case null false;
      case (?list) {
        switch (list.find(func(e : Types.AchievementEntry) : Bool { sameId(e.id, id) })) {
          case (?_) true;
          case null false;
        };
      };
    };
  };

  public func listAchievements(
    state  : State,
    userId : Common.UserId,
  ) : [Types.AchievementEntry] {
    switch (state.get(userId)) {
      case null [];
      case (?list) list.toArray();
    };
  };

  public func getAchievement(
    state  : State,
    userId : Common.UserId,
    id     : Types.AchievementId,
  ) : ?Types.AchievementEntry {
    switch (state.get(userId)) {
      case null null;
      case (?list) list.find(func(e : Types.AchievementEntry) : Bool { sameId(e.id, id) });
    };
  };
};
