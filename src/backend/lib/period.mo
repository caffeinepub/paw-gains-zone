import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import PeriodTypes "../types/period";

module {
  public type State = Map.Map<Common.UserId, List.List<PeriodTypes.PeriodEntry>>;

  public func addEntry(
    state   : State,
    userId  : Common.UserId,
    input   : PeriodTypes.PeriodEntryInput,
    id      : Nat,
    now     : Common.Timestamp,
  ) : PeriodTypes.PeriodEntry {
    Runtime.trap("not implemented");
  };

  public func getEntry(
    state  : State,
    userId : Common.UserId,
    id     : Nat,
  ) : ?PeriodTypes.PeriodEntry {
    Runtime.trap("not implemented");
  };

  public func updateEntry(
    state  : State,
    userId : Common.UserId,
    id     : Nat,
    input  : PeriodTypes.UpdatePeriodEntryInput,
    now    : Common.Timestamp,
  ) : Bool {
    Runtime.trap("not implemented");
  };

  public func deleteEntry(
    state  : State,
    userId : Common.UserId,
    id     : Nat,
  ) : Bool {
    Runtime.trap("not implemented");
  };

  public func listEntries(
    state  : State,
    userId : Common.UserId,
  ) : [PeriodTypes.PeriodEntry] {
    Runtime.trap("not implemented");
  };
};
