import { c as createLucideIcon, j as jsxRuntimeExports, r as reactExports, C as CatMeme, B as Button, b as CatDecor } from "./index-87u-OYOo.js";
import { u as useListAchievements, S as Skeleton, L as Label, a as useJournalEntryByDate, b as useUpsertJournalEntry, c as ue, d as usePeriodEntries, e as useWaterEntryByDate, f as useAddWaterEntry, g as useUpdateWaterEntry, h as useGetActiveWorkoutPlan, i as useProfile, j as useStreak, k as useFoodEntriesByDate, l as useWorkoutEntriesByDate, m as useNutritionChecklist, n as useWeightLast30Days, o as useSleepEntryByDate, p as useActivityEntryByDate, q as useAddFoodEntry, r as useAddWorkoutEntry, s as useAddWeightEntry, t as useUpsertNutritionChecklist } from "./index-ChmEJdS1.js";
import { S as Switch, W as WorkoutReminderWidget } from "./WorkoutReminderWidget-D5lNui1L.js";
import { D as Droplets } from "./droplets-Cv1QaCGR.js";
import { T as Textarea } from "./textarea-Dq8mfdQg.js";
import { E as EXERCISES } from "./exercises-DzE4XoJ7.js";
import { I as Input } from "./input-CZjH4FCy.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M18.715 13.186C18.29 11.858 17.384 10.607 16 9.5c-2-1.6-3.5-4-4-6.5a10.7 10.7 0 0 1-.884 2.586",
      key: "8suz2t"
    }
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }],
  [
    "path",
    { d: "M8.795 8.797A11 11 0 0 1 8 9.5C6 11.1 5 13 5 15a7 7 0 0 0 13.222 3.208", key: "19dw9m" }
  ]
];
const DropletOff = createLucideIcon("droplet-off", __iconNode);
const BADGE_NAME = {
  firstWorkout: "First Sweat Sesh",
  firstMeal: "First Bite Logged",
  streak7: "7-Day Streak",
  streak30: "30-Day Legend",
  streak60: "60-Day Queen",
  water50Glasses: "Hydration Hero",
  steps10k: "10K Paw Steps",
  sleep8hrs: "Beauty Sleep",
  photos5: "Paw-tographer",
  mealPlan1: "Meal Maestro",
  weeklyGoalMet: "Goal Getter"
};
const TOTAL = 11;
function AchievementsWidget({ onViewAll }) {
  const { data: achievements, isLoading } = useListAchievements();
  const earned = achievements ?? [];
  const earnedCount = earned.length;
  const lastThree = [...earned].sort(
    (a, b) => new Date(b.earnedAt).getTime() - new Date(a.earnedAt).getTime()
  ).slice(0, 3);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-2xl p-5 shadow-warm border border-primary/30 relative overflow-hidden",
      style: {
        background: "linear-gradient(135deg, oklch(0.96 0.07 340), oklch(0.94 0.08 280))"
      },
      "data-ocid": "achievements-widget",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute top-2 right-3 text-lg opacity-20 select-none pointer-events-none",
            "aria-hidden": "true",
            children: "🐾"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", "aria-hidden": "true", children: "🏅" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-base text-foreground leading-tight", children: "Achievements" }),
              isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-24 mt-1" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                earnedCount,
                "/",
                TOTAL,
                " badges earned 🏅"
              ] })
            ] })
          ] }),
          onViewAll && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onViewAll,
              className: "text-xs font-semibold text-primary underline underline-offset-2 hover:text-primary/80 transition-colors",
              "data-ocid": "achievements-view-all",
              children: "View All →"
            }
          )
        ] }),
        !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 bg-background/50 rounded-full overflow-hidden mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-full gradient-accent rounded-full transition-all duration-700 ease-out",
            style: { width: `${Math.min(earnedCount / TOTAL * 100, 100)}%` },
            "aria-label": `${earnedCount} of ${TOTAL} achievements earned`
          }
        ) }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: ["s1", "s2", "s3"].map((id) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "flex-1 h-16 rounded-xl" }, id)) }) : lastThree.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: lastThree.map(({ id, emoji, name }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex-1 flex flex-col items-center gap-1 bg-background/60 rounded-xl py-2 px-1 shadow-subtle",
            title: BADGE_NAME[id] ?? name,
            "data-ocid": `earned-badge-${id}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", "aria-hidden": "true", children: emoji }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-center leading-tight text-foreground font-medium line-clamp-2", children: BADGE_NAME[id] ?? name })
            ]
          },
          id
        )) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center gap-1 py-3 text-center",
            "data-ocid": "achievements-empty",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", "aria-hidden": "true", children: "🐾" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "No badges yet — start logging to earn your first! 🌸" })
            ]
          }
        )
      ]
    }
  );
}
function MacroBar$1({ label, value, goal, unit, color, emoji }) {
  const pct = goal > 0 ? Math.min(value / goal * 100, 100) : 0;
  const over = goal > 0 && value > goal;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-semibold text-muted-foreground", children: [
        emoji,
        " ",
        label
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "span",
        {
          className: `text-xs font-bold ${over ? "text-destructive" : "text-foreground"}`,
          children: [
            value,
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground font-normal", children: [
              " ",
              "/ ",
              goal,
              unit
            ] })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-2.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `h-full rounded-full transition-all duration-700 ${color} ${over ? "opacity-70" : ""}`,
        style: { width: `${pct}%` }
      }
    ) })
  ] });
}
function CalorieBar({
  calories,
  calorieGoal,
  proteinG,
  proteinGoal,
  carbsG,
  fatG
}) {
  const caloriePct = calorieGoal > 0 ? Math.min(calories / calorieGoal * 100, 100) : 0;
  const remaining = Math.max(calorieGoal - calories, 0);
  const over = calories > calorieGoal;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "card-cute border border-primary/20 space-y-4",
      "data-ocid": "calorie-bar",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-base text-foreground", children: "🔥 Today's Calories" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `text-xs font-bold px-2 py-0.5 rounded-full ${over ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary"}`,
              children: over ? `+${calories - calorieGoal} over` : `${remaining} left`
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-1 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-3xl text-foreground", children: calories }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground mb-1 font-body", children: [
              "/ ",
              calorieGoal,
              " kcal"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-4 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `h-full rounded-full transition-all duration-700 ${over ? "bg-destructive" : "gradient-accent"}`,
              style: { width: `${caloriePct}%` }
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1.5 text-right", children: [
            Math.round(caloriePct),
            "% of daily goal"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2.5 pt-1 border-t border-border/30", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MacroBar$1,
            {
              label: "Protein",
              value: Math.round(proteinG),
              goal: proteinGoal,
              unit: "g",
              color: "bg-secondary",
              emoji: "💪"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MacroBar$1,
            {
              label: "Carbs",
              value: Math.round(carbsG),
              goal: 200,
              unit: "g",
              color: "bg-accent/60",
              emoji: "🌾"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MacroBar$1,
            {
              label: "Fat",
              value: Math.round(fatG),
              goal: 55,
              unit: "g",
              color: "bg-chart-3",
              emoji: "🥑"
            }
          )
        ] })
      ]
    }
  );
}
const STORAGE_KEY = "hydration-reminder-settings";
const DEFAULT_SETTINGS = {
  enabled: false,
  intervalHours: 2,
  startTime: "08:00",
  endTime: "22:00"
};
const INTERVAL_OPTIONS = [
  { label: "Every 1 hr", value: 1 },
  { label: "Every 1.5 hrs", value: 1.5 },
  { label: "Every 2 hrs", value: 2 },
  { label: "Every 2.5 hrs", value: 2.5 },
  { label: "Every 3 hrs", value: 3 }
];
const HYDRATION_MESSAGES = [
  "Time to drink water! 💧🐱 Aru, don't forget to stay hydrated!",
  "Hey Aru, your body is thirsty! 💦 Drink a glass of water! 🌸",
  "Hydration check! 💧 A sip of water keeps Aru glowing! ✨",
  "Drink up, Aru! 🐾 Even cats need water to stay fabulous! 💧",
  "Water time, Aru! 💦 Your future self says thank you! 🌟"
];
function getSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return JSON.parse(raw);
  } catch {
    return DEFAULT_SETTINGS;
  }
}
function saveSettings(s) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
}
function parseHHMM(time) {
  const [h, m] = time.split(":").map(Number);
  return { h, m };
}
function isWithinActiveHours(startTime, endTime) {
  const now = /* @__PURE__ */ new Date();
  const nowMins = now.getHours() * 60 + now.getMinutes();
  const { h: sh, m: sm } = parseHHMM(startTime);
  const { h: eh, m: em } = parseHHMM(endTime);
  return nowMins >= sh * 60 + sm && nowMins <= eh * 60 + em;
}
function HydrationReminderWidget() {
  const [settings, setSettingsState] = reactExports.useState(getSettings);
  const [permission, setPermission] = reactExports.useState("default");
  reactExports.useEffect(() => {
    if ("Notification" in window) setPermission(Notification.permission);
  }, []);
  reactExports.useEffect(() => {
    if (!settings.enabled || permission !== "granted") return;
    const intervalMs = settings.intervalHours * 60 * 60 * 1e3;
    const timerId = setInterval(() => {
      if (!isWithinActiveHours(settings.startTime, settings.endTime)) return;
      const msg = HYDRATION_MESSAGES[Math.floor(Math.random() * HYDRATION_MESSAGES.length)];
      new Notification("💧 Hydration Reminder!", {
        body: msg,
        icon: "/favicon.ico"
      });
    }, intervalMs);
    return () => clearInterval(timerId);
  }, [
    settings.enabled,
    settings.intervalHours,
    settings.startTime,
    settings.endTime,
    permission
  ]);
  function updateSettings(patch) {
    const next = { ...settings, ...patch };
    setSettingsState(next);
    saveSettings(next);
  }
  async function handleToggle(checked) {
    if (checked && "Notification" in window && Notification.permission !== "granted") {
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
      const msg = HYDRATION_MESSAGES[Math.floor(Math.random() * HYDRATION_MESSAGES.length)];
      new Notification("💧 Hydration Reminder!", {
        body: msg,
        icon: "/favicon.ico"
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "hydration-reminder-widget",
      className: "card-cute border border-secondary/30 bg-card space-y-4",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          settings.enabled ? /* @__PURE__ */ jsxRuntimeExports.jsx(Droplets, { className: "w-5 h-5 text-secondary-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(DropletOff, { className: "w-5 h-5 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-base text-foreground", children: "Hydration Reminders 💧" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CatMeme, { size: "sm" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Label,
            {
              htmlFor: "hydration-toggle",
              className: "text-sm font-semibold text-foreground cursor-pointer",
              children: "Enable reminders"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Switch,
            {
              id: "hydration-toggle",
              "data-ocid": "hydration-toggle",
              checked: settings.enabled,
              onCheckedChange: handleToggle
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-semibold text-muted-foreground", children: "Remind me" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: INTERVAL_OPTIONS.map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": `interval-${value}`,
              onClick: () => updateSettings({ intervalHours: value }),
              className: `rounded-xl px-3 py-1 text-xs font-semibold border transition-smooth ${settings.intervalHours === value ? "bg-secondary/30 border-secondary/60 text-secondary-foreground" : "bg-muted/30 border-border/20 text-muted-foreground hover:bg-muted/50"}`,
              children: label
            },
            value
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "hydration-start",
                className: "text-xs text-muted-foreground font-semibold",
                children: "Start time"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "hydration-start",
                type: "time",
                value: settings.startTime,
                onChange: (e) => updateSettings({ startTime: e.target.value }),
                className: "w-full rounded-xl border border-input bg-background px-3 py-1.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                "data-ocid": "hydration-start-time"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "hydration-end",
                className: "text-xs text-muted-foreground font-semibold",
                children: "End time"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "hydration-end",
                type: "time",
                value: settings.endTime,
                onChange: (e) => updateSettings({ endTime: e.target.value }),
                className: "w-full rounded-xl border border-input bg-background px-3 py-1.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                "data-ocid": "hydration-end-time"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-muted/30 border border-border/20 px-4 py-3", children: [
          settings.enabled && permission === "granted" && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-secondary-foreground font-medium", children: [
            "💧 Reminders active ",
            settings.startTime,
            "–",
            settings.endTime,
            ", every",
            " ",
            settings.intervalHours,
            "h"
          ] }),
          settings.enabled && permission !== "granted" && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive font-medium", children: "⚠️ Allow notifications in your browser to get reminders!" }),
          !settings.enabled && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Enable to get cute water reminders throughout the day! 🐱" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            "data-ocid": "test-hydration-btn",
            onClick: handleTestNotification,
            className: "w-full rounded-xl text-xs border-secondary/40 text-secondary-foreground hover:bg-secondary/10",
            children: "💧 Test Reminder"
          }
        )
      ]
    }
  );
}
const JOURNAL_GIF = "https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif";
const FALLBACK_GIF$1 = "https://media.giphy.com/media/Ov5NiLVXT8JEc/giphy.gif";
function handleGifError$1(e) {
  var _a;
  const img = e.currentTarget;
  if (img.src !== FALLBACK_GIF$1) {
    img.src = FALLBACK_GIF$1;
  } else {
    img.style.display = "none";
    const fallback = document.createElement("div");
    fallback.className = "flex items-center justify-center text-3xl w-full h-full";
    fallback.textContent = "🐱";
    (_a = img.parentNode) == null ? void 0 : _a.insertBefore(fallback, img);
  }
}
function JournalPreviewWidget({ today }) {
  const { data: entry, isLoading } = useJournalEntryByDate(today);
  const upsert = useUpsertJournalEntry();
  const [editing, setEditing] = reactExports.useState(false);
  const [draft, setDraft] = reactExports.useState("");
  function startEdit() {
    setDraft((entry == null ? void 0 : entry.content) ?? "");
    setEditing(true);
  }
  async function handleSave() {
    if (!draft.trim()) return;
    try {
      await upsert.mutateAsync({ date: today, content: draft.trim() });
      ue.success("Journal saved! 📝 You're doing great!");
      setEditing(false);
    } catch {
      ue.error("Couldn't save your journal — try again!");
    }
  }
  function handleCancel() {
    setEditing(false);
    setDraft("");
  }
  const preview = (entry == null ? void 0 : entry.content) ? entry.content.length > 120 ? `${entry.content.slice(0, 120)}…` : entry.content : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "card-cute border border-secondary/30 space-y-4",
      "data-ocid": "journal-preview-widget",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold text-base text-foreground flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "📔" }),
            " Today's Journal"
          ] }),
          !editing && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              "data-ocid": "journal-edit-btn",
              onClick: startEdit,
              variant: "outline",
              className: "rounded-2xl text-xs border-secondary/40 text-foreground hover:bg-secondary/20",
              children: entry ? "✏️ Edit" : "✍️ Write"
            }
          )
        ] }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 bg-muted/40 rounded animate-pulse w-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 bg-muted/40 rounded animate-pulse w-3/4" })
        ] }) : editing ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 bg-secondary/10 rounded-xl p-3 border border-secondary/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: JOURNAL_GIF,
                alt: "Cat typing gif",
                className: "w-12 h-12 rounded-lg object-cover flex-shrink-0",
                onError: handleGifError$1
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground italic", children: "Type away, Aru — this is your safe space! 💜" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              "data-ocid": "journal-textarea",
              value: draft,
              onChange: (e) => setDraft(e.target.value),
              placeholder: "How are you feeling today? What's on your mind? ✨",
              className: "min-h-28 rounded-xl border-secondary/30 bg-background/80 text-sm resize-none focus:border-secondary",
              autoFocus: true
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                "data-ocid": "journal-save-btn",
                onClick: handleSave,
                disabled: upsert.isPending || !draft.trim(),
                className: "cute-button flex-1 text-sm py-2",
                children: upsert.isPending ? "Saving…" : "💾 Save"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                onClick: handleCancel,
                variant: "outline",
                className: "rounded-2xl border-border/40 text-muted-foreground",
                children: "Cancel"
              }
            )
          ] })
        ] }) : preview ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "w-full text-left bg-secondary/10 rounded-xl p-4 border border-secondary/20 cursor-pointer hover:bg-secondary/20 transition-smooth",
            onClick: startEdit,
            "data-ocid": "journal-preview-text",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground leading-relaxed italic", children: [
              '"',
              preview,
              '"'
            ] })
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "w-full flex flex-col items-center gap-3 py-4 text-center cursor-pointer",
            onClick: startEdit,
            "data-ocid": "journal-empty-state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl", children: "✍️" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No entry yet today — write your thoughts! ✍️" })
            ]
          }
        )
      ]
    }
  );
}
function MacroBar({ label, emoji, value, goal, unit, ocid }) {
  const pct = goal > 0 ? Math.min(value / goal * 100, 100) : 0;
  const over = goal > 0 && value > goal;
  const near = !over && pct >= 80;
  const barColor = over ? "bg-destructive" : near ? "bg-pink-200" : "bg-primary";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": ocid, className: "space-y-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-foreground flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: emoji }),
        " ",
        label
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "span",
        {
          className: `text-xs font-bold ${over ? "text-destructive" : "text-muted-foreground"}`,
          children: [
            Math.round(value),
            unit,
            " / ",
            goal,
            unit,
            over && " 🔴"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-muted/40 rounded-full overflow-hidden border border-border/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `h-full rounded-full transition-smooth ${barColor}`,
        style: { width: `${pct}%` }
      }
    ) })
  ] });
}
function MacroBarsWidget({
  foodEntries,
  profile
}) {
  const totalCal = foodEntries.reduce((s, f) => s + f.calories, 0);
  const totalProtein = foodEntries.reduce((s, f) => s + f.proteinG, 0);
  const totalCarbs = foodEntries.reduce((s, f) => s + f.carbsG, 0);
  const totalFat = foodEntries.reduce((s, f) => s + f.fatG, 0);
  const calGoal = (profile == null ? void 0 : profile.dailyCalorieGoal) ?? 0;
  const proteinGoal = (profile == null ? void 0 : profile.dailyProteinGoal) ?? (profile == null ? void 0 : profile.proteinTarget) ?? 0;
  const carbsGoal = (profile == null ? void 0 : profile.carbsGoal) ?? 0;
  const fatGoal = (profile == null ? void 0 : profile.fatGoal) ?? 0;
  const hasGoals = calGoal > 0 || proteinGoal > 0;
  if (!hasGoals) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "card-cute border border-primary/20 flex flex-col items-center gap-3 py-6 text-center",
        "data-ocid": "macros-widget-no-goals",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl", children: "📊" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-base text-foreground", children: "Set your daily goals!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Head to your Profile to set calorie & macro targets 🎯" })
          ] })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "card-cute border border-primary/20 space-y-4",
      "data-ocid": "macros-widget",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold text-base text-foreground flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "📊" }),
          " Today's Macros"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MacroBar,
            {
              label: "Calories",
              emoji: "🔥",
              value: totalCal,
              goal: calGoal,
              unit: " kcal",
              ocid: "macro-bar-calories"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MacroBar,
            {
              label: "Protein",
              emoji: "💪",
              value: totalProtein,
              goal: proteinGoal,
              unit: "g",
              ocid: "macro-bar-protein"
            }
          ),
          carbsGoal > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            MacroBar,
            {
              label: "Carbs",
              emoji: "🌾",
              value: totalCarbs,
              goal: carbsGoal,
              unit: "g",
              ocid: "macro-bar-carbs"
            }
          ),
          fatGoal > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            MacroBar,
            {
              label: "Fat",
              emoji: "🥑",
              value: totalFat,
              goal: fatGoal,
              unit: "g",
              ocid: "macro-bar-fat"
            }
          )
        ] })
      ]
    }
  );
}
const QUOTES = [
  "You're paws-itively unstoppable, Aru! 🐾",
  "Every rep brings Aru closer to her dream body! 🌟",
  "Cats land on their feet, and so does Aru! 💪",
  "Aru is doing amazing — one purr-fect workout at a time! 🐱",
  "You've got this, Aru! Even cats take rest days 😸",
  "Aru's consistency is her superpower 🦸‍♀️🐾",
  "Strong, fierce, and feline-fabulous — that's Aru! 🐈✨",
  "Every small effort counts, Aru. Keep going! 🌸",
  "Aru shows up, and that's already a win! 🏆",
  "The only bad workout is the one Aru didn't do — and she did it! 💃",
  "Aru is building the body she deserves, one step at a time 🐾",
  "Cat energy: nap, pounce, repeat. Aru edition: rest, train, thrive! 😻",
  "Be the kind of strong that surprises you, Aru! 💥",
  "Your future self is sending you love, Aru! 💌🐱",
  "Progress is progress, no matter how small — keep it up, Aru! 🌺",
  "Aru's dedication is giving main character energy! 🎬🐾",
  "You're not just building muscles, Aru — you're building confidence! ✨",
  "Even the mightiest cat started as a tiny kitten. Keep growing, Aru! 🐱",
  "Aru + gym = unstoppable force of nature! 🌪️💪",
  "Today's effort is tomorrow's result, Aru! 🎯",
  "Purr-sistence is key — and Aru has it in spades! 🐾",
  "Aru, you make hard work look cute! 😼💕",
  "Cats don't quit, and neither does Aru! 🐈‍⬛",
  "Every workout is a love letter to your body, Aru! 💌",
  "Sweat today, shine tomorrow, Aru! ✨🌟",
  "Aru is the main character and fitness is her superpower! 🦸‍♀️",
  "Just like a cat always lands on her feet, Aru always comes back stronger! 🐱",
  "Meow means YES — yes to gains, yes to goals, yes to Aru! 😸",
  "Aru's glow-up journey is already beautiful in progress! 🌸",
  "The gym is Aru's kingdom, and she rules it with grace! 👑🐾",
  "Keep going, Aru — the best is absolutely yet to come! 💫",
  "One workout at a time, one day at a time. You've got this, Aru! 🌈"
];
function getDailyQuoteIndex() {
  const today = /* @__PURE__ */ new Date();
  const seed = today.getFullYear() * 1e4 + (today.getMonth() + 1) * 100 + today.getDate();
  return seed % QUOTES.length;
}
function MotivationalQuoteWidget() {
  const [offset, setOffset] = reactExports.useState(0);
  const baseIndex = getDailyQuoteIndex();
  const currentIndex = (baseIndex + offset) % QUOTES.length;
  const quote = QUOTES[currentIndex];
  function nextQuote() {
    setOffset((o) => o + 1);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "motivational-quote-widget",
      className: "rounded-2xl p-6 shadow-warm transition-smooth relative overflow-hidden",
      style: {
        background: "linear-gradient(135deg, oklch(0.78 0.14 340 / 0.85), oklch(0.82 0.11 280 / 0.9))"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-2 right-4 text-5xl opacity-10 pointer-events-none select-none", children: "🐾" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-2 left-3 text-4xl opacity-10 pointer-events-none select-none", children: "🐾" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: "✨" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-base text-foreground", children: "Daily Pep Talk" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("blockquote", { className: "font-display font-bold text-lg sm:text-xl text-foreground leading-snug text-balance", children: [
            '"',
            quote,
            '"'
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium", children: "💕 Just for you, Aru" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                "data-ocid": "next-quote-btn",
                onClick: nextQuote,
                className: "rounded-xl text-xs border-primary/30 text-primary hover:bg-primary/10 h-7 px-3",
                children: "Next quote ✨"
              }
            )
          ] })
        ] })
      ]
    }
  );
}
const ITEMS = [
  {
    key: "proteinHit",
    label: "Hit protein goal",
    description: "95g+ protein today 💪",
    emoji: "🥩"
  },
  {
    key: "vegetablesEaten",
    label: "Ate vegetables",
    description: "25g+ fiber / greens 🥦",
    emoji: "🥗"
  },
  {
    key: "avoidedJunk",
    label: "Avoided junk food",
    description: "No hidden calorie bombs 🚫",
    emoji: "🙅‍♀️"
  }
];
function NutritionChecklistWidget({
  checklist,
  onToggle,
  isPending,
  waterGlasses,
  onWaterChange
}) {
  const completedCount = ITEMS.filter((item) => checklist == null ? void 0 : checklist[item.key]).length + (waterGlasses >= 8 ? 1 : 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "card-cute border border-secondary/30 space-y-3",
      "data-ocid": "nutrition-checklist",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-base text-foreground", children: "✅ Daily Goals" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-bold bg-secondary/20 text-secondary-foreground px-2 py-0.5 rounded-full", children: [
            completedCount,
            "/4 done"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          ITEMS.map((item) => {
            const checked = (checklist == null ? void 0 : checklist[item.key]) ?? false;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                "data-ocid": `checklist-${item.key}`,
                onClick: () => !isPending && onToggle(item.key),
                disabled: isPending,
                className: `w-full flex items-center gap-3 p-3 rounded-xl border transition-smooth text-left ${checked ? "bg-primary/10 border-primary/40" : "bg-muted/30 border-border/40 hover:bg-muted/50"}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: item.emoji }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: `text-sm font-semibold ${checked ? "text-primary line-through" : "text-foreground"}`,
                        children: item.label
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: item.description })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg flex-shrink-0", children: checked ? "✅" : "⬜" })
                ]
              },
              item.key
            );
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 p-3 rounded-xl border border-border/40 bg-muted/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: "💧" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Water glasses" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Goal: 8 glasses" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "water-minus",
                  onClick: () => onWaterChange(Math.max(0, waterGlasses - 1)),
                  className: "w-7 h-7 rounded-full bg-muted border border-border/40 text-foreground font-bold text-sm flex items-center justify-center hover:bg-primary/10 transition-smooth",
                  children: "−"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `font-display font-bold text-base w-5 text-center ${waterGlasses >= 8 ? "text-primary" : "text-foreground"}`,
                  children: waterGlasses
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "water-plus",
                  onClick: () => onWaterChange(Math.min(12, waterGlasses + 1)),
                  className: "w-7 h-7 rounded-full bg-primary/10 border border-primary/30 text-primary font-bold text-sm flex items-center justify-center hover:bg-primary/20 transition-smooth",
                  children: "+"
                }
              )
            ] })
          ] })
        ] })
      ]
    }
  );
}
function daysBetween(a, b) {
  return Math.round(
    (new Date(b).getTime() - new Date(a).getTime()) / (1e3 * 60 * 60 * 24)
  );
}
function avgCycleLength$1(entries) {
  if (entries.length < 2) return 28;
  const gaps = [];
  for (let i = 0; i < entries.length - 1; i++) {
    gaps.push(daysBetween(entries[i + 1].startDate, entries[i].startDate));
  }
  return Math.round(gaps.reduce((s, g) => s + g, 0) / gaps.length);
}
function PeriodWidget() {
  const { data: entries = [], isLoading } = usePeriodEntries();
  const sorted = [...entries].sort(
    (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
  );
  const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-cute border border-secondary/30 space-y-3 animate-pulse", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-5 bg-muted/40 rounded w-2/3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 bg-muted/40 rounded w-1/2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5 mt-2", children: Array.from({ length: 6 }, (_, i) => `dot-${i}`).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-6 rounded-full bg-muted/40" }, k)) })
    ] });
  }
  if (sorted.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "card-cute border border-secondary/30 flex flex-col items-center justify-center gap-3 py-4 text-center",
        "data-ocid": "period-widget-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl", children: "🌸" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-base text-foreground", children: "Track your cycle!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Start tracking your period to see predictions here 🌸" })
          ] })
        ]
      }
    );
  }
  const last = sorted[0];
  const daysSinceLast = daysBetween(last.startDate, today);
  const cycle = avgCycleLength$1(sorted.slice(0, 3));
  const daysUntilNext = Math.max(0, cycle - daysSinceLast);
  const sixMonthsAgo = /* @__PURE__ */ new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
  const recentEntries = sorted.filter(
    (e) => new Date(e.startDate) >= sixMonthsAgo
  );
  const buckets = [];
  for (let i = 5; i >= 0; i--) {
    const d = /* @__PURE__ */ new Date();
    d.setMonth(d.getMonth() - i);
    const monthKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const label = d.toLocaleDateString("en-US", { month: "short" });
    const hasPeriod = recentEntries.some(
      (e) => e.startDate.startsWith(monthKey)
    );
    buckets.push({ label, hasPeriod });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "card-cute border border-secondary/30 space-y-4",
      "data-ocid": "period-widget",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold text-base text-foreground flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "🌸" }),
          " Cycle Tracker"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-secondary/20 rounded-xl p-3 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-display font-bold text-foreground", children: daysSinceLast }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 leading-tight", children: "days since last period" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary/10 rounded-xl p-3 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-2xl font-display font-bold text-foreground", children: [
              "~",
              daysUntilNext
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 leading-tight", children: "days until next" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-2 font-semibold uppercase tracking-wide", children: "Last 6 months" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 justify-between", children: buckets.map(({ label, hasPeriod }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `w-5 h-5 rounded-full border-2 transition-smooth ${hasPeriod ? "bg-primary border-primary shadow-warm" : "bg-muted/40 border-border/40"}`,
                "aria-label": hasPeriod ? `Period in ${label}` : `No period in ${label}`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: label })
          ] }, label)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground italic", children: [
          "Avg cycle: ",
          cycle,
          " days · based on ",
          Math.min(sorted.length, 3),
          " entr",
          Math.min(sorted.length, 3) === 1 ? "y" : "ies"
        ] })
      ]
    }
  );
}
const PHASES = {
  heavy: {
    name: "Heavy Flow Days",
    emoji: "💕",
    description: "Be extra gentle with yourself — light movement and rest are your best friends right now.",
    tone: "border-primary/20 bg-primary/5",
    categories: ["Light Activity"]
  },
  tapering: {
    name: "Tapering Flow",
    emoji: "🌸",
    description: "Feeling a bit better? Light movement is great — listen to your body and ease back in.",
    tone: "border-secondary/20 bg-secondary/10",
    categories: ["Light Activity", "Cardio"]
  },
  follicular: {
    name: "Follicular Phase",
    emoji: "💪",
    description: "High energy phase! Your body is primed for intense workouts — crush it, Aru!",
    tone: "border-primary/30 bg-primary/10",
    categories: ["Upper Body", "Lower Body"]
  },
  ovulation: {
    name: "Peak Strength Phase",
    emoji: "🏋️",
    description: "Peak strength! You can lift heavier and push harder — this is your power window!",
    tone: "border-secondary/30 bg-secondary/20",
    categories: ["Upper Body", "Lower Body", "Cardio"]
  },
  luteal: {
    name: "PMS Phase",
    emoji: "🌙",
    description: "Energy may dip — yoga, walking, and light activity help with mood and comfort.",
    tone: "border-secondary/20 bg-secondary/10",
    categories: ["Light Activity", "Cardio"]
  }
};
function getCyclePhaseKey(cycleDay) {
  if (cycleDay >= 1 && cycleDay <= 3) return "heavy";
  if (cycleDay >= 4 && cycleDay <= 7) return "tapering";
  if (cycleDay >= 8 && cycleDay <= 14) return "follicular";
  if (cycleDay >= 15 && cycleDay <= 21) return "ovulation";
  return "luteal";
}
function avgCycleLength(entries) {
  if (entries.length < 2) return 28;
  const gaps = [];
  for (let i = 0; i < entries.length - 1; i++) {
    const diff = (new Date(entries[i].startDate).getTime() - new Date(entries[i + 1].startDate).getTime()) / (1e3 * 60 * 60 * 24);
    gaps.push(Math.round(diff));
  }
  return Math.round(gaps.reduce((s, g) => s + g, 0) / gaps.length);
}
function PeriodWorkoutSuggestions() {
  const { data: entries = [], isLoading } = usePeriodEntries();
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-cute border border-primary/20 animate-pulse space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-5 bg-muted/40 rounded w-3/4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 bg-muted/40 rounded w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2 mt-2", children: [1, 2, 3].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 bg-muted/40 rounded-xl" }, k)) })
    ] });
  }
  if (entries.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "period-suggestions-empty",
        className: "card-cute border border-primary/20 flex flex-col items-center text-center gap-3 py-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl", children: "🌸" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-sm text-foreground", children: "Period-Aware Workout Suggestions" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Log your period to get personalized workout recommendations for each phase of your cycle" })
          ] })
        ]
      }
    );
  }
  const sorted = [...entries].sort(
    (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
  );
  const lastPeriod = sorted[0];
  const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  const daysSinceLast = Math.round(
    (new Date(today).getTime() - new Date(lastPeriod.startDate).getTime()) / (1e3 * 60 * 60 * 24)
  );
  const cycleLength = avgCycleLength(sorted.slice(0, 3));
  const cycleDay = daysSinceLast % cycleLength + 1;
  const phaseKey = getCyclePhaseKey(cycleDay);
  const phase = PHASES[phaseKey];
  const pool = EXERCISES.filter((e) => phase.categories.includes(e.category));
  const dayNum = (/* @__PURE__ */ new Date()).getDate();
  const suggested = pool.slice(0).sort((a, b) => {
    const ai = (a.id.charCodeAt(0) + dayNum) % 100;
    const bi = (b.id.charCodeAt(0) + dayNum) % 100;
    return ai - bi;
  }).slice(0, 3);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "period-workout-suggestions",
      className: `card-cute border ${phase.tone} space-y-4`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl mt-0.5", children: phase.emoji }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-sm text-foreground", children: [
              phase.name,
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-2 text-xs font-body text-muted-foreground font-normal", children: [
                "(Cycle day ",
                cycleDay,
                ")"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 leading-relaxed", children: phase.description })
          ] })
        ] }),
        suggested.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Suggested today" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-2", children: suggested.map((ex) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": `suggestion-${ex.id}`,
              className: "flex items-center gap-2 rounded-xl bg-card border border-border/20 px-3 py-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: ex.emoji }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground truncate", children: ex.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                    ex.sets,
                    "×",
                    ex.reps
                  ] })
                ] })
              ]
            },
            ex.id
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground italic", children: [
          "💕 Based on cycle day ",
          cycleDay,
          " of ~",
          cycleLength,
          "-day cycle"
        ] })
      ]
    }
  );
}
function Backdrop({ onClose }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "absolute inset-0 bg-foreground/20 backdrop-blur-sm",
      role: "presentation",
      "aria-hidden": "true",
      onClick: onClose,
      onKeyDown: (e) => {
        if (e.key === "Enter" || e.key === " ") onClose();
      }
    }
  );
}
function WeightLogModal({
  open,
  onClose,
  onSubmit,
  isLoading
}) {
  const [weight, setWeight] = reactExports.useState("");
  const [note, setNote] = reactExports.useState("");
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!open) return;
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  async function handleSubmit(e) {
    e.preventDefault();
    if (!weight) return;
    await onSubmit(Number(weight), note);
    setWeight("");
    setNote("");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "dialog",
    {
      "aria-label": "Log Weight",
      className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-transparent border-0 w-screen h-screen max-w-none max-h-none",
      open: true,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Backdrop, { onClose }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            ref,
            className: "relative bg-card rounded-3xl p-6 shadow-soft border border-primary/20 w-full max-w-sm",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: onClose,
                  className: "absolute top-4 right-4 w-8 h-8 rounded-full bg-muted/60 flex items-center justify-center text-muted-foreground hover:bg-muted transition-smooth",
                  "aria-label": "Close dialog",
                  children: "✕"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground mb-1", children: "⚖️ Log Weight" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-5", children: "How much do you weigh today, babe? 🌸" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "weight-kg",
                      className: "text-xs font-semibold text-muted-foreground block mb-1",
                      children: "Weight (kg) *"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "weight-kg",
                      "data-ocid": "weight-input",
                      type: "number",
                      step: "0.1",
                      min: 20,
                      max: 300,
                      placeholder: "e.g. 62.5",
                      value: weight,
                      onChange: (e) => setWeight(e.target.value),
                      className: "rounded-xl border-input",
                      required: true,
                      autoFocus: true
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "weight-note",
                      className: "text-xs font-semibold text-muted-foreground block mb-1",
                      children: "Notes (optional)"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "weight-note",
                      "data-ocid": "weight-note-input",
                      placeholder: "e.g. After morning workout",
                      value: note,
                      onChange: (e) => setNote(e.target.value),
                      className: "rounded-xl border-input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      variant: "outline",
                      className: "flex-1 rounded-xl",
                      onClick: onClose,
                      children: "Cancel"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "submit",
                      "data-ocid": "weight-submit-btn",
                      className: "flex-1 cute-button",
                      disabled: isLoading || !weight,
                      children: isLoading ? "Saving... 🐾" : "Save! ⚖️"
                    }
                  )
                ] })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function FoodLogModal({
  open,
  onClose,
  onSubmit,
  isLoading,
  today
}) {
  const [form, setForm] = reactExports.useState({
    name: "",
    calories: "",
    proteinG: "",
    carbsG: "",
    fatG: "",
    mealType: "lunch"
  });
  reactExports.useEffect(() => {
    if (!open) return;
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.calories) return;
    await onSubmit({
      date: today,
      name: form.name,
      calories: Number(form.calories),
      proteinG: Number(form.proteinG) || 0,
      carbsG: Number(form.carbsG) || 0,
      fatG: Number(form.fatG) || 0,
      mealType: form.mealType
    });
    setForm({
      name: "",
      calories: "",
      proteinG: "",
      carbsG: "",
      fatG: "",
      mealType: "lunch"
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "dialog",
    {
      "aria-label": "Log Food",
      className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-transparent border-0 w-screen h-screen max-w-none max-h-none",
      open: true,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Backdrop, { onClose }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative bg-card rounded-3xl p-6 shadow-soft border border-primary/20 w-full max-w-sm max-h-[90vh] overflow-y-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onClose,
              className: "absolute top-4 right-4 w-8 h-8 rounded-full bg-muted/60 flex items-center justify-center text-muted-foreground hover:bg-muted transition-smooth",
              "aria-label": "Close dialog",
              children: "✕"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground mb-1", children: "🍎 Log Food" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-5", children: "What did you eat, cutie? 🌸" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "modal-food-name",
                  className: "text-xs font-semibold text-muted-foreground block mb-1",
                  children: "Food name *"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "modal-food-name",
                  "data-ocid": "modal-food-name-input",
                  placeholder: "e.g. Grilled chicken + rice",
                  value: form.name,
                  onChange: (e) => setForm((f) => ({ ...f, name: e.target.value })),
                  className: "rounded-xl border-input",
                  required: true,
                  autoFocus: true
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "modal-cal",
                    className: "text-xs font-semibold text-muted-foreground block mb-1",
                    children: "Calories *"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "modal-cal",
                    "data-ocid": "modal-food-calories-input",
                    type: "number",
                    placeholder: "350",
                    value: form.calories,
                    onChange: (e) => setForm((f) => ({ ...f, calories: e.target.value })),
                    className: "rounded-xl border-input",
                    required: true,
                    min: 0
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "modal-protein",
                    className: "text-xs font-semibold text-muted-foreground block mb-1",
                    children: "Protein (g)"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "modal-protein",
                    type: "number",
                    placeholder: "30",
                    value: form.proteinG,
                    onChange: (e) => setForm((f) => ({ ...f, proteinG: e.target.value })),
                    className: "rounded-xl border-input",
                    min: 0
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "modal-carbs",
                    className: "text-xs font-semibold text-muted-foreground block mb-1",
                    children: "Carbs (g)"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "modal-carbs",
                    type: "number",
                    placeholder: "45",
                    value: form.carbsG,
                    onChange: (e) => setForm((f) => ({ ...f, carbsG: e.target.value })),
                    className: "rounded-xl border-input",
                    min: 0
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "modal-fat",
                    className: "text-xs font-semibold text-muted-foreground block mb-1",
                    children: "Fat (g)"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "modal-fat",
                    type: "number",
                    placeholder: "10",
                    value: form.fatG,
                    onChange: (e) => setForm((f) => ({ ...f, fatG: e.target.value })),
                    className: "rounded-xl border-input",
                    min: 0
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-semibold text-muted-foreground block mb-1", children: "Meal time" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "select",
                {
                  "data-ocid": "modal-meal-type",
                  value: form.mealType,
                  onChange: (e) => setForm((f) => ({
                    ...f,
                    mealType: e.target.value
                  })),
                  className: "w-full h-9 px-3 rounded-xl border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "breakfast", children: "🌅 Breakfast" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "lunch", children: "☀️ Lunch" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "dinner", children: "🌙 Dinner" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "snack", children: "🍎 Snack" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  className: "flex-1 rounded-xl",
                  onClick: onClose,
                  children: "Cancel"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "submit",
                  "data-ocid": "modal-food-submit-btn",
                  className: "flex-1 cute-button",
                  disabled: isLoading || !form.name || !form.calories,
                  children: isLoading ? "Saving... 🐾" : "Log it! 🍎"
                }
              )
            ] })
          ] })
        ] })
      ]
    }
  );
}
const messages = [
  { min: 0, max: 0, text: "Start your streak today! 🌱", emoji: "🐾" },
  { min: 1, max: 2, text: "Great start, keep going! 🌸", emoji: "🔥" },
  { min: 3, max: 6, text: "You're on fire, Aru! 🔥", emoji: "🔥" },
  { min: 7, max: 13, text: "One whole week! Purr-fect! 🐱", emoji: "⭐" },
  { min: 14, max: 29, text: "Two weeks strong! You legend! 👑", emoji: "💫" },
  { min: 30, max: 999, text: "Unstoppable queen energy! 🏆", emoji: "🏆" }
];
function getMessage(streak) {
  return messages.find((m) => streak >= m.min && streak <= m.max) ?? messages[0];
}
function StreakWidget({ streak }) {
  const msg = getMessage(streak);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "card-cute border border-primary/30 bg-card flex items-center gap-5",
      "data-ocid": "streak-widget",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl gradient-accent flex items-center justify-center shadow-soft", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl", "aria-hidden": "true", children: msg.emoji }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -bottom-1 -right-1 bg-background border-2 border-primary/30 rounded-full text-xs px-1.5 py-0.5 font-display font-bold text-primary shadow-subtle", children: "🐾" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-2xl text-foreground leading-none", children: [
            streak,
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-body font-medium text-base text-muted-foreground", children: [
              "day",
              streak === 1 ? "" : "s"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body text-muted-foreground mt-0.5", children: "Tracking streak" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-primary mt-1", children: msg.text })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "hidden sm:flex flex-col gap-1 opacity-30 text-primary",
            "aria-hidden": "true",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: "🐾" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs ml-2", children: "🐾" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: "🐾" })
            ]
          }
        )
      ]
    }
  );
}
const HYDRATION_GIF = "https://media.giphy.com/media/vFKqnCdLPNOKc/giphy.gif";
const FALLBACK_GIF = "https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif";
function handleGifError(e) {
  var _a;
  const img = e.currentTarget;
  if (img.src !== FALLBACK_GIF) {
    img.src = FALLBACK_GIF;
  } else {
    img.style.display = "none";
    const fallback = document.createElement("div");
    fallback.className = "flex items-center justify-center text-4xl w-full h-full";
    fallback.textContent = "🐱";
    (_a = img.parentNode) == null ? void 0 : _a.insertBefore(fallback, img);
  }
}
function WaterWidget({ today, waterGoal = 8 }) {
  const { data: waterEntry, isLoading } = useWaterEntryByDate(today);
  const addWater = useAddWaterEntry();
  const updateWater = useUpdateWaterEntry();
  const glasses = (waterEntry == null ? void 0 : waterEntry.glasses) ?? 0;
  const goal = waterGoal;
  const isGoalMet = glasses >= goal;
  async function handleAddGlass() {
    try {
      if (waterEntry) {
        await updateWater.mutateAsync({
          id: waterEntry.id,
          glasses: glasses + 1,
          date: today
        });
      } else {
        await addWater.mutateAsync({ date: today, glasses: 1 });
      }
      ue.success("Sip sip! 💧 Staying hydrated!");
    } catch {
      ue.error("Couldn't log water — try again!");
    }
  }
  const isPending = addWater.isPending || updateWater.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "card-cute border border-primary/20 space-y-4",
      "data-ocid": "water-widget",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold text-base text-foreground flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "💧" }),
            " Water Intake"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs bg-primary/10 text-primary px-2.5 py-1 rounded-full font-semibold border border-primary/20", children: [
            glasses,
            " / ",
            goal,
            " glasses"
          ] })
        ] }),
        isGoalMet ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2 py-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: HYDRATION_GIF,
              alt: "Hydration queen cat gif",
              className: "w-20 h-20 rounded-xl object-cover shadow-subtle",
              onError: handleGifError
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-primary text-center", children: "Hydration queen! 👸 Goal crushed!" })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex flex-wrap gap-1.5",
            "aria-label": "Water glasses tracker",
            children: Array.from({ length: goal }, (_, i) => `glass-${i}`).map(
              (key, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `text-xl transition-smooth ${i < glasses ? "opacity-100" : "opacity-25"}`,
                  "aria-label": i < glasses ? "glass filled" : "glass empty",
                  children: "💧"
                },
                key
              )
            )
          }
        ),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-9 bg-muted/40 rounded-2xl animate-pulse" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            "data-ocid": "add-water-glass-btn",
            onClick: handleAddGlass,
            disabled: isPending,
            className: "cute-button w-full text-sm py-2",
            children: isPending ? "Logging…" : isGoalMet ? "🐾 Log another glass" : "+ Glass"
          }
        )
      ]
    }
  );
}
const WORKOUT_PLAN = {
  0: {
    day: "Sunday",
    label: "Active Rest / Stretching",
    emoji: "🧘‍♀️",
    exercises: [
      "Full body stretch (10 min)",
      "Hip flexor stretch",
      "Cat-cow stretch",
      "Child's pose",
      "Light walk (20 min)"
    ]
  },
  1: {
    day: "Monday",
    label: "Leg Day 🦵",
    emoji: "🏋️‍♀️",
    exercises: [
      "Squats — 4×12",
      "Romanian Deadlifts — 3×12",
      "Leg Press — 3×15",
      "Walking Lunges — 3×12 each",
      "Calf Raises — 4×20"
    ]
  },
  2: {
    day: "Tuesday",
    label: "Upper Body Push 💪",
    emoji: "💪",
    exercises: [
      "Dumbbell Shoulder Press — 3×12",
      "Chest Press — 3×12",
      "Lateral Raises — 3×15",
      "Tricep Dips — 3×12",
      "Push-ups — 3×max"
    ]
  },
  3: {
    day: "Wednesday",
    label: "Fun Cardio Day 🎉",
    emoji: "🏃‍♀️",
    exercises: [
      "Level Up Walk (30 min)",
      "Interval sprint x6",
      "Jump rope (5 min)",
      "Bicycle crunches — 3×20",
      "Plank hold — 3×45s"
    ]
  },
  4: {
    day: "Thursday",
    label: "Back & Biceps 🏋️",
    emoji: "🏋️‍♀️",
    exercises: [
      "Lat Pulldowns — 3×12",
      "Seated Cable Rows — 3×12",
      "Dumbbell Curls — 3×12",
      "Face Pulls — 3×15",
      "Hammer Curls — 3×12"
    ]
  },
  5: {
    day: "Friday",
    label: "Full Body Blast 🔥",
    emoji: "🔥",
    exercises: [
      "Deadlifts — 3×10",
      "Goblet Squats — 3×15",
      "Kettlebell Swings — 3×15",
      "Burpees — 3×10",
      "Mountain Climbers — 3×20"
    ]
  },
  6: {
    day: "Saturday",
    label: "Core & Stretching ✨",
    emoji: "✨",
    exercises: [
      "Plank — 3×60s",
      "Russian Twists — 3×20",
      "Leg Raises — 3×15",
      "Dead Bug — 3×12",
      "Full body yoga (15 min)"
    ]
  }
};
function WorkoutChecklist({
  workoutEntries,
  onLogExercise,
  isLogging
}) {
  const dayOfWeek = (/* @__PURE__ */ new Date()).getDay();
  const schedule = WORKOUT_PLAN[dayOfWeek];
  const loggedNames = new Set(workoutEntries.map((e) => e.exerciseName));
  const completedCount = schedule.exercises.filter(
    (ex) => loggedNames.has(ex)
  ).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "card-cute border border-secondary/30 space-y-3",
      "data-ocid": "workout-checklist",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-semibold text-base text-foreground flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: schedule.emoji }),
              " Today's Workout"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
              schedule.day,
              " — ",
              schedule.label
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-bold bg-secondary/20 text-secondary-foreground px-2 py-0.5 rounded-full flex-shrink-0", children: [
            completedCount,
            "/",
            schedule.exercises.length
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-2 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-full rounded-full bg-secondary transition-all duration-500",
            style: {
              width: `${completedCount / schedule.exercises.length * 100}%`
            }
          }
        ) }),
        completedCount === schedule.exercises.length && completedCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center py-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-primary", children: "🎉 Workout complete! You're amazing, Aru!" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: schedule.exercises.map((ex) => {
          const done = loggedNames.has(ex);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              "data-ocid": `exercise-${ex.replace(/\s+/g, "-").toLowerCase()}`,
              onClick: () => !done && !isLogging && onLogExercise(ex),
              disabled: done || isLogging,
              className: `w-full flex items-center gap-3 p-3 rounded-xl border text-left transition-smooth ${done ? "bg-primary/10 border-primary/30 opacity-80" : "bg-muted/30 border-border/40 hover:bg-primary/5 hover:border-primary/20 cursor-pointer"}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base flex-shrink-0", children: done ? "✅" : "⬜" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `text-sm font-body flex-1 min-w-0 ${done ? "text-muted-foreground line-through" : "text-foreground font-medium"}`,
                    children: ex
                  }
                ),
                !done && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-primary font-semibold flex-shrink-0", children: "Tap to log" })
              ]
            },
            ex
          );
        }) })
      ]
    }
  );
}
const WEEKDAYS = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday"
];
function getTodayWeekday() {
  return WEEKDAYS[(/* @__PURE__ */ new Date()).getDay()];
}
function WorkoutPlanWidget() {
  const { data: activePlan, isLoading } = useGetActiveWorkoutPlan();
  const todayWeekday = getTodayWeekday();
  const todayDay = activePlan == null ? void 0 : activePlan.days.find(
    (d) => d.weekday.toLowerCase() === todayWeekday
  );
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-cute border border-secondary/30 animate-pulse", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 bg-muted/60 rounded-full w-1/3 mb-3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-muted/40 rounded-full w-2/3" })
    ] });
  }
  if (!activePlan) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "workout-plan-widget-empty",
        className: "card-cute border border-border/30 flex items-center gap-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl", children: "🗓️" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-base text-foreground", children: "No workout plan active 🐾" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
              "Build a purrfect plan in",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-semibold", children: "Logs → Workout Plans" }),
              " ",
              "and activate it! 🐱"
            ] })
          ] })
        ]
      }
    );
  }
  const capitalDay = todayWeekday.charAt(0).toUpperCase() + todayWeekday.slice(1);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "workout-plan-widget",
      className: "card-cute border border-primary/20 space-y-4",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-start justify-between gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: "🗓️" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-base text-foreground truncate", children: activePlan.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs bg-primary/15 text-primary font-semibold px-2 py-0.5 rounded-full border border-primary/20 flex-shrink-0", children: "Active 🌸" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground ml-7", children: [
            "Today:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: capitalDay })
          ] })
        ] }) }),
        todayDay && todayDay.exercises.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Today's exercises 💪" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: todayDay.exercises.map((ex, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": `workout-plan-exercise-${i}`,
              className: "flex items-center justify-between bg-muted/30 rounded-xl px-3 py-2 border border-border/20",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground truncate", children: [
                    "🐾 ",
                    ex.exerciseName
                  ] }),
                  ex.notes && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: ex.notes })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-primary font-bold ml-3 flex-shrink-0 text-right", children: [
                  ex.sets,
                  "×",
                  ex.reps,
                  ex.durationMinutes ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "block text-muted-foreground font-normal", children: [
                    ex.durationMinutes,
                    "min"
                  ] }) : null
                ] })
              ]
            },
            `${ex.exerciseId}-${ex.exerciseName}-${i}`
          )) })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted/20 rounded-xl px-4 py-3 text-center border border-border/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "🛋️ Rest day today — you've earned it, Aru!" }) })
      ]
    }
  );
}
function todayISO() {
  return (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
}
function getGreeting() {
  const h = (/* @__PURE__ */ new Date()).getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}
function WeightWidget({ weightHistory }) {
  if (weightHistory.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-cute border border-border/30 flex items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl", children: "⚖️" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-base text-foreground", children: "No weight logged yet" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Log your weight to track progress! 🌸" })
      ] })
    ] });
  }
  const latest = weightHistory[weightHistory.length - 1];
  const prev = weightHistory.length > 1 ? weightHistory[weightHistory.length - 2] : null;
  const diff = prev ? latest.weightKg - prev.weightKg : null;
  const trend = diff === null ? null : diff < -0.1 ? "down" : diff > 0.1 ? "up" : "same";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "card-cute border border-border/30 flex items-center gap-4",
      "data-ocid": "weight-widget",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-secondary/20 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: "⚖️" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-semibold uppercase tracking-wide", children: "Current Weight" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-2xl text-foreground", children: [
              latest.weightKg,
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-body text-muted-foreground font-normal ml-1", children: "kg" })
            ] }),
            trend && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: `text-sm font-bold pb-0.5 ${trend === "down" ? "text-emerald-600" : trend === "up" ? "text-destructive" : "text-muted-foreground"}`,
                children: [
                  trend === "down" ? "↓" : trend === "up" ? "↑" : "→",
                  diff !== null && ` ${Math.abs(diff).toFixed(1)}kg`
                ]
              }
            )
          ] }),
          prev && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: trend === "down" ? "Down from last log! 🎉" : trend === "up" ? "Up slightly — keep going! 💪" : "Holding steady! 🌸" })
        ] })
      ]
    }
  );
}
function DashboardPage() {
  const today = todayISO();
  const [weightModalOpen, setWeightModalOpen] = reactExports.useState(false);
  const [foodModalOpen, setFoodModalOpen] = reactExports.useState(false);
  const { data: profile } = useProfile();
  const { data: streak = 0 } = useStreak();
  const { data: foodEntries = [] } = useFoodEntriesByDate(today);
  const { data: workoutEntries = [] } = useWorkoutEntriesByDate(today);
  const { data: checklist } = useNutritionChecklist(today);
  const { data: weightHistory = [] } = useWeightLast30Days();
  const { data: sleepToday } = useSleepEntryByDate(today);
  const { data: activityToday } = useActivityEntryByDate(today);
  const addFood = useAddFoodEntry();
  const addWorkout = useAddWorkoutEntry();
  const addWeight = useAddWeightEntry();
  const upsertChecklist = useUpsertNutritionChecklist();
  const totalCalories = foodEntries.reduce((s, f) => s + f.calories, 0);
  const totalProtein = foodEntries.reduce((s, f) => s + f.proteinG, 0);
  const totalCarbs = foodEntries.reduce((s, f) => s + f.carbsG, 0);
  const totalFat = foodEntries.reduce((s, f) => s + f.fatG, 0);
  const calorieGoal = (profile == null ? void 0 : profile.dailyCalorieGoal) ?? 1400;
  const proteinGoal = (profile == null ? void 0 : profile.dailyProteinGoal) ?? 95;
  const waterGlasses = (checklist == null ? void 0 : checklist.waterGlasses) ?? 0;
  const todaySteps = (activityToday == null ? void 0 : activityToday.steps) ?? 0;
  const sleepHours = sleepToday == null ? void 0 : sleepToday.hoursSlept;
  const dateLabel = (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  });
  async function handleLogWeight(weight, note) {
    try {
      await addWeight.mutateAsync({ date: today, weightKg: weight, note });
      ue.success("Weight logged! You're doing amazing! 💪");
      setWeightModalOpen(false);
    } catch {
      ue.error("Couldn't save — please try again!");
    }
  }
  async function handleLogFood(entry) {
    try {
      await addFood.mutateAsync(entry);
      ue.success("Food logged! Tracking like a pro! 🍎");
      setFoodModalOpen(false);
    } catch {
      ue.error("Couldn't save — please try again!");
    }
  }
  async function handleLogExercise(exerciseName) {
    try {
      await addWorkout.mutateAsync({
        date: today,
        exerciseName,
        durationMinutes: 0,
        completed: true
      });
      ue.success(`${exerciseName} done! Paw-some work! 🐾`);
    } catch {
      ue.error("Couldn't save — please try again!");
    }
  }
  async function handleToggleChecklist(key) {
    const current = checklist ?? {
      id: today,
      date: today,
      waterGlasses,
      proteinHit: false,
      vegetablesEaten: false,
      avoidedJunk: false,
      mood: 3
    };
    try {
      await upsertChecklist.mutateAsync({ ...current, [key]: !current[key] });
    } catch {
      ue.error("Couldn't update checklist!");
    }
  }
  async function handleWaterChange(glasses) {
    const current = checklist ?? {
      id: today,
      date: today,
      waterGlasses: 0,
      proteinHit: false,
      vegetablesEaten: false,
      avoidedJunk: false,
      mood: 3
    };
    try {
      await upsertChecklist.mutateAsync({ ...current, waterGlasses: glasses });
    } catch {
      ue.error("Couldn't update water intake!");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card-cute border border-primary/20 bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CatDecor, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-2xl sm:text-3xl text-foreground", children: [
            getGreeting(),
            ", Aru! 🌸"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body", children: dateLabel }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-primary mt-1", children: "Every day you show up is a win! You've got this! 🐾✨" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            "data-ocid": "open-weight-modal-btn",
            onClick: () => setWeightModalOpen(true),
            variant: "outline",
            className: "rounded-2xl text-xs border-primary/30 text-primary hover:bg-primary/10",
            children: "⚖️ Log Weight"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            "data-ocid": "open-food-modal-btn",
            onClick: () => setFoodModalOpen(true),
            className: "cute-button text-xs py-2 px-4",
            children: "🍎 Log Food"
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(MotivationalQuoteWidget, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(StreakWidget, { streak }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(WeightWidget, { weightHistory }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      CalorieBar,
      {
        calories: totalCalories,
        calorieGoal,
        proteinG: totalProtein,
        proteinGoal,
        carbsG: totalCarbs,
        fatG: totalFat
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "sleep-quick-view",
          className: "card-cute border border-secondary/30 flex items-center gap-3",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl", children: "😴" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-semibold uppercase tracking-wide", children: "Sleep" }),
              sleepHours !== void 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-lg text-foreground", children: [
                  sleepHours,
                  "h"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: `text-xs font-medium ${sleepHours < 7 ? "text-destructive" : "text-emerald-600"}`,
                    children: sleepHours < 7 ? "Get some rest! 🌙" : "Great sleep! ✨"
                  }
                )
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Not logged 🌙" })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "activity-quick-view",
          className: "card-cute border border-primary/20 flex items-center gap-3",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl", children: "🐾" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-semibold uppercase tracking-wide", children: "Steps" }),
              todaySteps > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-lg text-foreground", children: todaySteps.toLocaleString() }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: `text-xs font-medium ${todaySteps >= 6e3 ? "text-emerald-600" : "text-muted-foreground"}`,
                    children: todaySteps >= 6e3 ? "Goal reached! 🎉" : "Keep walking! 🚶‍♀️"
                  }
                )
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Not logged 🚶‍♀️" })
            ] })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        WorkoutChecklist,
        {
          workoutEntries,
          onLogExercise: handleLogExercise,
          isLogging: addWorkout.isPending
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        NutritionChecklistWidget,
        {
          checklist,
          onToggle: handleToggleChecklist,
          isPending: upsertChecklist.isPending,
          waterGlasses,
          onWaterChange: handleWaterChange
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(WorkoutReminderWidget, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(HydrationReminderWidget, {})
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(WorkoutPlanWidget, {}),
    foodEntries.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-cute border border-border/30 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-base text-foreground", children: "🍽️ Today's Food Log" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs bg-muted/60 text-muted-foreground px-2 py-0.5 rounded-full", children: [
          foodEntries.length,
          " item",
          foodEntries.length !== 1 ? "s" : ""
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: foodEntries.map((entry) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": `food-log-row-${entry.id}`,
          className: "flex items-center justify-between bg-muted/30 rounded-xl px-3 py-2.5 border border-border/20",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground truncate", children: entry.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground capitalize", children: [
                entry.mealType,
                " · P: ",
                entry.proteinG,
                "g · C: ",
                entry.carbsG,
                "g · F: ",
                entry.fatG,
                "g"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-bold text-primary ml-3 flex-shrink-0", children: [
              entry.calories,
              " kcal"
            ] })
          ]
        },
        entry.id
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-cute border border-primary/20 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CatMeme, { size: "lg" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-xl text-foreground mb-1", children: "Aru is a FITNESS QUEEN! 👑" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body", children: "Every workout, every logged meal, every glass of water — it all adds up. Your future self is cheering you on! 🐾💪" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-center sm:justify-start gap-2 mt-3", children: [
          "Strong 💪",
          "Beautiful 🌸",
          "Unstoppable 🔥",
          "Cat-approved 🐱"
        ].map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "text-xs bg-primary/10 text-primary px-2.5 py-1 rounded-full font-semibold border border-primary/20",
            children: tag
          },
          tag
        )) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(WaterWidget, { today, waterGoal: (profile == null ? void 0 : profile.waterGoal) ?? 8 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(PeriodWidget, {})
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PeriodWorkoutSuggestions, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(MacroBarsWidget, { foodEntries, profile: profile ?? null }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AchievementsWidget, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(JournalPreviewWidget, { today }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      WeightLogModal,
      {
        open: weightModalOpen,
        onClose: () => setWeightModalOpen(false),
        onSubmit: handleLogWeight,
        isLoading: addWeight.isPending
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      FoodLogModal,
      {
        open: foodModalOpen,
        onClose: () => setFoodModalOpen(false),
        onSubmit: handleLogFood,
        isLoading: addFood.isPending,
        today
      }
    )
  ] });
}
export {
  DashboardPage
};
