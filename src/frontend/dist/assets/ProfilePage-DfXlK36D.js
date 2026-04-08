import { j as jsxRuntimeExports, B as Button, i as useAuth, r as reactExports, C as CatMeme, b as CatDecor } from "./index-87u-OYOo.js";
import { I as Input } from "./input-CZjH4FCy.js";
import { L as Label, i as useProfile, j as useStreak, a8 as useUpsertProfile, S as Skeleton, c as ue } from "./index-ChmEJdS1.js";
import { W as WorkoutReminderWidget } from "./WorkoutReminderWidget-D5lNui1L.js";
function GoalItem({ emoji, label, value, subtext }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 p-3 bg-background/60 rounded-2xl border border-primary/10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl flex-shrink-0", children: emoji }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-sm leading-tight", children: value }),
      subtext && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary/70 font-body mt-0.5", children: subtext })
    ] })
  ] });
}
function GoalsSummaryCard({ profile }) {
  const weightDiff = profile.currentWeightKg - profile.goalWeightKg;
  const weightStatus = weightDiff > 0 ? `${weightDiff.toFixed(1)} kg to go!` : weightDiff < 0 ? `+${Math.abs(weightDiff).toFixed(1)} kg to gain!` : "Goal reached! 🎉";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "goals-summary-card",
      className: "card-cute border border-primary/20 shadow-warm",
      style: {
        background: "linear-gradient(135deg, oklch(0.96 0.05 340 / 0.8), oklch(0.94 0.06 280 / 0.6))"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: "🎯" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-lg", children: "Your Goals" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-lg", children: "🌸" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            GoalItem,
            {
              emoji: "⚖️",
              label: "Goal weight",
              value: `${profile.goalWeightKg} kg`,
              subtext: weightStatus
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            GoalItem,
            {
              emoji: "🔥",
              label: "Daily calories",
              value: `${profile.dailyCalorieGoal} kcal`,
              subtext: "Target intake"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            GoalItem,
            {
              emoji: "💪",
              label: "Protein goal",
              value: `${profile.dailyProteinGoal} g`,
              subtext: "Per day"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            GoalItem,
            {
              emoji: "🏋️‍♀️",
              label: "Workouts/week",
              value: `${profile.workoutsPerWeek}x per week`,
              subtext: "Consistency wins!"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-xs text-muted-foreground font-body text-center leading-relaxed border-t border-primary/10 pt-3", children: "Every step forward counts, Aru! You're doing paw-some 🐾✨" })
      ]
    }
  );
}
function ProfileForm({
  form,
  setForm,
  onSubmit,
  isPending,
  isSaved
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "form",
    {
      onSubmit,
      className: "card-cute border border-border/40 space-y-6",
      "data-ocid": "profile-form",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: "✏️" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground", children: "My Settings" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Label,
            {
              htmlFor: "profile-name",
              className: "text-xs font-semibold text-muted-foreground mb-1.5 block",
              children: "Your name 💕"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "profile-name",
              "data-ocid": "profile-name-input",
              placeholder: "Aru",
              value: form.name,
              onChange: (e) => setForm((f) => ({ ...f, name: e.target.value })),
              className: "rounded-xl border-input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground mb-3", children: "Weight Goals ⚖️" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "current-weight",
                  className: "text-xs text-muted-foreground mb-1 block",
                  children: "Current weight (kg)"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "current-weight",
                  "data-ocid": "profile-current-weight",
                  type: "number",
                  step: "0.1",
                  min: 30,
                  max: 200,
                  value: form.currentWeightKg,
                  onChange: (e) => setForm((f) => ({
                    ...f,
                    currentWeightKg: Number(e.target.value)
                  })),
                  className: "rounded-xl border-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "goal-weight",
                  className: "text-xs text-muted-foreground mb-1 block",
                  children: "Goal weight (kg)"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "goal-weight",
                  "data-ocid": "profile-goal-weight",
                  type: "number",
                  step: "0.1",
                  min: 30,
                  max: 200,
                  value: form.goalWeightKg,
                  onChange: (e) => setForm((f) => ({
                    ...f,
                    goalWeightKg: Number(e.target.value)
                  })),
                  className: "rounded-xl border-input"
                }
              )
            ] })
          ] }),
          form.currentWeightKg > 0 && form.goalWeightKg > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 bg-primary/10 rounded-xl px-4 py-3 flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: "🎯" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground", children: form.currentWeightKg > form.goalWeightKg ? `${(form.currentWeightKg - form.goalWeightKg).toFixed(1)} kg to your goal!` : form.currentWeightKg < form.goalWeightKg ? `Goal: gain ${(form.goalWeightKg - form.currentWeightKg).toFixed(1)} kg` : "You've hit your goal weight! 🎉" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "You're making progress every day 💪" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-primary/20 p-4 space-y-3 bg-primary/5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold text-foreground flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "📊" }),
              " Daily Nutrition Goals"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Set your daily targets so Aru can see her macro bars! 🎯" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "calorie-goal",
                  className: "text-xs text-muted-foreground mb-1 block",
                  children: "Calorie goal (kcal)"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "calorie-goal",
                  "data-ocid": "profile-calorie-goal",
                  type: "number",
                  min: 1e3,
                  max: 4e3,
                  value: form.dailyCalorieGoal,
                  onChange: (e) => setForm((f) => ({
                    ...f,
                    dailyCalorieGoal: Number(e.target.value)
                  })),
                  className: "rounded-xl border-input bg-background/80"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "protein-goal",
                  className: "text-xs text-muted-foreground mb-1 block",
                  children: "Protein goal (g)"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "protein-goal",
                  "data-ocid": "profile-protein-goal",
                  type: "number",
                  min: 50,
                  max: 300,
                  value: form.dailyProteinGoal,
                  onChange: (e) => setForm((f) => ({
                    ...f,
                    dailyProteinGoal: Number(e.target.value)
                  })),
                  className: "rounded-xl border-input bg-background/80"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "carbs-goal",
                  className: "text-xs text-muted-foreground mb-1 block",
                  children: "Carbs goal (g/day)"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "carbs-goal",
                  "data-ocid": "profile-carbs-goal",
                  type: "number",
                  min: 0,
                  max: 600,
                  placeholder: "e.g. 200",
                  value: form.carbsGoal ?? "",
                  onChange: (e) => setForm((f) => ({
                    ...f,
                    carbsGoal: e.target.value ? Number(e.target.value) : void 0
                  })),
                  className: "rounded-xl border-input bg-background/80"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "fat-goal",
                  className: "text-xs text-muted-foreground mb-1 block",
                  children: "Fat goal (g/day)"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "fat-goal",
                  "data-ocid": "profile-fat-goal",
                  type: "number",
                  min: 0,
                  max: 200,
                  placeholder: "e.g. 60",
                  value: form.fatGoal ?? "",
                  onChange: (e) => setForm((f) => ({
                    ...f,
                    fatGoal: e.target.value ? Number(e.target.value) : void 0
                  })),
                  className: "rounded-xl border-input bg-background/80"
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-secondary/30 p-4 space-y-3 bg-secondary/10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold text-foreground flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "💧" }),
              " Daily Water Goal"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "How many glasses of water should Aru drink per day? 💧 (Default: 8)" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": "water-goal-decrement",
                onClick: () => setForm((f) => ({
                  ...f,
                  waterGoal: Math.max(1, (f.waterGoal ?? 8) - 1)
                })),
                className: "w-10 h-10 rounded-xl bg-secondary/30 hover:bg-secondary/50 text-foreground font-bold text-lg transition-smooth flex items-center justify-center border border-secondary/30",
                "aria-label": "Decrease water goal",
                children: "−"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "water-goal",
                "data-ocid": "profile-water-goal",
                type: "number",
                min: 1,
                max: 20,
                value: form.waterGoal ?? 8,
                onChange: (e) => setForm((f) => ({
                  ...f,
                  waterGoal: Math.min(20, Math.max(1, Number(e.target.value)))
                })),
                className: "rounded-xl border-input bg-background/80 text-center w-20 font-bold text-base"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": "water-goal-increment",
                onClick: () => setForm((f) => ({
                  ...f,
                  waterGoal: Math.min(20, (f.waterGoal ?? 8) + 1)
                })),
                className: "w-10 h-10 rounded-xl bg-secondary/30 hover:bg-secondary/50 text-foreground font-bold text-lg transition-smooth flex items-center justify-center border border-secondary/30",
                "aria-label": "Increase water goal",
                children: "+"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground font-medium", children: "glasses/day" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 flex-wrap mt-1", children: Array.from({ length: form.waterGoal ?? 8 }, (_, i) => i).map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base", title: `Glass ${i + 1}`, children: "💧" }, i)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Label,
            {
              htmlFor: "workouts-pw",
              className: "text-xs font-semibold text-muted-foreground mb-1.5 block",
              children: "Workouts per week 🏋️‍♀️"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: [3, 4, 5, 6].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              "data-ocid": `profile-workouts-${n}`,
              onClick: () => setForm((f) => ({ ...f, workoutsPerWeek: n })),
              className: `flex-1 py-2.5 rounded-xl text-sm font-semibold transition-smooth ${form.workoutsPerWeek === n ? "bg-primary text-primary-foreground shadow-subtle" : "bg-muted/40 text-muted-foreground hover:bg-muted/60"}`,
              children: [
                n,
                "x"
              ]
            },
            n
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Label,
            {
              htmlFor: "start-date",
              className: "text-xs font-semibold text-muted-foreground mb-1.5 block",
              children: "Start date 📅"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "start-date",
              "data-ocid": "profile-start-date",
              type: "date",
              value: form.startDate,
              onChange: (e) => setForm((f) => ({ ...f, startDate: e.target.value })),
              className: "rounded-xl border-input w-auto"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            "data-ocid": "profile-save-btn",
            type: "submit",
            className: "w-full cute-button text-base",
            disabled: isPending,
            children: isPending ? "Saving... 🐾" : isSaved ? "Saved! 🌸✨" : "Save my goals! 🌸"
          }
        )
      ]
    }
  );
}
const DEFAULT_PROFILE = {
  name: "Aru",
  goalWeightKg: 55,
  currentWeightKg: 60,
  dailyCalorieGoal: 1400,
  dailyProteinGoal: 100,
  workoutsPerWeek: 5,
  startDate: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
  carbsGoal: 180,
  fatGoal: 55,
  waterGoal: 8
};
function ProfileSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-4 sm:px-6 py-10 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-32 h-32 rounded-2xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-48 rounded-xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32 rounded-lg" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 w-full rounded-2xl" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 w-full rounded-2xl" })
  ] });
}
function ProfilePage() {
  const { data: profile, isLoading } = useProfile();
  const { data: streak = 0 } = useStreak();
  const upsertProfile = useUpsertProfile();
  const { logout } = useAuth();
  const [form, setForm] = reactExports.useState(DEFAULT_PROFILE);
  const [isSaved, setIsSaved] = reactExports.useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (profile) setForm(profile);
  }, [profile]);
  async function handleSave(e) {
    e.preventDefault();
    try {
      await upsertProfile.mutateAsync(form);
      setIsSaved(true);
      ue.success("Profile saved! You're all set, Aru! 🌸");
      setTimeout(() => setIsSaved(false), 3e3);
    } catch {
      ue.error("Couldn't save profile. Try again! 🐾");
    }
  }
  function handleLogout() {
    if (!showLogoutConfirm) {
      setShowLogoutConfirm(true);
      setTimeout(() => setShowLogoutConfirm(false), 4e3);
      return;
    }
    logout();
    ue.success("Logged out! See you soon, Aru! 🐾");
  }
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(ProfileSkeleton, {});
  const displayName = form.name || "Aru";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-4 sm:px-6 py-10 space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "card-cute border border-primary/20 shadow-warm flex flex-col sm:flex-row items-center gap-6 bg-card",
        "data-ocid": "profile-header",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CatMeme, { size: "md", captionOverride: "Your goals matter! 🌸🐾" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center sm:text-left min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-2xl sm:text-3xl text-foreground leading-tight", children: [
              "Hi ",
              displayName,
              "! 🌸"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary font-semibold text-sm mt-0.5", children: "You're doing paw-some! 🐾" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body text-xs mt-2 leading-relaxed", children: "Keep up the amazing work — every small step brings you closer to your dream goals!" }),
            streak > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-1.5 mt-3 bg-primary/15 border border-primary/20 rounded-full px-3 py-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base", children: "🔥" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-bold text-foreground", children: [
                streak,
                " day streak!"
              ] })
            ] })
          ] })
        ]
      }
    ),
    (profile || isSaved) && /* @__PURE__ */ jsxRuntimeExports.jsx(GoalsSummaryCard, { profile: form }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ProfileForm,
      {
        form,
        setForm,
        onSubmit: handleSave,
        isPending: upsertProfile.isPending,
        isSaved
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "reminders-section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: "🔔" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-display font-bold text-base text-foreground", children: "Reminders" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(WorkoutReminderWidget, {})
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "card-cute border border-secondary/30 bg-card",
        "data-ocid": "about-plan-card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: "🐱" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-lg text-foreground", children: "Your 7-Day Fitness Plan" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground font-body leading-relaxed mb-4", children: [
            "This plan is made just for",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: "you" }),
            ", Aru! It combines strength training, fun cardio, and rest days to help you build lean muscle, boost your energy, and feel amazing in your own skin. 💪✨"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-2", children: [
            { emoji: "💪", label: "Strength", days: "3 days/week" },
            { emoji: "🏃‍♀️", label: "Cardio", days: "2 days/week" },
            { emoji: "🧘‍♀️", label: "Flexibility", days: "1 day/week" },
            { emoji: "😴", label: "Rest", days: "1 day/week" }
          ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-background/60 rounded-xl p-3 text-center border border-primary/10",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xl mb-1", children: item.emoji }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold text-foreground", children: item.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: item.days })
              ]
            },
            item.label
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-xs text-primary/80 font-semibold text-center", children: "Navigate to the Exercises page for full video + GIF guides! 🎀" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "card-cute border border-border/30 bg-muted/20",
        "data-ocid": "logout-section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: "🔒" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-base text-foreground", children: "Account" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body mb-4 leading-relaxed", children: "Your data is completely private — only you can see it. You can safely log out anytime and your progress will be waiting when you return! 🐾" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              "data-ocid": "logout-btn",
              variant: "outline",
              onClick: handleLogout,
              className: "border-border/60 text-muted-foreground hover:text-foreground hover:bg-muted/40 rounded-xl transition-smooth",
              children: showLogoutConfirm ? "Click again to confirm 👋" : "Log out"
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-4 pb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CatDecor, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body italic", children: "We're rooting for you, Aru! 🌸🐾" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CatDecor, {})
    ] })
  ] });
}
export {
  ProfilePage
};
