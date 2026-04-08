import Types "../types/weight";
import Common "../types/common";
import Map "mo:core/Map";
import List "mo:core/List";

module {
  /// Per-user list of weight entries keyed by UserId
  public type State = Map.Map<Common.UserId, List.List<Types.WeightEntry>>;

  // 30 days in nanoseconds (30 * 24 * 60 * 60 * 1_000_000_000)
  let thirtyDaysNanos : Int = 2_592_000_000_000_000;

  func getUserList(state : State, userId : Common.UserId) : List.List<Types.WeightEntry> {
    switch (state.get(userId)) {
      case (?list) list;
      case null {
        let list = List.empty<Types.WeightEntry>();
        state.add(userId, list);
        list;
      };
    };
  };

  public func addEntry(
    state     : State,
    userId    : Common.UserId,
    input     : Types.WeightEntryInput,
    nextId    : Nat,
    timestamp : Common.Timestamp,
  ) : Types.WeightEntry {
    let entry : Types.WeightEntry = {
      id        = nextId;
      userId;
      date      = input.date;
      weight    = input.weight;
      notes     = input.notes;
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
  ) : ?Types.WeightEntry {
    switch (state.get(userId)) {
      case null null;
      case (?list) list.find(func(e : Types.WeightEntry) : Bool { e.id == id });
    };
  };

  public func updateEntry(
    state     : State,
    userId    : Common.UserId,
    id        : Nat,
    input     : Types.WeightEntryUpdate,
  ) : ?Types.WeightEntry {
    switch (state.get(userId)) {
      case null null;
      case (?list) {
        var updated : ?Types.WeightEntry = null;
        list.mapInPlace(func(e : Types.WeightEntry) : Types.WeightEntry {
          if (e.id == id) {
            let newEntry = { e with weight = input.weight; notes = input.notes };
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
        let filtered = list.filter(func(e : Types.WeightEntry) : Bool { e.id != id });
        list.clear();
        list.append(filtered);
        list.size() < sizeBefore;
      };
    };
  };

  /// Returns all entries for the user, most recent first
  public func listEntries(
    state  : State,
    userId : Common.UserId,
  ) : [Types.WeightEntry] {
    switch (state.get(userId)) {
      case null [];
      case (?list) {
        let arr = list.toArray();
        arr.reverse();
      };
    };
  };

  /// Returns entries from the last 30 days
  public func getLast30Days(
    state     : State,
    userId    : Common.UserId,
    nowNanos  : Common.Timestamp,
  ) : [Types.WeightEntry] {
    switch (state.get(userId)) {
      case null [];
      case (?list) {
        let cutoff = nowNanos - thirtyDaysNanos;
        list.filter(func(e : Types.WeightEntry) : Bool {
          e.createdAt >= cutoff
        }).toArray();
      };
    };
  };
};
