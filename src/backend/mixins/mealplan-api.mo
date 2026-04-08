import MealPlanLib "../lib/mealplan";
import MealPlanTypes "../types/mealplan";
import Common "../types/common";
import Time "mo:core/Time";

mixin (mealPlans : MealPlanLib.State, mealPlanCounter : Common.Counter) {
  /// Create a new meal plan for the caller (totals auto-calculated from slots)
  public shared ({ caller }) func createMealPlan(input : MealPlanTypes.MealPlanInput) : async MealPlanTypes.MealPlanEntry {
    MealPlanLib.createPlan(mealPlans, mealPlanCounter, caller, input, Time.now());
  };

  /// Get a meal plan by ID (caller-scoped)
  public shared query ({ caller }) func getMealPlan(id : Nat) : async ?MealPlanTypes.MealPlanEntry {
    MealPlanLib.getPlan(mealPlans, caller, id);
  };

  /// Update a meal plan owned by the caller
  public shared ({ caller }) func updateMealPlan(id : Nat, update : MealPlanTypes.MealPlanUpdate) : async ?MealPlanTypes.MealPlanEntry {
    MealPlanLib.updatePlan(mealPlans, caller, id, update);
  };

  /// Delete a meal plan owned by the caller
  public shared ({ caller }) func deleteMealPlan(id : Nat) : async Bool {
    MealPlanLib.deletePlan(mealPlans, caller, id);
  };

  /// List all meal plans for the caller
  public shared query ({ caller }) func listMealPlans() : async [MealPlanTypes.MealPlanEntry] {
    MealPlanLib.listPlans(mealPlans, caller);
  };
};
