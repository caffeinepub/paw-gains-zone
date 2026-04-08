import Map "mo:core/Map";
import List "mo:core/List";
import Common "../types/common";
import Types "../types/mealplan";

module {
  public type State = Map.Map<Common.UserId, List.List<Types.MealPlanEntry>>;

  func getUserList(state : State, userId : Common.UserId) : List.List<Types.MealPlanEntry> {
    switch (state.get(userId)) {
      case (?list) list;
      case null {
        let list = List.empty<Types.MealPlanEntry>();
        state.add(userId, list);
        list;
      };
    };
  };

  /// Sum all nutritional totals from the given slots
  func calcTotals(slots : [Types.MealPlanSlot]) : (Nat, Nat, Nat, Nat) {
    var kcal : Nat = 0;
    var protein : Nat = 0;
    var carbs : Nat = 0;
    var fat : Nat = 0;
    for (slot in slots.values()) {
      let (_, _, _, k, p, c, f) = slot;
      kcal    += k;
      protein += p;
      carbs   += c;
      fat     += f;
    };
    (kcal, protein, carbs, fat);
  };

  public func createPlan(
    state   : State,
    counter : Common.Counter,
    userId  : Common.UserId,
    input   : Types.MealPlanInput,
    now     : Common.Timestamp,
  ) : Types.MealPlanEntry {
    counter.value += 1;
    let (totalKcal, totalProteinG, totalCarbsG, totalFatG) = calcTotals(input.slots);
    let entry : Types.MealPlanEntry = {
      id            = counter.value;
      userId;
      name          = input.name;
      weekStartDate = input.weekStartDate;
      slots         = input.slots;
      totalKcal;
      totalProteinG;
      totalCarbsG;
      totalFatG;
      createdAt     = now;
    };
    let list = getUserList(state, userId);
    list.add(entry);
    entry;
  };

  public func getPlan(
    state  : State,
    userId : Common.UserId,
    id     : Nat,
  ) : ?Types.MealPlanEntry {
    switch (state.get(userId)) {
      case null null;
      case (?list) list.find(func(e : Types.MealPlanEntry) : Bool { e.id == id });
    };
  };

  public func updatePlan(
    state  : State,
    userId : Common.UserId,
    id     : Nat,
    update : Types.MealPlanUpdate,
  ) : ?Types.MealPlanEntry {
    switch (state.get(userId)) {
      case null null;
      case (?list) {
        var updated : ?Types.MealPlanEntry = null;
        list.mapInPlace(func(e : Types.MealPlanEntry) : Types.MealPlanEntry {
          if (e.id == id) {
            let newSlots = switch (update.slots) { case (?s) s; case null e.slots };
            let (totalKcal, totalProteinG, totalCarbsG, totalFatG) = calcTotals(newSlots);
            let newEntry : Types.MealPlanEntry = {
              e with
              name          = switch (update.name) { case (?v) v; case null e.name };
              slots         = newSlots;
              totalKcal;
              totalProteinG;
              totalCarbsG;
              totalFatG;
            };
            updated := ?newEntry;
            newEntry;
          } else e;
        });
        updated;
      };
    };
  };

  public func deletePlan(
    state  : State,
    userId : Common.UserId,
    id     : Nat,
  ) : Bool {
    switch (state.get(userId)) {
      case null false;
      case (?list) {
        let sizeBefore = list.size();
        let filtered = list.filter(func(e : Types.MealPlanEntry) : Bool { e.id != id });
        list.clear();
        list.append(filtered);
        list.size() < sizeBefore;
      };
    };
  };

  public func listPlans(
    state  : State,
    userId : Common.UserId,
  ) : [Types.MealPlanEntry] {
    switch (state.get(userId)) {
      case null [];
      case (?list) list.toArray();
    };
  };
};
