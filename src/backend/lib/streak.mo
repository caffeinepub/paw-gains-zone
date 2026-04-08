import Common "../types/common";
import Map "mo:core/Map";
import Set "mo:core/Set";
import Int "mo:core/Int";

module {
  /// Per-user set of dates on which the user logged any activity
  public type State = Map.Map<Common.UserId, Set.Set<Common.DateStr>>;

  func getUserSet(state : State, userId : Common.UserId) : Set.Set<Common.DateStr> {
    switch (state.get(userId)) {
      case (?s) s;
      case null {
        let s = Set.empty<Common.DateStr>();
        state.add(userId, s);
        s;
      };
    };
  };

  /// Record that the user logged something on the given date
  public func recordActivity(
    state  : State,
    userId : Common.UserId,
    date   : Common.DateStr,
  ) : () {
    let s = getUserSet(state, userId);
    s.add(date);
  };

  /// Parse "YYYY-MM-DD" into a comparable integer YYYYMMDD
  func _dateToInt(d : Common.DateStr) : ?Int {
    // Format: "2024-03-15" → parts [year, month, day]
    let parts = d.split(#char '-');
    let vals : [var Int] = [var 0, 0, 0];
    var i = 0;
    for (part in parts) {
      if (i < 3) {
        switch (Int.fromText(part)) {
          case (?v) { vals[i] := v };
          case null { return null };
        };
        i += 1;
      };
    };
    if (i != 3) return null;
    ?(vals[0] * 10000 + vals[1] * 100 + vals[2]);
  };

  /// Subtract one day from a YYYYMMDD integer, returning the previous date string
  func prevDayStr(d : Common.DateStr) : ?Common.DateStr {
    // We compute previous day by parsing and decrementing the date integer,
    // then handle month/year boundaries with a simplified approach:
    // convert to an approximate Julian day number and back.
    let parts = d.split(#char '-');
    let vals : [var Int] = [var 0, 0, 0];
    var i = 0;
    for (part in parts) {
      if (i < 3) {
        switch (Int.fromText(part)) {
          case (?v) { vals[i] := v };
          case null { return null };
        };
        i += 1;
      };
    };
    if (i != 3) return null;

    var year  = vals[0];
    var month = vals[1];
    var day   = vals[2];

    // Subtract one day
    day -= 1;
    if (day < 1) {
      month -= 1;
      if (month < 1) {
        month := 12;
        year  -= 1;
      };
      day := daysInMonth(year, month);
    };

    ?padDate(year, month, day);
  };

  func daysInMonth(year : Int, month : Int) : Int {
    if (month == 2) {
      // Leap year check: leap → 29 days, non-leap → 28 days
      if ((year % 4 == 0 and year % 100 != 0) or year % 400 == 0) 29 else 28
    } else if (month == 4 or month == 6 or month == 9 or month == 11) {
      30
    } else {
      31
    };
  };

  func padDate(year : Int, month : Int, day : Int) : Text {
    let y = year.toText();
    let m = if (month < 10) "0" # month.toText() else month.toText();
    let d = if (day   < 10) "0" # day.toText()   else day.toText();
    y # "-" # m # "-" # d;
  };

  /// Calculate the current consecutive-day streak ending on `today`
  public func getStreak(
    state  : State,
    userId : Common.UserId,
    today  : Common.DateStr,
  ) : Nat {
    switch (state.get(userId)) {
      case null 0;
      case (?s) {
        var streak = 0;
        var current = ?today;
        label streakLoop loop {
          switch (current) {
            case null { break streakLoop };
            case (?d) {
              if (s.contains(d)) {
                streak += 1;
                current := prevDayStr(d);
              } else {
                break streakLoop;
              };
            };
          };
        };
        streak;
      };
    };
  };
};
