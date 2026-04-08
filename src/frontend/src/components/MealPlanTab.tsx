import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { MealPlan, MealPlanDayTotals, MealPlanSlot } from "@/types";
import { useState } from "react";

// ─── Hook imports (wired up separately) ───────────────────────────────────────
import {
  useCreateMealPlan,
  useDeleteMealPlan,
  useListMealPlans,
  useUpdateMealPlan,
} from "../hooks/useBackend";

// ─── Constants ────────────────────────────────────────────────────────────────

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const SLOT_TYPES = ["breakfast", "lunch", "dinner", "snack"] as const;
type SlotType = (typeof SLOT_TYPES)[number];

const SLOT_EMOJI: Record<SlotType, string> = {
  breakfast: "🌅",
  lunch: "☀️",
  dinner: "🌙",
  snack: "🍎",
};

const SLOT_PLACEHOLDER: Record<SlotType, string> = {
  breakfast: "Oats & banana",
  lunch: "Chicken salad",
  dinner: "Dal & rice",
  snack: "Greek yogurt",
};

const CAT_MEME_URL =
  "https://cataas.com/cat/says/Plan%20your%20meals!?width=320&height=160&fontSize=24&fontColor=white";

// ─── Helper: next Monday from today ───────────────────────────────────────────

function nextMonday(): string {
  const d = new Date();
  const day = d.getDay(); // 0 = Sun, 1 = Mon, …
  const daysUntilMon = day === 0 ? 1 : 8 - day;
  d.setDate(d.getDate() + (day === 1 ? 0 : daysUntilMon));
  return d.toISOString().slice(0, 10);
}

function addDays(dateStr: string, n: number): string {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
}

// ─── Macro progress bar (inline, no external dep) ─────────────────────────────

interface MiniBarProps {
  label: string;
  emoji: string;
  value: number;
  unit: string;
  barClass: string;
}

function MiniBar({ label, emoji, value, unit, barClass }: MiniBarProps) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="w-16 text-muted-foreground shrink-0">
        {emoji} {label}
      </span>
      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${barClass}`}
          style={{
            width: `${Math.min(100, (value / Math.max(value, 1)) * 100)}%`,
          }}
        />
      </div>
      <span className="font-semibold text-foreground w-14 text-right">
        {Math.round(value)}
        {unit}
      </span>
    </div>
  );
}

// ─── Daily totals display ─────────────────────────────────────────────────────

function DayTotals({ totals }: { totals: MealPlanDayTotals }) {
  return (
    <div className="space-y-1 pt-2 border-t border-border/30 mt-2">
      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wide mb-1">
        Day total
      </p>
      <MiniBar
        label="kcal"
        emoji="🔥"
        value={totals.kcal}
        unit=""
        barClass="bg-primary"
      />
      <MiniBar
        label="protein"
        emoji="💪"
        value={totals.protein}
        unit="g"
        barClass="bg-secondary"
      />
      <MiniBar
        label="carbs"
        emoji="🌾"
        value={totals.carbs}
        unit="g"
        barClass="bg-accent/70"
      />
      <MiniBar
        label="fat"
        emoji="🥑"
        value={totals.fat}
        unit="g"
        barClass="bg-chart-3"
      />
    </div>
  );
}

// ─── Slot cell state ──────────────────────────────────────────────────────────

type SlotKey = `${string}_${SlotType}`;

type SlotCellData = {
  mealName: string;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
};

function emptyCell(): SlotCellData {
  return { mealName: "", kcal: 0, protein: 0, carbs: 0, fat: 0 };
}

// ─── Slot Cell (editable) ─────────────────────────────────────────────────────

interface SlotCellEditProps {
  slotKey: SlotKey;
  slotType: SlotType;
  data: SlotCellData | undefined;
  onUpdate: (key: SlotKey, data: SlotCellData | null) => void;
}

function SlotCellEdit({
  slotKey,
  slotType,
  data,
  onUpdate,
}: SlotCellEditProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<SlotCellData>(data ?? emptyCell());

  if (!data) {
    return (
      <button
        type="button"
        data-ocid={`meal-slot-add-${slotKey}`}
        onClick={() => {
          setDraft(emptyCell());
          setEditing(true);
        }}
        className="w-full h-20 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border/40 text-muted-foreground text-xs hover:border-primary/50 hover:bg-primary/5 transition-smooth"
      >
        <span className="text-lg">+</span>
        <span>Add meal</span>
      </button>
    );
  }

  if (editing) {
    return (
      <div
        className="rounded-xl border border-primary/40 bg-primary/5 p-2 space-y-1.5"
        data-ocid={`meal-slot-edit-${slotKey}`}
      >
        <Input
          value={draft.mealName}
          onChange={(e) =>
            setDraft((p) => ({ ...p, mealName: e.target.value }))
          }
          placeholder={SLOT_PLACEHOLDER[slotType]}
          className="h-7 text-xs"
        />
        <div className="grid grid-cols-2 gap-1">
          {(["kcal", "protein", "carbs", "fat"] as const).map((k) => (
            <div key={k} className="flex items-center gap-1">
              <span className="text-xs text-muted-foreground w-10 shrink-0">
                {k}
              </span>
              <Input
                type="number"
                min={0}
                value={draft[k] || ""}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, [k]: Number(e.target.value) }))
                }
                className="h-6 text-xs px-1"
              />
            </div>
          ))}
        </div>
        <div className="flex gap-1 pt-1">
          <Button
            size="sm"
            variant="default"
            className="h-6 text-xs flex-1"
            onClick={() => {
              if (draft.mealName.trim()) onUpdate(slotKey, draft);
              setEditing(false);
            }}
          >
            ✓ Save
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="h-6 text-xs"
            onClick={() => setEditing(false)}
          >
            ✗
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="rounded-xl border border-secondary/30 bg-secondary/10 p-2 space-y-1"
      data-ocid={`meal-slot-filled-${slotKey}`}
    >
      <p className="text-xs font-semibold text-foreground line-clamp-1">
        {data.mealName}
      </p>
      <p className="text-xs text-muted-foreground">
        🔥{data.kcal} · 💪{data.protein}g · 🌾{data.carbs}g · 🥑{data.fat}g
      </p>
      <div className="flex gap-1">
        <button
          type="button"
          data-ocid={`meal-slot-edit-btn-${slotKey}`}
          onClick={() => {
            setDraft({ ...data });
            setEditing(true);
          }}
          className="text-xs text-primary hover:underline"
        >
          ✏️ edit
        </button>
        <span className="text-muted-foreground">·</span>
        <button
          type="button"
          data-ocid={`meal-slot-remove-${slotKey}`}
          onClick={() => onUpdate(slotKey, null)}
          className="text-xs text-destructive hover:underline"
        >
          🗑 remove
        </button>
      </div>
    </div>
  );
}

// ─── Slot Cell (read-only) ────────────────────────────────────────────────────

function SlotCellRead({ data }: { data: SlotCellData | undefined }) {
  if (!data)
    return (
      <div className="h-14 flex items-center justify-center rounded-xl border border-dashed border-border/30 text-muted-foreground text-xs">
        —
      </div>
    );
  return (
    <div className="rounded-xl border border-secondary/30 bg-secondary/10 p-2 space-y-0.5">
      <p className="text-xs font-semibold text-foreground line-clamp-1">
        {data.mealName}
      </p>
      <p className="text-xs text-muted-foreground">
        🔥{data.kcal} · 💪{data.protein}g
      </p>
      <p className="text-xs text-muted-foreground">
        🌾{data.carbs}g · 🥑{data.fat}g
      </p>
    </div>
  );
}

// ─── Average calorie helper ────────────────────────────────────────────────────

function avgKcal(plan: MealPlan): number {
  const vals = Object.values(plan.dailyTotals);
  if (!vals.length) return 0;
  return Math.round(vals.reduce((s, v) => s + v.kcal, 0) / vals.length);
}

// ─── Plan Builder ─────────────────────────────────────────────────────────────

interface BuilderProps {
  initial?: MealPlan;
  onSave: (name: string, weekStart: string, slots: MealPlanSlot[]) => void;
  onCancel: () => void;
  isSaving: boolean;
}

function PlanBuilder({ initial, onSave, onCancel, isSaving }: BuilderProps) {
  const [planName, setPlanName] = useState(initial?.name ?? "");
  const [weekStart, setWeekStart] = useState(
    initial?.weekStartDate ?? nextMonday(),
  );

  // slots keyed by `${date}_${slotType}`
  const [cells, setCells] = useState<Record<SlotKey, SlotCellData>>(() => {
    const init: Record<SlotKey, SlotCellData> = {};
    for (const s of initial?.slots ?? []) {
      const key = `${s.date}_${s.slotType}` as SlotKey;
      init[key] = {
        mealName: s.mealName,
        kcal: s.kcal,
        protein: s.protein,
        carbs: s.carbs,
        fat: s.fat,
      };
    }
    return init;
  });

  const dates = DAYS.map((_, i) => addDays(weekStart, i));

  function handleCell(key: SlotKey, data: SlotCellData | null) {
    setCells((prev) => {
      const next = { ...prev };
      if (data === null) delete next[key];
      else next[key] = data;
      return next;
    });
  }

  function computeDayTotals(date: string): MealPlanDayTotals {
    return SLOT_TYPES.reduce(
      (acc, st) => {
        const cell = cells[`${date}_${st}` as SlotKey];
        if (cell) {
          acc.kcal += cell.kcal;
          acc.protein += cell.protein;
          acc.carbs += cell.carbs;
          acc.fat += cell.fat;
        }
        return acc;
      },
      { kcal: 0, protein: 0, carbs: 0, fat: 0 },
    );
  }

  function handleSave() {
    if (!planName.trim()) return;
    const slots: MealPlanSlot[] = Object.entries(cells)
      .filter(([, v]) => v.mealName.trim())
      .map(([key, v]) => {
        const [date, slotType] = key.split("_") as [string, string];
        return { date, slotType, ...v };
      });
    onSave(planName.trim(), weekStart, slots);
  }

  return (
    <div className="space-y-6" data-ocid="meal-plan-builder">
      {/* Header row */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Input
          value={planName}
          onChange={(e) => setPlanName(e.target.value)}
          placeholder="Plan name, e.g. Week 1 Cut 🐾"
          className="flex-1 font-semibold"
          data-ocid="meal-plan-name-input"
        />
        <div className="flex items-center gap-2">
          <label
            htmlFor="meal-plan-week-start"
            className="text-sm text-muted-foreground shrink-0"
          >
            Week start:
          </label>
          <Input
            id="meal-plan-week-start"
            type="date"
            value={weekStart}
            onChange={(e) => setWeekStart(e.target.value)}
            className="w-40"
            data-ocid="meal-plan-week-start"
          />
        </div>
      </div>

      {/* Week grid — scrollable on mobile */}
      <div className="overflow-x-auto pb-2">
        <table className="w-full border-collapse min-w-[640px]">
          <thead>
            <tr>
              <th className="text-left text-xs font-bold text-muted-foreground pb-2 pr-3 w-16">
                Day
              </th>
              {SLOT_TYPES.map((st) => (
                <th
                  key={st}
                  className="text-left text-xs font-bold text-muted-foreground pb-2 px-1.5 capitalize"
                >
                  {SLOT_EMOJI[st]} {st.charAt(0).toUpperCase() + st.slice(1)}
                </th>
              ))}
              <th className="text-left text-xs font-bold text-muted-foreground pb-2 pl-2 w-36">
                Day Totals
              </th>
            </tr>
          </thead>
          <tbody>
            {dates.map((date, i) => {
              const totals = computeDayTotals(date);
              return (
                <tr key={date} className="align-top">
                  <td className="pr-3 pt-1.5 pb-3">
                    <div className="text-sm font-bold text-foreground">
                      {DAYS[i]}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {formatDate(date)}
                    </div>
                  </td>
                  {SLOT_TYPES.map((st) => {
                    const key = `${date}_${st}` as SlotKey;
                    return (
                      <td key={st} className="px-1.5 pb-3 min-w-[140px]">
                        <SlotCellEdit
                          slotKey={key}
                          slotType={st}
                          data={cells[key]}
                          onUpdate={handleCell}
                        />
                      </td>
                    );
                  })}
                  <td className="pl-2 pb-3 min-w-[160px]">
                    <div className="rounded-xl border border-border/40 bg-muted/30 p-2">
                      <DayTotals totals={totals} />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Actions */}
      <div className="flex gap-3 justify-end pt-2 border-t border-border/30">
        <Button
          variant="outline"
          onClick={onCancel}
          data-ocid="meal-plan-cancel"
        >
          Cancel
        </Button>
        <Button
          onClick={handleSave}
          disabled={isSaving || !planName.trim()}
          className="cute-button"
          data-ocid="meal-plan-save"
        >
          {isSaving ? "Saving… 🐾" : "Save Plan 💾"}
        </Button>
      </div>
    </div>
  );
}

// ─── Plan Detail View ─────────────────────────────────────────────────────────

interface DetailProps {
  plan: MealPlan;
  onEdit: () => void;
  onDelete: () => void;
  isDeleting: boolean;
}

function PlanDetail({ plan, onEdit, onDelete, isDeleting }: DetailProps) {
  const dates = DAYS.map((_, i) => addDays(plan.weekStartDate, i));

  function cellData(date: string, st: SlotType): SlotCellData | undefined {
    const slot = plan.slots.find((s) => s.date === date && s.slotType === st);
    if (!slot) return undefined;
    return {
      mealName: slot.mealName,
      kcal: slot.kcal,
      protein: slot.protein,
      carbs: slot.carbs,
      fat: slot.fat,
    };
  }

  return (
    <div className="space-y-6" data-ocid="meal-plan-detail">
      {/* Title row */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="font-display font-bold text-xl text-foreground">
            {plan.name}
          </h3>
          <p className="text-sm text-muted-foreground">
            Week of {formatDate(plan.weekStartDate)} –{" "}
            {formatDate(addDays(plan.weekStartDate, 6))}
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onEdit}
            data-ocid="meal-plan-edit-btn"
          >
            ✏️ Edit Plan
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={onDelete}
            disabled={isDeleting}
            data-ocid="meal-plan-delete-btn"
          >
            {isDeleting ? "Deleting…" : "🗑 Delete"}
          </Button>
        </div>
      </div>

      {/* Read-only grid */}
      <div className="overflow-x-auto pb-2">
        <table className="w-full border-collapse min-w-[600px]">
          <thead>
            <tr>
              <th className="text-left text-xs font-bold text-muted-foreground pb-2 pr-3 w-16">
                Day
              </th>
              {SLOT_TYPES.map((st) => (
                <th
                  key={st}
                  className="text-left text-xs font-bold text-muted-foreground pb-2 px-1.5 capitalize"
                >
                  {SLOT_EMOJI[st]} {st.charAt(0).toUpperCase() + st.slice(1)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {dates.map((date, i) => (
              <tr key={date} className="align-top">
                <td className="pr-3 pt-1.5 pb-3">
                  <div className="text-sm font-bold text-foreground">
                    {DAYS[i]}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {formatDate(date)}
                  </div>
                </td>
                {SLOT_TYPES.map((st) => (
                  <td key={st} className="px-1.5 pb-3 min-w-[130px]">
                    <SlotCellRead data={cellData(date, st)} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Daily totals sidebar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {dates.map((date, i) => {
          const t = plan.dailyTotals[date] ?? {
            kcal: 0,
            protein: 0,
            carbs: 0,
            fat: 0,
          };
          return (
            <div
              key={date}
              className="card-cute border border-border/40 p-3 space-y-1"
            >
              <p className="text-sm font-bold text-foreground">
                {DAYS[i]} · {formatDate(date)}
              </p>
              <DayTotals totals={t} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Plan List Card ───────────────────────────────────────────────────────────

interface PlanCardProps {
  plan: MealPlan;
  onView: () => void;
}

function PlanCard({ plan, onView }: PlanCardProps) {
  const avg = avgKcal(plan);
  return (
    <div
      className="card-cute card-hover border border-secondary/30 flex flex-col gap-2"
      data-ocid={`meal-plan-card-${plan.id}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-display font-semibold text-base text-foreground line-clamp-1">
            {plan.name}
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            📅 Week of {formatDate(plan.weekStartDate)}
          </p>
        </div>
        <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-0.5 rounded-full shrink-0">
          ~{avg} kcal/day
        </span>
      </div>
      <p className="text-xs text-muted-foreground">
        {plan.slots.length} meals planned across the week
      </p>
      <Button
        size="sm"
        variant="outline"
        className="mt-1 w-fit"
        onClick={onView}
        data-ocid={`meal-plan-view-${plan.id}`}
      >
        View / Edit →
      </Button>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

type ViewMode = "list" | "builder" | "detail";

export function MealPlanTab() {
  const { data: plans = [], isLoading } = useListMealPlans();
  const createMutation = useCreateMealPlan();
  const updateMutation = useUpdateMealPlan();
  const deleteMutation = useDeleteMealPlan();

  const [mode, setMode] = useState<ViewMode>("list");
  const [selectedPlan, setSelectedPlan] = useState<MealPlan | null>(null);

  function handleSave(
    name: string,
    weekStartDate: string,
    slots: MealPlanSlot[],
  ) {
    if (selectedPlan) {
      updateMutation.mutate(
        { id: selectedPlan.id, input: { name, weekStartDate, slots } },
        { onSuccess: () => setMode("list") },
      );
    } else {
      createMutation.mutate(
        { name, weekStartDate, slots },
        { onSuccess: () => setMode("list") },
      );
    }
  }

  function handleDelete(id: string) {
    deleteMutation.mutate(id, { onSuccess: () => setMode("list") });
  }

  return (
    <div className="space-y-6" data-ocid="meal-plan-tab">
      {/* Cat meme + header */}
      {mode === "list" && (
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <img
            src={CAT_MEME_URL}
            alt="Cat saying Plan your meals!"
            className="rounded-2xl shadow-soft w-40 h-20 object-cover"
            loading="lazy"
          />
          <div className="flex-1">
            <h2 className="font-display font-bold text-2xl text-foreground">
              Aru's Meal Plans 📋
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Build weekly meal plans, track macros, and stay on top of your
              nutrition goals 🐾
            </p>
          </div>
          <Button
            onClick={() => {
              setSelectedPlan(null);
              setMode("builder");
            }}
            className="cute-button shrink-0"
            data-ocid="meal-plan-new-btn"
          >
            + New Plan
          </Button>
        </div>
      )}

      {/* Back button for non-list views */}
      {mode !== "list" && (
        <button
          type="button"
          onClick={() => setMode("list")}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-smooth"
          data-ocid="meal-plan-back"
        >
          ← Back to plans
        </button>
      )}

      {/* LIST VIEW */}
      {mode === "list" && (
        <>
          {isLoading && (
            <div className="text-center py-12 text-muted-foreground text-sm">
              Loading plans… 🐾
            </div>
          )}
          {!isLoading && plans.length === 0 && (
            <div
              className="text-center py-16 space-y-3"
              data-ocid="meal-plan-empty"
            >
              <div className="text-5xl">📋</div>
              <p className="font-display font-semibold text-lg text-foreground">
                No meal plans yet!
              </p>
              <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                Create your first weekly plan to keep your nutrition on track.
                🌸
              </p>
              <Button
                onClick={() => {
                  setSelectedPlan(null);
                  setMode("builder");
                }}
                className="cute-button mx-auto"
                data-ocid="meal-plan-empty-cta"
              >
                + Create First Plan
              </Button>
            </div>
          )}
          {!isLoading && plans.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {plans.map((plan) => (
                <PlanCard
                  key={plan.id}
                  plan={plan}
                  onView={() => {
                    setSelectedPlan(plan);
                    setMode("detail");
                  }}
                />
              ))}
            </div>
          )}
        </>
      )}

      {/* BUILDER VIEW */}
      {mode === "builder" && (
        <div className="card-cute border border-primary/20">
          <h3 className="font-display font-bold text-lg text-foreground mb-4">
            {selectedPlan ? "✏️ Edit Plan" : "🆕 New Meal Plan"}
          </h3>
          <PlanBuilder
            initial={selectedPlan ?? undefined}
            onSave={handleSave}
            onCancel={() => setMode("list")}
            isSaving={createMutation.isPending || updateMutation.isPending}
          />
        </div>
      )}

      {/* DETAIL VIEW */}
      {mode === "detail" && selectedPlan && (
        <div className="card-cute border border-secondary/20">
          <PlanDetail
            plan={selectedPlan}
            onEdit={() => setMode("builder")}
            onDelete={() => handleDelete(selectedPlan.id)}
            isDeleting={deleteMutation.isPending}
          />
        </div>
      )}
    </div>
  );
}
