import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Bell, BellOff } from "lucide-react";
import { useEffect, useState } from "react";

interface ReminderSettings {
  enabled: boolean;
  time: string; // "HH:MM"
}

const STORAGE_KEY = "workout-reminder-settings";
const DEFAULT_SETTINGS: ReminderSettings = { enabled: false, time: "08:00" };

// Today's workout name based on day of week
function getTodayWorkout(): string {
  const day = new Date().getDay(); // 0=Sun, 1=Mon, ...
  const workouts: Record<number, string> = {
    0: "Rest Day 🧘‍♀️",
    1: "Lower Body Strength 🍑",
    2: "Cardio + Core 🔥",
    3: "Upper Body Strength 💪",
    4: "Cardio Walk + Stretching 🚶‍♀️",
    5: "Full Body Strength 🏋️‍♀️",
    6: "Yoga & Flexibility 🧘",
  };
  return workouts[day] ?? "Workout Day 💪";
}

function getSettings(): ReminderSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return JSON.parse(raw) as ReminderSettings;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function saveSettings(settings: ReminderSettings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}

function getNextReminderMs(time: string): number {
  const [h, m] = time.split(":").map(Number);
  const now = new Date();
  const next = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    h,
    m,
    0,
    0,
  );
  if (next.getTime() <= now.getTime()) {
    next.setDate(next.getDate() + 1);
  }
  return next.getTime() - now.getTime();
}

function formatNextReminder(time: string): string {
  const [h, m] = time.split(":").map(Number);
  const now = new Date();
  const next = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    h,
    m,
    0,
    0,
  );
  if (next.getTime() <= now.getTime()) {
    next.setDate(next.getDate() + 1);
    return `Tomorrow at ${time}`;
  }
  return `Today at ${time}`;
}

export function WorkoutReminderWidget() {
  const [settings, setSettingsState] = useState<ReminderSettings>(getSettings);
  const [permission, setPermission] =
    useState<NotificationPermission>("default");
  const todayWorkout = getTodayWorkout();

  useEffect(() => {
    if ("Notification" in window) {
      setPermission(Notification.permission);
    }
  }, []);

  // Schedule reminder
  useEffect(() => {
    if (!settings.enabled || permission !== "granted") return;
    const ms = getNextReminderMs(settings.time);
    const timerId = setTimeout(() => {
      new Notification("🐱 Time to work out, Aru!", {
        body: `Today's workout: ${getTodayWorkout()}`,
        icon: "/favicon.ico",
      });
    }, ms);
    return () => clearTimeout(timerId);
  }, [settings.enabled, settings.time, permission]);

  function updateSettings(patch: Partial<ReminderSettings>) {
    const next = { ...settings, ...patch };
    setSettingsState(next);
    saveSettings(next);
  }

  async function handleToggle(checked: boolean) {
    if (
      checked &&
      "Notification" in window &&
      Notification.permission !== "granted"
    ) {
      const result = await Notification.requestPermission();
      setPermission(result);
      if (result !== "granted") return;
    }
    updateSettings({ enabled: checked });
  }

  function handleTestNotification() {
    if (!("Notification" in window)) {
      alert("Your browser doesn't support notifications 😿");
      return;
    }
    if (Notification.permission !== "granted") {
      Notification.requestPermission().then((r) => {
        setPermission(r);
        if (r === "granted") {
          new Notification("🐱 Time to work out, Aru!", {
            body: `Today's workout: ${todayWorkout}`,
            icon: "/favicon.ico",
          });
        }
      });
      return;
    }
    new Notification("🐱 Time to work out, Aru!", {
      body: `Today's workout: ${todayWorkout}`,
      icon: "/favicon.ico",
    });
  }

  return (
    <div
      data-ocid="workout-reminder-widget"
      className="card-cute border border-secondary/30 bg-card space-y-4"
    >
      <div className="flex items-center gap-2">
        {settings.enabled ? (
          <Bell className="w-5 h-5 text-primary" />
        ) : (
          <BellOff className="w-5 h-5 text-muted-foreground" />
        )}
        <h3 className="font-display font-bold text-base text-foreground">
          Workout Reminder 🔔
        </h3>
      </div>

      {/* Toggle row */}
      <div className="flex items-center justify-between gap-3">
        <Label
          htmlFor="reminder-toggle"
          className="text-sm font-semibold text-foreground cursor-pointer"
        >
          Daily workout reminder
        </Label>
        <Switch
          id="reminder-toggle"
          data-ocid="reminder-toggle"
          checked={settings.enabled}
          onCheckedChange={handleToggle}
        />
      </div>

      {/* Time picker */}
      <div className="flex items-center gap-3">
        <Label
          htmlFor="reminder-time"
          className="text-xs font-semibold text-muted-foreground whitespace-nowrap"
        >
          Reminder time
        </Label>
        <input
          id="reminder-time"
          type="time"
          value={settings.time}
          onChange={(e) => updateSettings({ time: e.target.value })}
          className="rounded-xl border border-input bg-background px-3 py-1.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          data-ocid="reminder-time-input"
        />
      </div>

      {/* Status info */}
      <div className="rounded-xl bg-muted/30 border border-border/20 px-4 py-3 space-y-1">
        <p className="text-xs font-semibold text-muted-foreground">
          Today's workout
        </p>
        <p className="text-sm font-bold text-foreground">{todayWorkout}</p>
        {settings.enabled && permission === "granted" && (
          <p className="text-xs text-primary font-medium mt-1">
            🔔 Next reminder: {formatNextReminder(settings.time)}
          </p>
        )}
        {settings.enabled && permission !== "granted" && (
          <p className="text-xs text-destructive font-medium mt-1">
            ⚠️ Notifications blocked — please allow them in your browser!
          </p>
        )}
        {!settings.enabled && (
          <p className="text-xs text-muted-foreground mt-1">
            Enable the toggle to get daily nudges! 🐱
          </p>
        )}
      </div>

      {/* Test notification button */}
      <Button
        type="button"
        variant="outline"
        data-ocid="test-notification-btn"
        onClick={handleTestNotification}
        className="w-full rounded-xl text-xs border-secondary/40 text-secondary-foreground hover:bg-secondary/10"
      >
        🧪 Test Notification
      </Button>
    </div>
  );
}
