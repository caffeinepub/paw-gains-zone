import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { FoodEntry } from "@/types";
import { useEffect, useRef, useState } from "react";

// ─── Backdrop (shared) ────────────────────────────────────────────────────────

function Backdrop({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
      role="presentation"
      aria-hidden="true"
      onClick={onClose}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onClose();
      }}
    />
  );
}

// ─── Weight Log Modal ──────────────────────────────────────────────────────────

interface WeightModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (weight: number, note: string) => Promise<void>;
  isLoading: boolean;
}

export function WeightLogModal({
  open,
  onClose,
  onSubmit,
  isLoading,
}: WeightModalProps) {
  const [weight, setWeight] = useState("");
  const [note, setNote] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!weight) return;
    await onSubmit(Number(weight), note);
    setWeight("");
    setNote("");
  }

  return (
    <dialog
      aria-label="Log Weight"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-transparent border-0 w-screen h-screen max-w-none max-h-none"
      open
    >
      <Backdrop onClose={onClose} />
      <div
        ref={ref}
        className="relative bg-card rounded-3xl p-6 shadow-soft border border-primary/20 w-full max-w-sm"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-muted/60 flex items-center justify-center text-muted-foreground hover:bg-muted transition-smooth"
          aria-label="Close dialog"
        >
          ✕
        </button>
        <h2 className="font-display font-bold text-xl text-foreground mb-1">
          ⚖️ Log Weight
        </h2>
        <p className="text-xs text-muted-foreground mb-5">
          How much do you weigh today, babe? 🌸
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label
              htmlFor="weight-kg"
              className="text-xs font-semibold text-muted-foreground block mb-1"
            >
              Weight (kg) *
            </Label>
            <Input
              id="weight-kg"
              data-ocid="weight-input"
              type="number"
              step="0.1"
              min={20}
              max={300}
              placeholder="e.g. 62.5"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="rounded-xl border-input"
              required
              autoFocus
            />
          </div>
          <div>
            <Label
              htmlFor="weight-note"
              className="text-xs font-semibold text-muted-foreground block mb-1"
            >
              Notes (optional)
            </Label>
            <Input
              id="weight-note"
              data-ocid="weight-note-input"
              placeholder="e.g. After morning workout"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="rounded-xl border-input"
            />
          </div>
          <div className="flex gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              className="flex-1 rounded-xl"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              data-ocid="weight-submit-btn"
              className="flex-1 cute-button"
              disabled={isLoading || !weight}
            >
              {isLoading ? "Saving... 🐾" : "Save! ⚖️"}
            </Button>
          </div>
        </form>
      </div>
    </dialog>
  );
}

// ─── Food Log Modal ────────────────────────────────────────────────────────────

interface FoodModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (entry: Omit<FoodEntry, "id">) => Promise<void>;
  isLoading: boolean;
  today: string;
}

export function FoodLogModal({
  open,
  onClose,
  onSubmit,
  isLoading,
  today,
}: FoodModalProps) {
  const [form, setForm] = useState({
    name: "",
    calories: "",
    proteinG: "",
    carbsG: "",
    fatG: "",
    mealType: "lunch" as FoodEntry["mealType"],
  });

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.calories) return;
    await onSubmit({
      date: today,
      name: form.name,
      calories: Number(form.calories),
      proteinG: Number(form.proteinG) || 0,
      carbsG: Number(form.carbsG) || 0,
      fatG: Number(form.fatG) || 0,
      mealType: form.mealType,
    });
    setForm({
      name: "",
      calories: "",
      proteinG: "",
      carbsG: "",
      fatG: "",
      mealType: "lunch",
    });
  }

  return (
    <dialog
      aria-label="Log Food"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-transparent border-0 w-screen h-screen max-w-none max-h-none"
      open
    >
      <Backdrop onClose={onClose} />
      <div className="relative bg-card rounded-3xl p-6 shadow-soft border border-primary/20 w-full max-w-sm max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-muted/60 flex items-center justify-center text-muted-foreground hover:bg-muted transition-smooth"
          aria-label="Close dialog"
        >
          ✕
        </button>
        <h2 className="font-display font-bold text-xl text-foreground mb-1">
          🍎 Log Food
        </h2>
        <p className="text-xs text-muted-foreground mb-5">
          What did you eat, cutie? 🌸
        </p>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <Label
              htmlFor="modal-food-name"
              className="text-xs font-semibold text-muted-foreground block mb-1"
            >
              Food name *
            </Label>
            <Input
              id="modal-food-name"
              data-ocid="modal-food-name-input"
              placeholder="e.g. Grilled chicken + rice"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className="rounded-xl border-input"
              required
              autoFocus
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label
                htmlFor="modal-cal"
                className="text-xs font-semibold text-muted-foreground block mb-1"
              >
                Calories *
              </Label>
              <Input
                id="modal-cal"
                data-ocid="modal-food-calories-input"
                type="number"
                placeholder="350"
                value={form.calories}
                onChange={(e) =>
                  setForm((f) => ({ ...f, calories: e.target.value }))
                }
                className="rounded-xl border-input"
                required
                min={0}
              />
            </div>
            <div>
              <Label
                htmlFor="modal-protein"
                className="text-xs font-semibold text-muted-foreground block mb-1"
              >
                Protein (g)
              </Label>
              <Input
                id="modal-protein"
                type="number"
                placeholder="30"
                value={form.proteinG}
                onChange={(e) =>
                  setForm((f) => ({ ...f, proteinG: e.target.value }))
                }
                className="rounded-xl border-input"
                min={0}
              />
            </div>
            <div>
              <Label
                htmlFor="modal-carbs"
                className="text-xs font-semibold text-muted-foreground block mb-1"
              >
                Carbs (g)
              </Label>
              <Input
                id="modal-carbs"
                type="number"
                placeholder="45"
                value={form.carbsG}
                onChange={(e) =>
                  setForm((f) => ({ ...f, carbsG: e.target.value }))
                }
                className="rounded-xl border-input"
                min={0}
              />
            </div>
            <div>
              <Label
                htmlFor="modal-fat"
                className="text-xs font-semibold text-muted-foreground block mb-1"
              >
                Fat (g)
              </Label>
              <Input
                id="modal-fat"
                type="number"
                placeholder="10"
                value={form.fatG}
                onChange={(e) =>
                  setForm((f) => ({ ...f, fatG: e.target.value }))
                }
                className="rounded-xl border-input"
                min={0}
              />
            </div>
          </div>
          <div>
            <Label className="text-xs font-semibold text-muted-foreground block mb-1">
              Meal time
            </Label>
            <select
              data-ocid="modal-meal-type"
              value={form.mealType}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  mealType: e.target.value as FoodEntry["mealType"],
                }))
              }
              className="w-full h-9 px-3 rounded-xl border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="breakfast">🌅 Breakfast</option>
              <option value="lunch">☀️ Lunch</option>
              <option value="dinner">🌙 Dinner</option>
              <option value="snack">🍎 Snack</option>
            </select>
          </div>
          <div className="flex gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              className="flex-1 rounded-xl"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              data-ocid="modal-food-submit-btn"
              className="flex-1 cute-button"
              disabled={isLoading || !form.name || !form.calories}
            >
              {isLoading ? "Saving... 🐾" : "Log it! 🍎"}
            </Button>
          </div>
        </form>
      </div>
    </dialog>
  );
}
