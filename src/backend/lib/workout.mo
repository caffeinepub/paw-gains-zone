import Types "../types/workout";
import Common "../types/common";
import Map "mo:core/Map";
import List "mo:core/List";

module {
  /// Per-user list of workout entries keyed by UserId
  public type State = Map.Map<Common.UserId, List.List<Types.WorkoutEntry>>;

  func getUserList(state : State, userId : Common.UserId) : List.List<Types.WorkoutEntry> {
    switch (state.get(userId)) {
      case (?list) list;
      case null {
        let list = List.empty<Types.WorkoutEntry>();
        state.add(userId, list);
        list;
      };
    };
  };

  public func addEntry(
    state     : State,
    userId    : Common.UserId,
    input     : Types.WorkoutEntryInput,
    nextId    : Nat,
    timestamp : Common.Timestamp,
  ) : Types.WorkoutEntry {
    let entry : Types.WorkoutEntry = {
      id           = nextId;
      userId;
      date         = input.date;
      exerciseName = input.exerciseName;
      workoutDay   = input.workoutDay;
      setsDone     = input.setsDone;
      repsDone     = input.repsDone;
      notes        = input.notes;
      createdAt    = timestamp;
    };
    let list = getUserList(state, userId);
    list.add(entry);
    entry;
  };

  public func getEntry(
    state  : State,
    userId : Common.UserId,
    id     : Nat,
  ) : ?Types.WorkoutEntry {
    switch (state.get(userId)) {
      case null null;
      case (?list) list.find(func(e : Types.WorkoutEntry) : Bool { e.id == id });
    };
  };

  public func updateEntry(
    state  : State,
    userId : Common.UserId,
    id     : Nat,
    input  : Types.WorkoutEntryUpdate,
  ) : ?Types.WorkoutEntry {
    switch (state.get(userId)) {
      case null null;
      case (?list) {
        var updated : ?Types.WorkoutEntry = null;
        list.mapInPlace(func(e : Types.WorkoutEntry) : Types.WorkoutEntry {
          if (e.id == id) {
            let newEntry = {
              e with
              exerciseName = input.exerciseName;
              workoutDay   = input.workoutDay;
              setsDone     = input.setsDone;
              repsDone     = input.repsDone;
              notes        = input.notes;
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
        let filtered = list.filter(func(e : Types.WorkoutEntry) : Bool { e.id != id });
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
  ) : [Types.WorkoutEntry] {
    switch (state.get(userId)) {
      case null [];
      case (?list) list.toArray();
    };
  };

  /// Returns workout completions for a specific date
  public func getTodayEntries(
    state  : State,
    userId : Common.UserId,
    date   : Common.DateStr,
  ) : [Types.WorkoutEntry] {
    switch (state.get(userId)) {
      case null [];
      case (?list) {
        list.filter(func(e : Types.WorkoutEntry) : Bool { e.date == date }).toArray();
      };
    };
  };
};
