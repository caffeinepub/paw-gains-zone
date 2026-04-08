import { createActor } from "@/backend";
import type { WaterEntry, WaterEntryInput } from "@/backend.d.ts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

function useBackendActor() {
  return useActor(createActor);
}

function useListWaterEntries() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<WaterEntry[]>({
    queryKey: ["waterEntries"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listWaterEntries();
    },
    enabled: !!actor && !isFetching,
  });
}

function useGetWaterByDate(date: string) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<WaterEntry | null>({
    queryKey: ["waterByDate", date],
    queryFn: async () => {
      if (!actor || !date) return null;
      return actor.getWaterEntryByDate(date);
    },
    enabled: !!actor && !isFetching && !!date,
  });
}

function useAddWaterEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: WaterEntryInput) => {
      if (!actor) throw new Error("Not connected");
      return actor.addWaterEntry(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["waterEntries"] });
      qc.invalidateQueries({ queryKey: ["waterByDate"] });
    },
  });
}

function useUpdateWaterEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, glasses }: { id: bigint; glasses: bigint }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateWaterEntry(id, glasses);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["waterEntries"] });
      qc.invalidateQueries({ queryKey: ["waterByDate"] });
    },
  });
}

function useDeleteWaterEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteWaterEntry(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["waterEntries"] });
      qc.invalidateQueries({ queryKey: ["waterByDate"] });
    },
  });
}

export function WaterLogTab() {
  const today = todayISO();
  const [date, setDate] = useState(today);
  const [glasses, setGlasses] = useState("8");

  const { data: allEntries = [], isLoading } = useListWaterEntries();
  const { data: existingEntry } = useGetWaterByDate(date);
  const addWater = useAddWaterEntry();
  const updateWater = useUpdateWaterEntry();
  const deleteWater = useDeleteWaterEntry();

  // Weekly summary
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 6);
  const weekTotal = allEntries
    .filter((e) => new Date(e.date) >= weekAgo)
    .reduce((sum, e) => sum + Number(e.glasses), 0);

  const sorted = [...allEntries].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const glassesNum = Number(glasses);
    if (!glassesNum || glassesNum < 1) return;
    try {
      if (existingEntry) {
        await updateWater.mutateAsync({
          id: existingEntry.id,
          glasses: BigInt(glassesNum),
        });
        toast.success("Water log updated! 💧 Stay hydrated, cutie!");
      } else {
        await addWater.mutateAsync({ date, glasses: BigInt(glassesNum) });
        toast.success("Water logged! 💧 You're glowing!");
      }
    } catch {
      toast.error("Couldn't save — try again 🐾");
    }
  }

  async function handleDelete(id: bigint) {
    try {
      await deleteWater.mutateAsync(id);
      toast.success("Entry removed 🗑️");
    } catch {
      toast.error("Couldn't delete — try again");
    }
  }

  const isPending = addWater.isPending || updateWater.isPending;

  return (
    <div className="space-y-6">
      {/* Weekly summary */}
      <div className="card-cute border border-border/40 flex items-center gap-4 flex-wrap">
        <span className="text-3xl">💧</span>
        <div>
          <p className="text-xs text-muted-foreground font-body">
            This week's total
          </p>
          <p className="font-display font-bold text-2xl text-foreground">
            {weekTotal}{" "}
            <span className="text-base font-normal text-muted-foreground">
              glasses
            </span>
          </p>
        </div>
        <Badge
          variant="secondary"
          className="rounded-xl px-3 py-1 text-sm ml-auto"
        >
          Goal: 8/day 💦
        </Badge>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="card-cute border border-border/40 space-y-4"
      >
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xl">🐱</span>
          <h3 className="font-display font-bold text-base text-foreground">
            {existingEntry ? "Update Today's Water 💧" : "Log Water Intake 💧"}
          </h3>
        </div>
        {existingEntry && (
          <p className="text-xs text-muted-foreground bg-muted/40 rounded-xl px-3 py-2">
            You already logged{" "}
            <strong>{Number(existingEntry.glasses)} glasses</strong> for{" "}
            {date === today ? "today" : date}. Updating will replace it! 🔄
          </p>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
              Glasses of water (1–15)
            </Label>
            <Input
              data-ocid="water-glasses-input"
              type="number"
              min={1}
              max={15}
              placeholder="8"
              value={glasses}
              onChange={(e) => setGlasses(e.target.value)}
              className="rounded-xl border-input"
              required
            />
          </div>
        </div>
        <Button
          data-ocid="water-submit-btn"
          type="submit"
          className="cute-button w-full sm:w-auto"
          disabled={isPending}
        >
          {isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
          {isPending
            ? "Saving..."
            : existingEntry
              ? "Update Log 💧"
              : "Log Water 💧"}
        </Button>
      </form>

      {/* History list */}
      <div className="card-cute border border-border/40">
        <h3 className="font-display font-bold text-base text-foreground mb-4">
          Water Log History 📅
        </h3>
        {isLoading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
          </div>
        ) : sorted.length === 0 ? (
          <div data-ocid="water-list-empty" className="text-center py-10">
            <p className="text-3xl mb-2">💧</p>
            <p className="text-sm text-muted-foreground">
              No water logs yet! Start logging to see your hydration streak 🌊
            </p>
          </div>
        ) : (
          <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
            {sorted.map((entry) => (
              <div
                key={String(entry.id)}
                data-ocid={`water-row-${entry.id}`}
                className="flex items-center justify-between bg-muted/30 rounded-xl px-4 py-3 hover:bg-muted/50 transition-smooth"
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">💧</span>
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
                </div>
                <div className="flex items-center gap-3">
                  <Badge
                    variant="secondary"
                    className="text-sm font-bold rounded-xl px-3"
                  >
                    {Number(entry.glasses)} 🥤
                  </Badge>
                  <button
                    type="button"
                    aria-label="Delete entry"
                    data-ocid={`water-delete-${entry.id}`}
                    onClick={() => handleDelete(entry.id)}
                    disabled={deleteWater.isPending}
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
