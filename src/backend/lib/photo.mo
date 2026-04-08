import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import PhotoTypes "../types/photo";

module {
  public type State = Map.Map<Common.UserId, List.List<PhotoTypes.PhotoEntry>>;

  public func addEntry(
    state   : State,
    userId  : Common.UserId,
    input   : PhotoTypes.PhotoEntryInput,
    id      : Nat,
    now     : Common.Timestamp,
  ) : PhotoTypes.PhotoEntry {
    Runtime.trap("not implemented");
  };

  public func getEntry(
    state  : State,
    userId : Common.UserId,
    id     : Nat,
  ) : ?PhotoTypes.PhotoEntry {
    Runtime.trap("not implemented");
  };

  public func updateEntry(
    state  : State,
    userId : Common.UserId,
    id     : Nat,
    input  : PhotoTypes.UpdatePhotoEntryInput,
  ) : ?PhotoTypes.PhotoEntry {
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
  ) : [PhotoTypes.PhotoEntry] {
    Runtime.trap("not implemented");
  };
};
