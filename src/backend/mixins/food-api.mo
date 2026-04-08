import FoodLib "../lib/food";
import FoodTypes "../types/food";
import StreakLib "../lib/streak";
import Common "../types/common";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Iter "mo:core/Iter";

mixin (foods : FoodLib.State, foodCounter : Common.Counter, streaks : StreakLib.State, claudeApiKey : { var value : Text }) {
  /// Add a new food entry for the caller
  public shared ({ caller }) func addFoodEntry(input : FoodTypes.FoodEntryInput) : async FoodTypes.FoodEntry {
    foodCounter.value += 1;
    let entry = FoodLib.addEntry(foods, caller, input, foodCounter.value, Time.now());
    StreakLib.recordActivity(streaks, caller, input.date);
    entry;
  };

  /// Get a single food entry by ID (caller-scoped)
  public shared query ({ caller }) func getFoodEntry(id : Nat) : async ?FoodTypes.FoodEntry {
    FoodLib.getEntry(foods, caller, id);
  };

  /// Update a food entry owned by the caller
  public shared ({ caller }) func updateFoodEntry(id : Nat, input : FoodTypes.FoodEntryUpdate) : async ?FoodTypes.FoodEntry {
    FoodLib.updateEntry(foods, caller, id, input);
  };

  /// Delete a food entry owned by the caller
  public shared ({ caller }) func deleteFoodEntry(id : Nat) : async Bool {
    FoodLib.deleteEntry(foods, caller, id);
  };

  /// List all food entries for the caller
  public shared query ({ caller }) func listFoodEntries() : async [FoodTypes.FoodEntry] {
    FoodLib.listEntries(foods, caller);
  };

  /// Get food entries for a specific date (today's log)
  public shared query ({ caller }) func getFoodEntriesByDate(date : Common.DateStr) : async [FoodTypes.FoodEntry] {
    FoodLib.getTodayEntries(foods, caller, date);
  };

  /// Configure the Claude API key for food vision analysis.
  public shared func setClaudeApiKey(apiKey : Text) : async () {
    claudeApiKey.value := apiKey;
  };

  /// Analyze a food photo using Claude Vision API.
  /// Returns { foodName = "unknown"; calories = 0; ... confidence = "failed" } on any error.
  /// Must be an update call — http_request requires update context.
  public shared func analyzeFoodPhoto(photoBase64 : Text, mediaType : Text) : async FoodTypes.FoodAnalysis {
    let failedResult : FoodTypes.FoodAnalysis = {
      foodName   = "unknown";
      calories   = 0;
      proteinG   = 0.0;
      carbsG     = 0.0;
      fatG       = 0.0;
      confidence = "failed";
    };

    let apiKey = claudeApiKey.value;
    if (apiKey.isEmpty()) return failedResult;

    let requestBody =
      "{\"model\":\"claude-haiku-4-5\",\"max_tokens\":512,\"messages\":[{\"role\":\"user\",\"content\":[" #
      "{\"type\":\"image\",\"source\":{\"type\":\"base64\",\"media_type\":\"" # mediaType # "\",\"data\":\"" # photoBase64 # "\"}}," #
      "{\"type\":\"text\",\"text\":\"Identify the food and estimate its nutrition. " #
      "Reply ONLY with a JSON object, no markdown, no explanation. Format: " #
      "{\\\"foodName\\\":\\\"name\\\",\\\"calories\\\":number,\\\"proteinG\\\":number,\\\"carbsG\\\":number,\\\"fatG\\\":number,\\\"confidence\\\":\\\"high\\\"}" #
      ". Use confidence=low if uncertain, confidence=failed with all zeros if no food detected.\"}]}]}";

    let ic : actor {
      http_request : ({
        url              : Text;
        max_response_bytes : ?Nat64;
        method           : { #get; #head; #post };
        headers          : [{ name : Text; value : Text }];
        body             : ?Blob;
        transform        : ?{
          function : shared query ({
            response : { status : Nat; headers : [{ name : Text; value : Text }]; body : Blob };
            context  : Blob;
          }) -> async { status : Nat; headers : [{ name : Text; value : Text }]; body : Blob };
          context : Blob;
        };
        is_replicated : ?Bool;
      }) -> async { status : Nat; headers : [{ name : Text; value : Text }]; body : Blob };
    } = actor "aaaaa-aa";

    try {
      let response = await ic.http_request({
        url              = "https://api.anthropic.com/v1/messages";
        max_response_bytes = ?8192;
        method           = #post;
        headers          = [
          { name = "Content-Type";      value = "application/json" },
          { name = "x-api-key";         value = apiKey },
          { name = "anthropic-version"; value = "2023-06-01" },
        ];
        body          = ?requestBody.encodeUtf8();
        transform     = null;
        is_replicated = ?false;
      });

      if (response.status < 200 or response.status >= 300) return failedResult;

      let bodyText = switch (response.body.decodeUtf8()) {
        case (?t) t;
        case null return failedResult;
      };

      // Claude response: {"content":[{"type":"text","text":"...JSON..."}],...}
      // Extract inner text value, then parse as nutrition JSON.
      let innerJson = switch (extractAfterMarker(bodyText, "\"text\":\"")) {
        case null return failedResult;
        case (?rest) collectUntilQuote(rest);
      };

      parseNutritionJson(unescape(innerJson), failedResult);
    } catch (_) {
      failedResult;
    };
  };

  // ── Private helpers ────────────────────────────────────────────────────────

  /// Return the portion of `s` that follows the first occurrence of `marker`, or null.
  private func extractAfterMarker(s : Text, marker : Text) : ?Text {
    var parts = s.split(#text marker);
    switch (parts.next()) {
      case null null;  // s is empty
      case (?_before) {
        // The rest of the iterator has everything after first marker occurrence
        let afterParts = parts.toArray();
        if (afterParts.size() == 0) null
        else {
          // Rejoin remaining parts with the marker (for subsequent occurrences)
          var joined = afterParts[0];
          var idx = 1;
          while (idx < afterParts.size()) {
            joined := joined # marker # afterParts[idx];
            idx += 1;
          };
          ?joined;
        };
      };
    };
  };

  /// Collect characters until the next unescaped double-quote.
  private func collectUntilQuote(s : Text) : Text {
    var result = "";
    var skip = false; // whether next char is escaped
    for (c in s.toIter()) {
      if (skip) {
        result := result # Text.fromChar(c);
        skip := false;
      } else if (c == '\\') {
        skip := true;
      } else if (c == '\"') {
        return result;
      } else {
        result := result # Text.fromChar(c);
      };
    };
    result;
  };

  /// Unescape JSON escape sequences: \", \\, \n, \t
  private func unescape(s : Text) : Text {
    var result = "";
    var esc = false;
    for (c in s.toIter()) {
      if (esc) {
        let u = if (c == '\"') "\"" else if (c == '\\') "\\" else if (c == 'n') "\n" else if (c == 't') "\t" else if (c == 'r') "\r" else Text.fromChar(c);
        result := result # u;
        esc := false;
      } else if (c == '\\') {
        esc := true;
      } else {
        result := result # Text.fromChar(c);
      };
    };
    result;
  };

  /// Parse a flat JSON object for nutrition fields.
  private func parseNutritionJson(json : Text, fallback : FoodTypes.FoodAnalysis) : FoodTypes.FoodAnalysis {
    let foodName = switch (extractJsonString(json, "foodName"))  { case (?v) v; case null return fallback };
    let conf     = switch (extractJsonString(json, "confidence")) { case (?v) v; case null "low" };

    if (conf == "failed") {
      return { foodName; calories = 0; proteinG = 0.0; carbsG = 0.0; fatG = 0.0; confidence = "failed" };
    };

    let calories = switch (extractJsonNat(json, "calories"))  { case (?v) v; case null 0 };
    let proteinG = switch (extractJsonFloat(json, "proteinG")) { case (?v) v; case null 0.0 };
    let carbsG   = switch (extractJsonFloat(json, "carbsG"))   { case (?v) v; case null 0.0 };
    let fatG     = switch (extractJsonFloat(json, "fatG"))     { case (?v) v; case null 0.0 };

    { foodName; calories; proteinG; carbsG; fatG; confidence = conf };
  };

  /// Extract "key":"value" — returns the value string.
  private func extractJsonString(json : Text, key : Text) : ?Text {
    let marker = "\"" # key # "\":\"";
    switch (extractAfterMarker(json, marker)) {
      case null null;
      case (?rest) ?collectUntilQuote(rest);
    };
  };

  /// Extract "key":digits and parse as Nat.
  private func extractJsonNat(json : Text, key : Text) : ?Nat {
    let marker = "\"" # key # "\":";
    switch (extractAfterMarker(json, marker)) {
      case null null;
      case (?rest) {
        var digits = "";
        label scan for (c in rest.toIter()) {
          if (c >= '0' and c <= '9') {
            digits := digits # Text.fromChar(c);
          } else if (not digits.isEmpty()) {
            break scan;
          };
        };
        if (digits.isEmpty()) null else Nat.fromText(digits);
      };
    };
  };

  /// Extract "key":number and parse as Float (handles decimals and negatives).
  private func extractJsonFloat(json : Text, key : Text) : ?Float {
    let marker = "\"" # key # "\":";
    switch (extractAfterMarker(json, marker)) {
      case null null;
      case (?rest) {
        var numStr = "";
        var seenDot = false;
        label scan for (c in rest.toIter()) {
          if (c == '-' and numStr.isEmpty()) {
            numStr := "-";
          } else if (c == '.' and not seenDot) {
            numStr := numStr # ".";
            seenDot := true;
          } else if (c >= '0' and c <= '9') {
            numStr := numStr # Text.fromChar(c);
          } else if (not numStr.isEmpty() and numStr != "-") {
            break scan;
          };
        };
        if (numStr.isEmpty() or numStr == "-") null
        else parseFloatStr(numStr);
      };
    };
  };

  /// Parse a float string like "123", "12.5", "-3.14"
  private func parseFloatStr(s : Text) : ?Float {
    let negative = s.startsWith(#char '-');
    let absStr = if (negative) {
      switch (s.stripStart(#char '-')) { case (?r) r; case null "0" };
    } else s;

    var parts = absStr.split(#char '.');
    let intStr = switch (parts.next()) { case (?v) v; case null "0" };
    let fracStr = switch (parts.next()) { case (?v) v; case null "" };

    let intN = switch (Nat.fromText(if (intStr.isEmpty()) "0" else intStr)) {
      case null return null;
      case (?v) v;
    };
    let fracN = switch (Nat.fromText(if (fracStr.isEmpty()) "0" else fracStr)) {
      case null return null;
      case (?v) v;
    };

    var divisor : Float = 1.0;
    for (_ in fracStr.toIter()) { divisor := divisor * 10.0 };

    let f = intN.toFloat() + fracN.toFloat() / divisor;
    if (negative) ?(-f) else ?f;
  };
};
