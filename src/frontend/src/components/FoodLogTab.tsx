import { CatDecor } from "@/components/CatMeme";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  useAddFoodEntry,
  useDeleteFoodEntry,
  useFoodEntriesByDate,
  useProfile,
} from "@/hooks/useBackend";
import type { FoodEntry } from "@/types";
import { Loader2, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type MealType = FoodEntry["mealType"];

const MEAL_TYPES: { id: MealType; label: string; emoji: string }[] = [
  { id: "breakfast", label: "Breakfast", emoji: "🌅" },
  { id: "lunch", label: "Lunch", emoji: "☀️" },
  { id: "dinner", label: "Dinner", emoji: "🌙" },
  { id: "snack", label: "Snack", emoji: "🍬" },
];

const MEAL_COLORS: Record<MealType, string> = {
  breakfast: "bg-secondary/40 border-secondary/60 text-secondary-foreground",
  lunch: "bg-accent/20 border-accent/40 text-accent-foreground",
  dinner: "bg-primary/15 border-primary/30 text-foreground",
  snack: "bg-muted/60 border-border text-muted-foreground",
};

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

interface FormState {
  name: string;
  calories: string;
  proteinG: string;
  carbsG: string;
  fatG: string;
  mealType: MealType;
  note: string;
}

const EMPTY_FORM: FormState = {
  name: "",
  calories: "",
  proteinG: "",
  carbsG: "",
  fatG: "",
  mealType: "breakfast",
  note: "",
};

export function FoodLogTab() {
  const today = todayISO();
  const [selectedDate, setSelectedDate] = useState(today);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);

  const { data: entries = [], isLoading } = useFoodEntriesByDate(selectedDate);
  const { data: profile } = useProfile();
  const addFood = useAddFoodEntry();
  const deleteFood = useDeleteFoodEntry();

  const totalCalories = entries.reduce((s, e) => s + e.calories, 0);
  const totalProtein = entries.reduce((s, e) => s + e.proteinG, 0);
  const totalCarbs = entries.reduce((s, e) => s + e.carbsG, 0);
  const totalFat = entries.reduce((s, e) => s + e.fatG, 0);
  const calorieGoal = profile?.dailyCalorieGoal ?? 1800;
  const proteinGoal = profile?.dailyProteinGoal ?? 120;
  const caloriePercent = Math.min(
    Math.round((totalCalories / calorieGoal) * 100),
    100,
  );

  function setField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.calories) return;
    try {
      await addFood.mutateAsync({
        date: selectedDate,
        mealName: form.name,
        calories: Number(form.calories),
        proteinG: Number(form.proteinG) || 0,
        carbsG: Number(form.carbsG) || 0,
        fatG: Number(form.fatG) || 0,
        mealTime: form.mealType,
        note: form.note || undefined,
        photoUrl: undefined,
        id: "",
      } as unknown as FoodEntry);
      toast.success("Food logged! 🍽️ Every bite tracked!");
      setForm(EMPTY_FORM);
      setShowForm(false);
    } catch {
      toast.error("Couldn't save — try again 🐾");
    }
  }

  async function handleDelete(entry: FoodEntry) {
    try {
      await deleteFood.mutateAsync({ id: entry.id, date: entry.date });
      toast.success("Entry removed 🗑️");
    } catch {
      toast.error("Couldn't delete — try again");
    }
  }

  return (
    <div className="space-y-6">
      {/* Date picker + daily summary */}
      <div className="card-cute border border-border/40">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div>
            <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
              Select date
            </Label>
            <div className="flex gap-2">
              <Input
                data-ocid="food-date-picker"
                type="date"
                value={selectedDate}
                max={today}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="rounded-xl border-input w-auto"
              />
              <button
                type="button"
                onClick={() => setSelectedDate(today)}
                className={`text-xs px-3 py-1.5 rounded-xl font-body transition-smooth border ${
                  selectedDate === today
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-muted/40 text-muted-foreground hover:bg-muted/60 border-border/40"
                }`}
              >
                Today
              </button>
            </div>
          </div>

          {/* Daily macro summary */}
          <div className="flex gap-4 sm:ml-auto">
            <div className="text-center">
              <p className="text-lg font-display font-bold text-primary">
                {totalCalories}
              </p>
              <p className="text-xs text-muted-foreground">
                / {calorieGoal} kcal
              </p>
            </div>
            <div className="text-center">
              <p className="text-lg font-display font-bold text-secondary-foreground">
                {totalProtein.toFixed(0)}g
              </p>
              <p className="text-xs text-muted-foreground">
                / {proteinGoal}g protein
              </p>
            </div>
            <div className="text-center">
              <p className="text-lg font-display font-bold text-foreground">
                {totalCarbs.toFixed(0)}g
              </p>
              <p className="text-xs text-muted-foreground">carbs</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-display font-bold text-foreground">
                {totalFat.toFixed(0)}g
              </p>
              <p className="text-xs text-muted-foreground">fat</p>
            </div>
          </div>
        </div>

        {/* Calorie progress bar */}
        <div className="mt-4">
          <div className="flex justify-between text-xs text-muted-foreground mb-1">
            <span>Daily calorie progress</span>
            <span>{caloriePercent}%</span>
          </div>
          <div className="h-2.5 bg-muted/50 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full gradient-accent transition-all duration-500"
              style={{ width: `${caloriePercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Add food button + form */}
      <div className="card-cute border border-border/40 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CatDecor className="shrink-0" />
            <h3 className="font-display font-bold text-base text-foreground">
              Log Food 🍎
            </h3>
          </div>
          <button
            type="button"
            data-ocid="food-log-toggle-form"
            onClick={() => setShowForm(!showForm)}
            className="text-xs font-semibold text-primary hover:underline transition-smooth"
          >
            {showForm ? "− Close form" : "+ Add entry"}
          </button>
        </div>

        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="space-y-4 pt-2 border-t border-border/30"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
                  Food / Meal Name *
                </Label>
                <Input
                  data-ocid="food-name-input"
                  placeholder="e.g. Greek yogurt with berries 🍓"
                  value={form.name}
                  onChange={(e) => setField("name", e.target.value)}
                  className="rounded-xl border-input"
                  required
                />
              </div>
              <div>
                <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
                  Calories (kcal) *
                </Label>
                <Input
                  data-ocid="food-calories-input"
                  type="number"
                  min={0}
                  placeholder="e.g. 320"
                  value={form.calories}
                  onChange={(e) => setField("calories", e.target.value)}
                  className="rounded-xl border-input"
                  required
                />
              </div>
              <div>
                <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
                  Meal Time
                </Label>
                <Select
                  value={form.mealType}
                  onValueChange={(v) => setField("mealType", v as MealType)}
                >
                  <SelectTrigger
                    data-ocid="food-mealtype-select"
                    className="rounded-xl border-input"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {MEAL_TYPES.map((mt) => (
                      <SelectItem key={mt.id} value={mt.id}>
                        {mt.emoji} {mt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
                  Protein (g)
                </Label>
                <Input
                  type="number"
                  min={0}
                  step="0.1"
                  placeholder="e.g. 20"
                  value={form.proteinG}
                  onChange={(e) => setField("proteinG", e.target.value)}
                  className="rounded-xl border-input"
                />
              </div>
              <div>
                <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
                  Carbs (g)
                </Label>
                <Input
                  type="number"
                  min={0}
                  step="0.1"
                  placeholder="e.g. 40"
                  value={form.carbsG}
                  onChange={(e) => setField("carbsG", e.target.value)}
                  className="rounded-xl border-input"
                />
              </div>
              <div>
                <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
                  Fat (g)
                </Label>
                <Input
                  type="number"
                  min={0}
                  step="0.1"
                  placeholder="e.g. 8"
                  value={form.fatG}
                  onChange={(e) => setField("fatG", e.target.value)}
                  className="rounded-xl border-input"
                />
              </div>
              <div className="sm:col-span-2">
                <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
                  Notes (optional)
                </Label>
                <Textarea
                  placeholder="Any notes about this meal? 🌸"
                  value={form.note}
                  onChange={(e) => setField("note", e.target.value)}
                  className="rounded-xl border-input text-xs min-h-[40px] h-10 resize-none"
                />
              </div>
            </div>
            <Button
              data-ocid="food-submit-btn"
              type="submit"
              className="cute-button w-full sm:w-auto"
              disabled={addFood.isPending}
            >
              {addFood.isPending ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : null}
              {addFood.isPending ? "Logging..." : "Log Food 🍽️"}
            </Button>
          </form>
        )}
      </div>

      {/* Food entries by meal type */}
      {isLoading ? (
        <div className="flex justify-center py-10">
          <Loader2 className="w-6 h-6 animate-spin text-primary" />
        </div>
      ) : entries.length === 0 ? (
        <div
          data-ocid="food-log-empty"
          className="card-cute border border-border/40 text-center py-14"
        >
          <p className="text-4xl mb-3">🍽️</p>
          <p className="font-display font-semibold text-foreground">
            No entries yet!
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            Let's start logging, paw-some one! 🐾
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {MEAL_TYPES.map((mt) => {
            const meals = entries.filter((e) => e.mealType === mt.id);
            if (meals.length === 0) return null;
            const mealCals = meals.reduce((s, e) => s + e.calories, 0);
            return (
              <div
                key={mt.id}
                className={`card-cute border-2 ${MEAL_COLORS[mt.id]} space-y-2`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-display font-bold text-sm flex items-center gap-2">
                    <span>{mt.emoji}</span>
                    <span>{mt.label}</span>
                  </h3>
                  <Badge
                    variant="secondary"
                    className="text-xs rounded-xl font-bold"
                  >
                    {mealCals} kcal
                  </Badge>
                </div>
                <div className="space-y-2">
                  {meals.map((entry) => (
                    <div
                      key={entry.id}
                      data-ocid={`food-row-${entry.id}`}
                      className="flex items-center justify-between bg-card/80 rounded-xl px-3 py-2.5"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-foreground truncate">
                          {entry.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          P: {entry.proteinG}g · C: {entry.carbsG}g · F:{" "}
                          {entry.fatG}g
                          {entry.note && (
                            <span className="ml-2 italic">· {entry.note}</span>
                          )}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 ml-2 shrink-0">
                        <span className="text-xs font-bold text-primary">
                          {entry.calories} kcal
                        </span>
                        <button
                          type="button"
                          aria-label="Delete food entry"
                          data-ocid={`food-delete-${entry.id}`}
                          onClick={() => handleDelete(entry)}
                          disabled={deleteFood.isPending}
                          className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
