import Types "../types/food";
import Common "../types/common";
import Map "mo:core/Map";
import List "mo:core/List";

module {
  /// Per-user list of food entries keyed by UserId
  public type State = Map.Map<Common.UserId, List.List<Types.FoodEntry>>;

  func getUserList(state : State, userId : Common.UserId) : List.List<Types.FoodEntry> {
    switch (state.get(userId)) {
      case (?list) list;
      case null {
        let list = List.empty<Types.FoodEntry>();
        state.add(userId, list);
        list;
      };
    };
  };

  public func addEntry(
    state     : State,
    userId    : Common.UserId,
    input     : Types.FoodEntryInput,
    nextId    : Nat,
    timestamp : Common.Timestamp,
  ) : Types.FoodEntry {
    let entry : Types.FoodEntry = {
      id        = nextId;
      userId;
      date      = input.date;
      mealName  = input.mealName;
      calories  = input.calories;
      proteinG  = input.proteinG;
      carbsG    = input.carbsG;
      fatG      = input.fatG;
      mealTime  = input.mealTime;
      photoUrl  = input.photoUrl;
      createdAt = timestamp;
    };
    let list = getUserList(state, userId);
    list.add(entry);
    entry;
  };

  public func getEntry(
    state  : State,
    userId : Common.UserId,
    id     : Nat,
  ) : ?Types.FoodEntry {
    switch (state.get(userId)) {
      case null null;
      case (?list) list.find(func(e : Types.FoodEntry) : Bool { e.id == id });
    };
  };

  public func updateEntry(
    state  : State,
    userId : Common.UserId,
    id     : Nat,
    input  : Types.FoodEntryUpdate,
  ) : ?Types.FoodEntry {
    switch (state.get(userId)) {
      case null null;
      case (?list) {
        var updated : ?Types.FoodEntry = null;
        list.mapInPlace(func(e : Types.FoodEntry) : Types.FoodEntry {
          if (e.id == id) {
            let newEntry = {
              e with
              mealName = input.mealName;
              calories = input.calories;
              proteinG = input.proteinG;
              carbsG   = input.carbsG;
              fatG     = input.fatG;
              mealTime = input.mealTime;
              photoUrl = input.photoUrl;
            };
            updated := ?newEntry;
            newEntry;
          } else e;
        });
        updated;
      };
    };
  };

  public func deleteEntry(
    state  : State,
    userId : Common.UserId,
    id     : Nat,
  ) : Bool {
    switch (state.get(userId)) {
      case null false;
      case (?list) {
        let sizeBefore = list.size();
        let filtered = list.filter(func(e : Types.FoodEntry) : Bool { e.id != id });
        list.clear();
        list.append(filtered);
        list.size() < sizeBefore;
      };
    };
  };

  /// Returns all entries for the user
  public func listEntries(
    state  : State,
    userId : Common.UserId,
  ) : [Types.FoodEntry] {
    switch (state.get(userId)) {
      case null [];
      case (?list) list.toArray();
    };
  };

  /// Returns food entries for a specific date
  public func getTodayEntries(
    state  : State,
    userId : Common.UserId,
    date   : Common.DateStr,
  ) : [Types.FoodEntry] {
    switch (state.get(userId)) {
      case null [];
      case (?list) {
        list.filter(func(e : Types.FoodEntry) : Bool { e.date == date }).toArray();
      };
    };
  };
};
