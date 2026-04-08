import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import WaterTypes "../types/water";

module {
  public type State = Map.Map<Common.UserId, List.List<WaterTypes.WaterEntry>>;

  public func addEntry(
    state   : State,
    userId  : Common.UserId,
    input   : WaterTypes.WaterEntryInput,
    id      : Nat,
    now     : Common.Timestamp,
  ) : WaterTypes.WaterEntry {
    Runtime.trap("not implemented");
  };

  public func getEntryByDate(
    state  : State,
    userId : Common.UserId,
    date   : Common.DateStr,
  ) : ?WaterTypes.WaterEntry {
    Runtime.trap("not implemented");
  };

  public func updateEntry(
    state   : State,
    userId  : Common.UserId,
    id      : Nat,
    glasses : Nat,
    now     : Common.Timestamp,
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
  ) : [WaterTypes.WaterEntry] {
    Runtime.trap("not implemented");
  };
};
