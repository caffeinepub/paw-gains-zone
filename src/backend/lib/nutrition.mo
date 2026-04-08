import Types "../types/nutrition";
import Common "../types/common";
import Map "mo:core/Map";
import Iter "mo:core/Iter";

module {
  /// Per-user map of date → nutrition checklist
  public type State = Map.Map<Common.UserId, Map.Map<Common.DateStr, Types.NutritionChecklist>>;

  func getUserMap(state : State, userId : Common.UserId) : Map.Map<Common.DateStr, Types.NutritionChecklist> {
    switch (state.get(userId)) {
      case (?m) m;
      case null {
        let m = Map.empty<Common.DateStr, Types.NutritionChecklist>();
        state.add(userId, m);
        m;
      };
    };
  };

  public func upsertChecklist(
    state     : State,
    userId    : Common.UserId,
    input     : Types.NutritionChecklistInput,
    nextId    : Nat,
    timestamp : Common.Timestamp,
  ) : Types.NutritionChecklist {
    let userMap = getUserMap(state, userId);
    let existing = userMap.get(input.date);
    let id = switch (existing) {
      case (?c) c.id;
      case null nextId;
    };
    let createdAt = switch (existing) {
      case (?c) c.createdAt;
      case null timestamp;
    };
    let checklist : Types.NutritionChecklist = {
      id;
      userId;
      date       = input.date;
      calorieMet = input.calorieMet;
      proteinMet = input.proteinMet;
      fiberMet   = input.fiberMet;
      waterMet   = input.waterMet;
      createdAt;
      updatedAt = timestamp;
    };
    userMap.add(input.date, checklist);
    checklist;
  };

  public func getChecklist(
    state  : State,
    userId : Common.UserId,
    date   : Common.DateStr,
  ) : ?Types.NutritionChecklist {
    switch (state.get(userId)) {
      case null null;
      case (?m) m.get(date);
    };
  };

  public func deleteChecklist(
    state  : State,
    userId : Common.UserId,
    date   : Common.DateStr,
  ) : Bool {
    switch (state.get(userId)) {
      case null false;
      case (?m) {
        let exists = m.containsKey(date);
        m.remove(date);
        exists;
      };
    };
  };

  /// Lists all checklists for a user
  public func listChecklists(
    state  : State,
    userId : Common.UserId,
  ) : [Types.NutritionChecklist] {
    switch (state.get(userId)) {
      case null [];
      case (?m) m.values().toArray();
    };
  };
};
