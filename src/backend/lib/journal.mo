import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import JournalTypes "../types/journal";

module {
  public type State = Map.Map<Common.UserId, List.List<JournalTypes.JournalEntry>>;

  public func upsertEntry(
    state   : State,
    userId  : Common.UserId,
    input   : JournalTypes.JournalEntryInput,
    counter : Common.Counter,
    now     : Common.Timestamp,
  ) : Nat {
    Runtime.trap("not implemented");
  };

  public func getEntryByDate(
    state  : State,
    userId : Common.UserId,
    date   : Common.DateStr,
  ) : ?JournalTypes.JournalEntry {
    Runtime.trap("not implemented");
  };

  public func deleteEntry(
    state  : State,
    userId : Common.UserId,
    date   : Common.DateStr,
  ) : Bool {
    Runtime.trap("not implemented");
  };

  public func listEntries(
    state  : State,
    userId : Common.UserId,
  ) : [JournalTypes.JournalEntry] {
    Runtime.trap("not implemented");
  };
};
