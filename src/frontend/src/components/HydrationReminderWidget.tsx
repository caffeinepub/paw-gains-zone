import { CatMeme } from "@/components/CatMeme";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { DropletOff, Droplets } from "lucide-react";
import { useEffect, useState } from "react";

interface HydrationSettings {
  enabled: boolean;
  intervalHours: number;
  startTime: string; // "HH:MM"
  endTime: string; // "HH:MM"
}

const STORAGE_KEY = "hydration-reminder-settings";
const DEFAULT_SETTINGS: HydrationSettings = {
  enabled: false,
  intervalHours: 2,
  startTime: "08:00",
  endTime: "22:00",
};

const INTERVAL_OPTIONS: { label: string; value: number }[] = [
  { label: "Every 1 hr", value: 1 },
  { label: "Every 1.5 hrs", value: 1.5 },
  { label: "Every 2 hrs", value: 2 },
  { label: "Every 2.5 hrs", value: 2.5 },
  { label: "Every 3 hrs", value: 3 },
];

const HYDRATION_MESSAGES = [
  "Time to drink water! 💧🐱 Aru, don't forget to stay hydrated!",
  "Hey Aru, your body is thirsty! 💦 Drink a glass of water! 🌸",
  "Hydration check! 💧 A sip of water keeps Aru glowing! ✨",
  "Drink up, Aru! 🐾 Even cats need water to stay fabulous! 💧",
  "Water time, Aru! 💦 Your future self says thank you! 🌟",
];

function getSettings(): HydrationSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return JSON.parse(raw) as HydrationSettings;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function saveSettings(s: HydrationSettings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
}

function parseHHMM(time: string): { h: number; m: number } {
  const [h, m] = time.split(":").map(Number);
  return { h, m };
}

function isWithinActiveHours(startTime: string, endTime: string): boolean {
  const now = new Date();
  const nowMins = now.getHours() * 60 + now.getMinutes();
  const { h: sh, m: sm } = parseHHMM(startTime);
  const { h: eh, m: em } = parseHHMM(endTime);
  return nowMins >= sh * 60 + sm && nowMins <= eh * 60 + em;
}

export function HydrationReminderWidget() {
  const [settings, setSettingsState] = useState<HydrationSettings>(getSettings);
  const [permission, setPermission] =
    useState<NotificationPermission>("default");

  useEffect(() => {
    if ("Notification" in window) setPermission(Notification.permission);
  }, []);

  // Set interval for reminders
  useEffect(() => {
    if (!settings.enabled || permission !== "granted") return;

    const intervalMs = settings.intervalHours * 60 * 60 * 1000;
    const timerId = setInterval(() => {
      if (!isWithinActiveHours(settings.startTime, settings.endTime)) return;
      const msg =
        HYDRATION_MESSAGES[
          Math.floor(Math.random() * HYDRATION_MESSAGES.length)
        ];
      new Notification("💧 Hydration Reminder!", {
        body: msg,
        icon: "/favicon.ico",
      });
    }, intervalMs);

    return () => clearInterval(timerId);
  }, [
    settings.enabled,
    settings.intervalHours,
    settings.startTime,
    settings.endTime,
    permission,
  ]);

  function updateSettings(patch: Partial<HydrationSettings>) {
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
    const fire = () => {
      const msg =
        HYDRATION_MESSAGES[
          Math.floor(Math.random() * HYDRATION_MESSAGES.length)
        ];
      new Notification("💧 Hydration Reminder!", {
        body: msg,
        icon: "/favicon.ico",
      });
    };
    if (Notification.permission !== "granted") {
      Notification.requestPermission().then((r) => {
        setPermission(r);
        if (r === "granted") fire();
      });
    } else {
      fire();
    }
  }

  return (
    <div
      data-ocid="hydration-reminder-widget"
      className="card-cute border border-secondary/30 bg-card space-y-4"
    >
      <div className="flex items-center gap-2">
        {settings.enabled ? (
          <Droplets className="w-5 h-5 text-secondary-foreground" />
        ) : (
          <DropletOff className="w-5 h-5 text-muted-foreground" />
        )}
        <h3 className="font-display font-bold text-base text-foreground">
          Hydration Reminders 💧
        </h3>
      </div>

      {/* Cat meme */}
      <div className="flex justify-center">
        <CatMeme size="sm" />
      </div>

      {/* Toggle */}
      <div className="flex items-center justify-between gap-3">
        <Label
          htmlFor="hydration-toggle"
          className="text-sm font-semibold text-foreground cursor-pointer"
        >
          Enable reminders
        </Label>
        <Switch
          id="hydration-toggle"
          data-ocid="hydration-toggle"
          checked={settings.enabled}
          onCheckedChange={handleToggle}
        />
      </div>

      {/* Interval picker */}
      <div className="space-y-2">
        <Label className="text-xs font-semibold text-muted-foreground">
          Remind me
        </Label>
        <div className="flex flex-wrap gap-2">
          {INTERVAL_OPTIONS.map(({ label, value }) => (
            <button
              key={value}
              type="button"
              data-ocid={`interval-${value}`}
              onClick={() => updateSettings({ intervalHours: value })}
              className={`rounded-xl px-3 py-1 text-xs font-semibold border transition-smooth ${
                settings.intervalHours === value
                  ? "bg-secondary/30 border-secondary/60 text-secondary-foreground"
                  : "bg-muted/30 border-border/20 text-muted-foreground hover:bg-muted/50"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Start/end time */}
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <Label
            htmlFor="hydration-start"
            className="text-xs text-muted-foreground font-semibold"
          >
            Start time
          </Label>
          <input
            id="hydration-start"
            type="time"
            value={settings.startTime}
            onChange={(e) => updateSettings({ startTime: e.target.value })}
            className="w-full rounded-xl border border-input bg-background px-3 py-1.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            data-ocid="hydration-start-time"
          />
        </div>
        <div className="space-y-1">
          <Label
            htmlFor="hydration-end"
            className="text-xs text-muted-foreground font-semibold"
          >
            End time
          </Label>
          <input
            id="hydration-end"
            type="time"
            value={settings.endTime}
            onChange={(e) => updateSettings({ endTime: e.target.value })}
            className="w-full rounded-xl border border-input bg-background px-3 py-1.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            data-ocid="hydration-end-time"
          />
        </div>
      </div>

      {/* Status */}
      <div className="rounded-xl bg-muted/30 border border-border/20 px-4 py-3">
        {settings.enabled && permission === "granted" && (
          <p className="text-xs text-secondary-foreground font-medium">
            💧 Reminders active {settings.startTime}–{settings.endTime}, every{" "}
            {settings.intervalHours}h
          </p>
        )}
        {settings.enabled && permission !== "granted" && (
          <p className="text-xs text-destructive font-medium">
            ⚠️ Allow notifications in your browser to get reminders!
          </p>
        )}
        {!settings.enabled && (
          <p className="text-xs text-muted-foreground">
            Enable to get cute water reminders throughout the day! 🐱
          </p>
        )}
      </div>

      <Button
        type="button"
        variant="outline"
        data-ocid="test-hydration-btn"
        onClick={handleTestNotification}
        className="w-full rounded-xl text-xs border-secondary/40 text-secondary-foreground hover:bg-secondary/10"
      >
        💧 Test Reminder
      </Button>
    </div>
  );
}
