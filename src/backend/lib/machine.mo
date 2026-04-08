import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import MachineTypes "../types/machine";

module {
  public type State = Map.Map<Common.UserId, List.List<MachineTypes.MachineWeightEntry>>;

  public func addEntry(
    state   : State,
    userId  : Common.UserId,
    input   : MachineTypes.MachineWeightEntryInput,
    id      : Nat,
    now     : Common.Timestamp,
  ) : MachineTypes.MachineWeightEntry {
    Runtime.trap("not implemented");
  };

  public func getEntry(
    state  : State,
    userId : Common.UserId,
    id     : Nat,
  ) : ?MachineTypes.MachineWeightEntry {
    Runtime.trap("not implemented");
  };

  public func updateEntry(
    state  : State,
    userId : Common.UserId,
    id     : Nat,
    input  : MachineTypes.UpdateMachineWeightEntryInput,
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
  ) : [MachineTypes.MachineWeightEntry] {
    Runtime.trap("not implemented");
  };

  public func listEntriesByMachine(
    state       : State,
    userId      : Common.UserId,
    machineName : Text,
  ) : [MachineTypes.MachineWeightEntry] {
    Runtime.trap("not implemented");
  };
};
