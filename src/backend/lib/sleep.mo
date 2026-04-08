import Map "mo:core/Map";
import List "mo:core/List";
import Common "../types/common";
import Types "../types/sleep";

module {
  public type State = Map.Map<Common.UserId, List.List<Types.SleepEntry>>;

  func getUserList(state : State, userId : Common.UserId) : List.List<Types.SleepEntry> {
    switch (state.get(userId)) {
      case (?list) list;
      case null {
        let list = List.empty<Types.SleepEntry>();
        state.add(userId, list);
        list;
      };
    };
  };

  public func addEntryWithTime(
    state     : State,
    counter   : Common.Counter,
    userId    : Common.UserId,
    input     : Types.SleepEntryInput,
    now       : Common.Timestamp,
  ) : Types.SleepEntry {
    counter.value += 1;
    let entry : Types.SleepEntry = {
      id          = counter.value;
      userId;
      date        = input.date;
      hoursSlept  = input.hoursSlept;
      energyLevel = input.energyLevel;
      createdAt   = now;
    };
    let list = getUserList(state, userId);
    list.add(entry);
    entry;
  };

  public func getEntry(
    state  : State,
    userId : Common.UserId,
    id     : Nat,
  ) : ?Types.SleepEntry {
    switch (state.get(userId)) {
      case null null;
      case (?list) list.find(func(e : Types.SleepEntry) : Bool { e.id == id });
    };
  };

  public func getEntryByDate(
    state  : State,
    userId : Common.UserId,
    date   : Common.DateStr,
  ) : ?Types.SleepEntry {
    switch (state.get(userId)) {
      case null null;
      case (?list) list.find(func(e : Types.SleepEntry) : Bool { e.date == date });
    };
  };

  public func updateEntry(
    state  : State,
    userId : Common.UserId,
    id     : Nat,
    update : Types.SleepEntryUpdate,
  ) : ?Types.SleepEntry {
    switch (state.get(userId)) {
      case null null;
      case (?list) {
        var updated : ?Types.SleepEntry = null;
        list.mapInPlace(func(e : Types.SleepEntry) : Types.SleepEntry {
          if (e.id == id) {
            let newEntry : Types.SleepEntry = {
              e with
              hoursSlept  = switch (update.hoursSlept)  { case (?v) v; case null e.hoursSlept };
              energyLevel = switch (update.energyLevel) { case (?v) ?v; case null e.energyLevel };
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
        let filtered = list.filter(func(e : Types.SleepEntry) : Bool { e.id != id });
        list.clear();
        list.append(filtered);
        list.size() < sizeBefore;
      };
    };
  };

  public func listEntries(
    state  : State,
    userId : Common.UserId,
  ) : [Types.SleepEntry] {
    switch (state.get(userId)) {
      case null [];
      case (?list) list.toArray();
    };
  };

  /// Returns up to 30 most recent entries sorted by date descending
  public func getLast30Days(
    state  : State,
    userId : Common.UserId,
  ) : [Types.SleepEntry] {
    switch (state.get(userId)) {
      case null [];
      case (?list) {
        let sorted = list.sort(func(a : Types.SleepEntry, b : Types.SleepEntry) : { #less; #equal; #greater } {
          b.date.compare(a.date);
        });
        if (sorted.size() <= 30) sorted.toArray()
        else sorted.sliceToArray(0, 30);
      };
    };
  };
};
