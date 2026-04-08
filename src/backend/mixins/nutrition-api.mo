import NutritionLib "../lib/nutrition";
import NutritionTypes "../types/nutrition";
import StreakLib "../lib/streak";
import Common "../types/common";
import Time "mo:core/Time";

mixin (nutritionChecklists : NutritionLib.State, nutritionCounter : Common.Counter, streaks : StreakLib.State) {
  /// Create or update the daily nutrition checklist for the caller
  public shared ({ caller }) func upsertNutritionChecklist(input : NutritionTypes.NutritionChecklistInput) : async NutritionTypes.NutritionChecklist {
    nutritionCounter.value += 1;
    let checklist = NutritionLib.upsertChecklist(nutritionChecklists, caller, input, nutritionCounter.value, Time.now());
    StreakLib.recordActivity(streaks, caller, input.date);
    checklist;
  };

  /// Get the nutrition checklist for a specific date
  public shared query ({ caller }) func getNutritionChecklist(date : Common.DateStr) : async ?NutritionTypes.NutritionChecklist {
    NutritionLib.getChecklist(nutritionChecklists, caller, date);
  };

  /// Delete the nutrition checklist for a specific date
  public shared ({ caller }) func deleteNutritionChecklist(date : Common.DateStr) : async Bool {
    NutritionLib.deleteChecklist(nutritionChecklists, caller, date);
  };

  /// List all nutrition checklists for the caller
  public shared query ({ caller }) func listNutritionChecklists() : async [NutritionTypes.NutritionChecklist] {
    NutritionLib.listChecklists(nutritionChecklists, caller);
  };
};
