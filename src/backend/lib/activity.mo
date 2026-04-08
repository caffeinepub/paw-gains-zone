import Map "mo:core/Map";
import List "mo:core/List";
import Common "../types/common";
import Types "../types/activity";

module {
  public type State = Map.Map<Common.UserId, List.List<Types.ActivityEntry>>;

  func getUserList(state : State, userId : Common.UserId) : List.List<Types.ActivityEntry> {
    switch (state.get(userId)) {
      case (?list) list;
      case null {
        let list = List.empty<Types.ActivityEntry>();
        state.add(userId, list);
        list;
      };
    };
  };

  public func addEntry(
    state   : State,
    counter : Common.Counter,
    userId  : Common.UserId,
    input   : Types.ActivityEntryInput,
    now     : Common.Timestamp,
  ) : Types.ActivityEntry {
    counter.value += 1;
    let entry : Types.ActivityEntry = {
      id           = counter.value;
      userId;
      date         = input.date;
      activityType = input.activityType;
      steps        = input.steps;
      durationMins = input.durationMins;
      notes        = input.notes;
      createdAt    = now;
    };
    let list = getUserList(state, userId);
    list.add(entry);
    entry;
  };

  public func getEntry(
    state  : State,
    userId : Common.UserId,
    id     : Nat,
  ) : ?Types.ActivityEntry {
    switch (state.get(userId)) {
      case null null;
      case (?list) list.find(func(e : Types.ActivityEntry) : Bool { e.id == id });
    };
  };

  public func getEntryByDate(
    state  : State,
    userId : Common.UserId,
    date   : Common.DateStr,
  ) : [Types.ActivityEntry] {
    switch (state.get(userId)) {
      case null [];
      case (?list) list.filter(func(e : Types.ActivityEntry) : Bool { e.date == date }).toArray();
    };
  };

  public func updateEntry(
    state  : State,
    userId : Common.UserId,
    id     : Nat,
    update : Types.ActivityEntryUpdate,
  ) : ?Types.ActivityEntry {
    switch (state.get(userId)) {
      case null null;
      case (?list) {
        var updated : ?Types.ActivityEntry = null;
        list.mapInPlace(func(e : Types.ActivityEntry) : Types.ActivityEntry {
          if (e.id == id) {
            let newEntry : Types.ActivityEntry = {
              e with
              activityType = switch (update.activityType) { case (?v) v; case null e.activityType };
              steps        = switch (update.steps)        { case (?v) ?v; case null e.steps };
              durationMins = switch (update.durationMins) { case (?v) ?v; case null e.durationMins };
              notes        = switch (update.notes)        { case (?v) ?v; case null e.notes };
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
        let filtered = list.filter(func(e : Types.ActivityEntry) : Bool { e.id != id });
        list.clear();
        list.append(filtered);
        list.size() < sizeBefore;
      };
    };
  };

  public func listEntries(
    state  : State,
    userId : Common.UserId,
  ) : [Types.ActivityEntry] {
    switch (state.get(userId)) {
      case null [];
      case (?list) list.toArray();
    };
  };

  /// Sum all steps within a date range [fromDate, toDate] inclusive
  public func getTotalSteps(
    state    : State,
    userId   : Common.UserId,
    fromDate : Common.DateStr,
    toDate   : Common.DateStr,
  ) : Nat {
    switch (state.get(userId)) {
      case null 0;
      case (?list) {
        list.foldLeft<Nat, Types.ActivityEntry>(0, func(acc : Nat, e : Types.ActivityEntry) : Nat {
          if (e.date >= fromDate and e.date <= toDate) {
            let steps = switch (e.steps) { case (?s) s; case null 0 };
            acc + steps;
          } else acc;
        });
      };
    };
  };
};
