import { CatDecor } from "@/components/CatMeme";
import { WeightChart } from "@/components/WeightChart";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  useAddWeightEntry,
  useDeleteWeightEntry,
  useProfile,
  useWeightEntries,
  useWeightLast30Days,
} from "@/hooks/useBackend";
import type { WeightEntry } from "@/types";
import { Loader2, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

export function WeightLogTab() {
  const today = todayISO();
  const [date, setDate] = useState(today);
  const [weight, setWeight] = useState("");
  const [note, setNote] = useState("");
  const [sortDesc, setSortDesc] = useState(true);

  const { data: allEntries = [], isLoading } = useWeightEntries();
  const { data: last30 = [] } = useWeightLast30Days();
  const { data: profile } = useProfile();
  const addWeight = useAddWeightEntry();
  const deleteWeight = useDeleteWeightEntry();

  const sorted = [...allEntries].sort((a, b) => {
    const diff = new Date(b.date).getTime() - new Date(a.date).getTime();
    return sortDesc ? diff : -diff;
  });

  const latest = sorted[0];
  const goalWeight = profile?.goalWeightKg;
  const diff =
    latest && goalWeight ? (latest.weightKg - goalWeight).toFixed(1) : null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!weight) return;
    try {
      await addWeight.mutateAsync({
        date,
        weightKg: Number(weight),
        note: note || undefined,
        id: "",
      } as WeightEntry);
      toast.success("Weight logged! ⚖️ You're on track!");
      setWeight("");
      setNote("");
    } catch {
      toast.error("Couldn't save — try again 🐾");
    }
  }

  async function handleDelete(id: string) {
    try {
      await deleteWeight.mutateAsync(id);
      toast.success("Entry removed 🗑️");
    } catch {
      toast.error("Couldn't delete — try again");
    }
  }

  return (
    <div className="space-y-6">
      {/* Goal vs current banner */}
      {latest && goalWeight && (
        <div className="card-cute border border-border/40 bg-card flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🎯</span>
            <div>
              <p className="text-xs text-muted-foreground font-body">
                Goal weight
              </p>
              <p className="font-display font-bold text-lg text-foreground">
                {goalWeight} kg
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl">⚖️</span>
            <div>
              <p className="text-xs text-muted-foreground font-body">Current</p>
              <p className="font-display font-bold text-lg text-foreground">
                {latest.weightKg} kg
              </p>
            </div>
          </div>
          {diff !== null && (
            <Badge variant="secondary" className="text-sm px-3 py-1 rounded-xl">
              {Number(diff) > 0
                ? `${diff} kg to go! 💪`
                : `${Math.abs(Number(diff))} kg past goal! 🎉`}
            </Badge>
          )}
        </div>
      )}

      {/* Add entry form */}
      <form
        onSubmit={handleSubmit}
        className="card-cute border border-border/40 space-y-4"
      >
        <div className="flex items-center gap-2 mb-1">
          <CatDecor className="shrink-0" />
          <h3 className="font-display font-bold text-base text-foreground">
            Log New Weight ⚖️
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
              Date
            </Label>
            <Input
              type="date"
              value={date}
              max={today}
              onChange={(e) => setDate(e.target.value)}
              className="rounded-xl border-input"
              required
            />
          </div>
          <div>
            <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
              Weight (kg)
            </Label>
            <Input
              data-ocid="weight-input"
              type="number"
              step="0.1"
              min={30}
              max={200}
              placeholder="e.g. 58.5"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="rounded-xl border-input"
              required
            />
          </div>
          <div>
            <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
              Notes (optional)
            </Label>
            <Textarea
              placeholder="How are you feeling today? 🌸"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="rounded-xl border-input text-xs min-h-[40px] h-10 resize-none"
            />
          </div>
        </div>
        <Button
          data-ocid="weight-submit-btn"
          type="submit"
          className="cute-button w-full sm:w-auto"
          disabled={addWeight.isPending}
        >
          {addWeight.isPending ? (
            <Loader2 className="w-4 h-4 animate-spin mr-2" />
          ) : null}
          {addWeight.isPending ? "Logging..." : "Log Weight 🐾"}
        </Button>
      </form>

      {/* Chart */}
      <div className="card-cute border border-border/40">
        <h3 className="font-display font-bold text-base text-foreground mb-4">
          Last 30 Days Trend 📈
        </h3>
        {last30.length === 0 ? (
          <div data-ocid="weight-chart-empty" className="text-center py-10">
            <p className="text-3xl mb-2">📊</p>
            <p className="text-sm text-muted-foreground">
              No entries yet! Let's start logging, paw-some one! 🐾
            </p>
          </div>
        ) : (
          <WeightChart entries={last30} goalWeight={goalWeight} />
        )}
      </div>

      {/* History table */}
      <div className="card-cute border border-border/40">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-bold text-base text-foreground">
            All Entries
          </h3>
          <button
            type="button"
            onClick={() => setSortDesc(!sortDesc)}
            className="text-xs text-primary font-semibold hover:underline transition-smooth"
          >
            {sortDesc ? "Oldest first ↑" : "Newest first ↓"}
          </button>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
          </div>
        ) : sorted.length === 0 ? (
          <div data-ocid="weight-history-empty" className="text-center py-10">
            <p className="text-3xl mb-2">🐾</p>
            <p className="text-sm text-muted-foreground">
              No weight entries yet! Log your first one above 💕
            </p>
          </div>
        ) : (
          <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
            {sorted.map((entry: WeightEntry) => (
              <div
                key={entry.id}
                data-ocid={`weight-row-${entry.id}`}
                className="flex items-center justify-between bg-muted/30 rounded-xl px-4 py-3 hover:bg-muted/50 transition-smooth"
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">⚖️</span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {new Date(`${entry.date}T00:00:00`).toLocaleDateString(
                        "en-US",
                        {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        },
                      )}
                    </p>
                    {entry.note && (
                      <p className="text-xs text-muted-foreground truncate max-w-[200px]">
                        {entry.note}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge
                    variant="secondary"
                    className="text-sm font-bold rounded-xl px-3"
                  >
                    {entry.weightKg} kg
                  </Badge>
                  <button
                    type="button"
                    aria-label="Delete entry"
                    data-ocid={`weight-delete-${entry.id}`}
                    onClick={() => handleDelete(entry.id)}
                    disabled={deleteWeight.isPending}
                    className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
