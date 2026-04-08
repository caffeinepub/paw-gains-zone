import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { UserProfile } from "@/types";
import type { Dispatch, SetStateAction } from "react";

interface ProfileFormProps {
  form: UserProfile;
  setForm: Dispatch<SetStateAction<UserProfile>>;
  onSubmit: (e: React.FormEvent) => void;
  isPending: boolean;
  isSaved: boolean;
}

export function ProfileForm({
  form,
  setForm,
  onSubmit,
  isPending,
  isSaved,
}: ProfileFormProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="card-cute border border-border/40 space-y-6"
      data-ocid="profile-form"
    >
      <div className="flex items-center gap-2 mb-1">
        <span className="text-xl">✏️</span>
        <h2 className="font-display font-bold text-lg text-foreground">
          My Settings
        </h2>
      </div>

      {/* Name */}
      <div>
        <Label
          htmlFor="profile-name"
          className="text-xs font-semibold text-muted-foreground mb-1.5 block"
        >
          Your name 💕
        </Label>
        <Input
          id="profile-name"
          data-ocid="profile-name-input"
          placeholder="Aru"
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          className="rounded-xl border-input"
        />
      </div>

      {/* Weight Goals */}
      <div>
        <p className="text-xs font-semibold text-muted-foreground mb-3">
          Weight Goals ⚖️
        </p>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label
              htmlFor="current-weight"
              className="text-xs text-muted-foreground mb-1 block"
            >
              Current weight (kg)
            </Label>
            <Input
              id="current-weight"
              data-ocid="profile-current-weight"
              type="number"
              step="0.1"
              min={30}
              max={200}
              value={form.currentWeightKg}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  currentWeightKg: Number(e.target.value),
                }))
              }
              className="rounded-xl border-input"
            />
          </div>
          <div>
            <Label
              htmlFor="goal-weight"
              className="text-xs text-muted-foreground mb-1 block"
            >
              Goal weight (kg)
            </Label>
            <Input
              id="goal-weight"
              data-ocid="profile-goal-weight"
              type="number"
              step="0.1"
              min={30}
              max={200}
              value={form.goalWeightKg}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  goalWeightKg: Number(e.target.value),
                }))
              }
              className="rounded-xl border-input"
            />
          </div>
        </div>
        {form.currentWeightKg > 0 && form.goalWeightKg > 0 && (
          <div className="mt-3 bg-primary/10 rounded-xl px-4 py-3 flex items-center gap-3">
            <span className="text-2xl">🎯</span>
            <div>
              <p className="text-xs font-semibold text-foreground">
                {form.currentWeightKg > form.goalWeightKg
                  ? `${(form.currentWeightKg - form.goalWeightKg).toFixed(1)} kg to your goal!`
                  : form.currentWeightKg < form.goalWeightKg
                    ? `Goal: gain ${(form.goalWeightKg - form.currentWeightKg).toFixed(1)} kg`
                    : "You've hit your goal weight! 🎉"}
              </p>
              <p className="text-xs text-muted-foreground">
                You're making progress every day 💪
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Daily Nutrition Goals */}
      <div className="rounded-2xl border border-primary/20 p-4 space-y-3 bg-primary/5">
        <div>
          <p className="text-sm font-bold text-foreground flex items-center gap-1.5">
            <span>📊</span> Daily Nutrition Goals
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Set your daily targets so Aru can see her macro bars! 🎯
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label
              htmlFor="calorie-goal"
              className="text-xs text-muted-foreground mb-1 block"
            >
              Calorie goal (kcal)
            </Label>
            <Input
              id="calorie-goal"
              data-ocid="profile-calorie-goal"
              type="number"
              min={1000}
              max={4000}
              value={form.dailyCalorieGoal}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  dailyCalorieGoal: Number(e.target.value),
                }))
              }
              className="rounded-xl border-input bg-background/80"
            />
          </div>
          <div>
            <Label
              htmlFor="protein-goal"
              className="text-xs text-muted-foreground mb-1 block"
            >
              Protein goal (g)
            </Label>
            <Input
              id="protein-goal"
              data-ocid="profile-protein-goal"
              type="number"
              min={50}
              max={300}
              value={form.dailyProteinGoal}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  dailyProteinGoal: Number(e.target.value),
                }))
              }
              className="rounded-xl border-input bg-background/80"
            />
          </div>
          <div>
            <Label
              htmlFor="carbs-goal"
              className="text-xs text-muted-foreground mb-1 block"
            >
              Carbs goal (g/day)
            </Label>
            <Input
              id="carbs-goal"
              data-ocid="profile-carbs-goal"
              type="number"
              min={0}
              max={600}
              placeholder="e.g. 200"
              value={form.carbsGoal ?? ""}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  carbsGoal: e.target.value
                    ? Number(e.target.value)
                    : undefined,
                }))
              }
              className="rounded-xl border-input bg-background/80"
            />
          </div>
          <div>
            <Label
              htmlFor="fat-goal"
              className="text-xs text-muted-foreground mb-1 block"
            >
              Fat goal (g/day)
            </Label>
            <Input
              id="fat-goal"
              data-ocid="profile-fat-goal"
              type="number"
              min={0}
              max={200}
              placeholder="e.g. 60"
              value={form.fatGoal ?? ""}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  fatGoal: e.target.value ? Number(e.target.value) : undefined,
                }))
              }
              className="rounded-xl border-input bg-background/80"
            />
          </div>
        </div>
      </div>

      {/* Daily Water Goal */}
      <div className="rounded-2xl border border-secondary/30 p-4 space-y-3 bg-secondary/10">
        <div>
          <p className="text-sm font-bold text-foreground flex items-center gap-1.5">
            <span>💧</span> Daily Water Goal
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            How many glasses of water should Aru drink per day? 💧 (Default: 8)
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            data-ocid="water-goal-decrement"
            onClick={() =>
              setForm((f) => ({
                ...f,
                waterGoal: Math.max(1, (f.waterGoal ?? 8) - 1),
              }))
            }
            className="w-10 h-10 rounded-xl bg-secondary/30 hover:bg-secondary/50 text-foreground font-bold text-lg transition-smooth flex items-center justify-center border border-secondary/30"
            aria-label="Decrease water goal"
          >
            −
          </button>
          <Input
            id="water-goal"
            data-ocid="profile-water-goal"
            type="number"
            min={1}
            max={20}
            value={form.waterGoal ?? 8}
            onChange={(e) =>
              setForm((f) => ({
                ...f,
                waterGoal: Math.min(20, Math.max(1, Number(e.target.value))),
              }))
            }
            className="rounded-xl border-input bg-background/80 text-center w-20 font-bold text-base"
          />
          <button
            type="button"
            data-ocid="water-goal-increment"
            onClick={() =>
              setForm((f) => ({
                ...f,
                waterGoal: Math.min(20, (f.waterGoal ?? 8) + 1),
              }))
            }
            className="w-10 h-10 rounded-xl bg-secondary/30 hover:bg-secondary/50 text-foreground font-bold text-lg transition-smooth flex items-center justify-center border border-secondary/30"
            aria-label="Increase water goal"
          >
            +
          </button>
          <span className="text-sm text-muted-foreground font-medium">
            glasses/day
          </span>
        </div>
        <div className="flex gap-1 flex-wrap mt-1">
          {Array.from({ length: form.waterGoal ?? 8 }, (_, i) => i).map((i) => (
            <span key={i} className="text-base" title={`Glass ${i + 1}`}>
              💧
            </span>
          ))}
        </div>
      </div>

      {/* Workouts per week */}
      <div>
        <Label
          htmlFor="workouts-pw"
          className="text-xs font-semibold text-muted-foreground mb-1.5 block"
        >
          Workouts per week 🏋️‍♀️
        </Label>
        <div className="flex gap-2">
          {[3, 4, 5, 6].map((n) => (
            <button
              key={n}
              type="button"
              data-ocid={`profile-workouts-${n}`}
              onClick={() => setForm((f) => ({ ...f, workoutsPerWeek: n }))}
              className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-smooth ${
                form.workoutsPerWeek === n
                  ? "bg-primary text-primary-foreground shadow-subtle"
                  : "bg-muted/40 text-muted-foreground hover:bg-muted/60"
              }`}
            >
              {n}x
            </button>
          ))}
        </div>
      </div>

      {/* Start date */}
      <div>
        <Label
          htmlFor="start-date"
          className="text-xs font-semibold text-muted-foreground mb-1.5 block"
        >
          Start date 📅
        </Label>
        <Input
          id="start-date"
          data-ocid="profile-start-date"
          type="date"
          value={form.startDate}
          onChange={(e) =>
            setForm((f) => ({ ...f, startDate: e.target.value }))
          }
          className="rounded-xl border-input w-auto"
        />
      </div>

      <Button
        data-ocid="profile-save-btn"
        type="submit"
        className="w-full cute-button text-base"
        disabled={isPending}
      >
        {isPending
          ? "Saving... 🐾"
          : isSaved
            ? "Saved! 🌸✨"
            : "Save my goals! 🌸"}
      </Button>
    </form>
  );
}
