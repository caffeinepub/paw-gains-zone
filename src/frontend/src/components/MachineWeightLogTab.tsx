import { createActor } from "@/backend";
import type {
  MachineWeightEntry,
  MachineWeightEntryInput,
} from "@/backend.d.ts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, Trash2, Trophy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

function useBackendActor() {
  return useActor(createActor);
}

function useListMachineEntries() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<MachineWeightEntry[]>({
    queryKey: ["machineEntries"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMachineWeightEntries();
    },
    enabled: !!actor && !isFetching,
  });
}

function useMachineEntriesByMachine(machineName: string) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<MachineWeightEntry[]>({
    queryKey: ["machineByName", machineName],
    queryFn: async () => {
      if (!actor || !machineName) return [];
      return actor.getMachineWeightEntriesByMachine(machineName);
    },
    enabled: !!actor && !isFetching && !!machineName,
  });
}

function useAddMachineEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: MachineWeightEntryInput) => {
      if (!actor) throw new Error("Not connected");
      return actor.addMachineWeightEntry(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["machineEntries"] });
      qc.invalidateQueries({ queryKey: ["machineByName"] });
    },
  });
}

function useDeleteMachineEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteMachineWeightEntry(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["machineEntries"] });
      qc.invalidateQueries({ queryKey: ["machineByName"] });
    },
  });
}

/** Mini SVG line chart for machine progress */
function MachineProgressChart({
  entries,
}: {
  entries: MachineWeightEntry[];
}) {
  const sorted = [...entries].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  );

  if (sorted.length < 2) {
    return (
      <div className="flex items-center justify-center h-24 text-muted-foreground text-sm">
        Log at least 2 entries to see the progress chart 📈
      </div>
    );
  }

  const weights = sorted.map((e) => e.weightKg);
  const minVal = Math.min(...weights) - 1;
  const maxVal = Math.max(...weights) + 1;
  const range = maxVal - minVal || 1;
  const W = 600;
  const H = 120;
  const padX = 36;
  const padY = 10;

  const xOf = (i: number) => padX + (i / (sorted.length - 1)) * (W - padX * 2);
  const yOf = (val: number) => padY + ((maxVal - val) / range) * (H - padY * 2);

  const linePath = sorted
    .map((e, i) => `${i === 0 ? "M" : "L"} ${xOf(i)} ${yOf(e.weightKg)}`)
    .join(" ");

  const areaPath = `${linePath} L ${xOf(sorted.length - 1)} ${H - padY} L ${xOf(0)} ${H - padY} Z`;

  const labelIndices = [
    0,
    Math.floor(sorted.length / 2),
    sorted.length - 1,
  ].filter((v, i, arr) => arr.indexOf(v) === i);

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${W} ${H + 22}`}
        className="w-full h-auto"
        aria-label="Machine weight chart"
        role="img"
      >
        <defs>
          <linearGradient id="machineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor="oklch(0.8 0.12 280)"
              stopOpacity="0.3"
            />
            <stop
              offset="100%"
              stopColor="oklch(0.8 0.12 280)"
              stopOpacity="0"
            />
          </linearGradient>
        </defs>
        <path d={areaPath} fill="url(#machineGrad)" />
        <path
          d={linePath}
          fill="none"
          stroke="oklch(0.8 0.12 280)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {sorted.map((e, i) => (
          <circle
            key={String(e.id)}
            cx={xOf(i)}
            cy={yOf(e.weightKg)}
            r="3.5"
            fill="oklch(0.8 0.12 280)"
            stroke="white"
            strokeWidth="1.5"
          />
        ))}
        {labelIndices.map((i) => (
          <text
            key={i}
            x={xOf(i)}
            y={H + 16}
            textAnchor="middle"
            fontSize="9"
            fill="oklch(0.5 0.02 280)"
            fontFamily="Inter, sans-serif"
          >
            {new Date(`${sorted[i].date}T00:00:00`).toLocaleDateString(
              "en-US",
              { month: "short", day: "numeric" },
            )}
          </text>
        ))}
        {[minVal + 1, (minVal + maxVal) / 2, maxVal - 1].map((val) => (
          <text
            key={val}
            x={padX - 4}
            y={yOf(val) + 4}
            textAnchor="end"
            fontSize="9"
            fill="oklch(0.5 0.02 280)"
            fontFamily="Inter, sans-serif"
          >
            {val.toFixed(1)}
          </text>
        ))}
      </svg>
    </div>
  );
}

export function MachineWeightLogTab() {
  const today = todayISO();
  const [date, setDate] = useState(today);
  const [machineName, setMachineName] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [sets, setSets] = useState("3");
  const [reps, setReps] = useState("12");
  const [notes, setNotes] = useState("");
  const [selectedMachine, setSelectedMachine] = useState("");

  const { data: allEntries = [], isLoading } = useListMachineEntries();
  const { data: machineHistory = [] } =
    useMachineEntriesByMachine(selectedMachine);
  const addEntry = useAddMachineEntry();
  const deleteEntry = useDeleteMachineEntry();

  const sorted = [...allEntries].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  // Get unique machine names for dropdown
  const machineNames = [
    ...new Set(allEntries.map((e) => e.machineName)),
  ].sort();

  // PR per machine
  const prMap: Record<string, number> = {};
  for (const e of allEntries) {
    if (!prMap[e.machineName] || e.weightKg > prMap[e.machineName]) {
      prMap[e.machineName] = e.weightKg;
    }
  }

  const historyPR =
    machineHistory.length > 0
      ? Math.max(...machineHistory.map((e) => e.weightKg))
      : null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!machineName || !weightKg) return;
    try {
      await addEntry.mutateAsync({
        date,
        machineName: machineName.trim(),
        weightKg: Number(weightKg),
        sets: BigInt(Number(sets)),
        reps: BigInt(Number(reps)),
        notes: notes.trim(),
      });
      toast.success("Machine entry logged! 🏋️ You're getting stronger!");
      setWeightKg("");
      setNotes("");
    } catch {
      toast.error("Couldn't save — try again 🐾");
    }
  }

  async function handleDelete(id: bigint) {
    try {
      await deleteEntry.mutateAsync(id);
      toast.success("Entry removed 🗑️");
    } catch {
      toast.error("Couldn't delete — try again");
    }
  }

  return (
    <div className="space-y-6">
      {/* Add form */}
      <form
        onSubmit={handleSubmit}
        className="card-cute border border-border/40 space-y-4 bg-secondary/15"
      >
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xl">🐱</span>
          <h3 className="font-display font-bold text-base text-foreground">
            Log Machine / Exercise 🏋️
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
          <div className="sm:col-span-2">
            <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
              Machine / Exercise Name
            </Label>
            <Input
              data-ocid="machine-name-input"
              type="text"
              placeholder="e.g. Leg Press, Lat Pulldown"
              value={machineName}
              onChange={(e) => setMachineName(e.target.value)}
              className="rounded-xl border-input"
              list="machine-names-list"
              required
            />
            <datalist id="machine-names-list">
              {machineNames.map((n) => (
                <option key={n} value={n} />
              ))}
            </datalist>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
              Weight (kg)
            </Label>
            <Input
              data-ocid="machine-weight-input"
              type="number"
              step="0.5"
              min={0}
              placeholder="e.g. 40"
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
              className="rounded-xl border-input"
              required
            />
          </div>
          <div>
            <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
              Sets
            </Label>
            <Input
              type="number"
              min={1}
              max={20}
              value={sets}
              onChange={(e) => setSets(e.target.value)}
              className="rounded-xl border-input"
            />
          </div>
          <div>
            <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
              Reps
            </Label>
            <Input
              type="number"
              min={1}
              max={100}
              value={reps}
              onChange={(e) => setReps(e.target.value)}
              className="rounded-xl border-input"
            />
          </div>
        </div>
        <div>
          <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
            Notes (optional)
          </Label>
          <Textarea
            placeholder="How did it feel? Any adjustments? 💪"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="rounded-xl border-input text-sm min-h-[56px] resize-none"
          />
        </div>
        <Button
          data-ocid="machine-submit-btn"
          type="submit"
          className="cute-button w-full sm:w-auto"
          disabled={addEntry.isPending}
        >
          {addEntry.isPending ? (
            <Loader2 className="w-4 h-4 animate-spin mr-2" />
          ) : null}
          {addEntry.isPending ? "Saving..." : "Add Entry 🏋️"}
        </Button>
      </form>

      {/* Progress chart by machine */}
      {machineNames.length > 0 && (
        <div className="card-cute border border-border/40 bg-secondary/15">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <h3 className="font-display font-bold text-base text-foreground">
              Progress by Machine 📈
            </h3>
            <select
              data-ocid="machine-select-progress"
              value={selectedMachine}
              onChange={(e) => setSelectedMachine(e.target.value)}
              className="rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="">Pick a machine…</option>
              {machineNames.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
          {selectedMachine ? (
            <>
              {historyPR !== null && (
                <div className="flex items-center gap-2 mb-3 bg-card rounded-xl px-3 py-2 border border-border/40 w-fit">
                  <Trophy className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm font-bold text-foreground">
                    PR: {historyPR} kg 🏆
                  </span>
                </div>
              )}
              <MachineProgressChart entries={machineHistory} />
            </>
          ) : (
            <p className="text-sm text-muted-foreground text-center py-6">
              Select a machine above to see your progress chart 💪
            </p>
          )}
        </div>
      )}

      {/* History list */}
      <div className="card-cute border border-border/40 bg-secondary/15">
        <h3 className="font-display font-bold text-base text-foreground mb-4">
          All Machine Entries 🗂️
        </h3>
        {isLoading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
          </div>
        ) : sorted.length === 0 ? (
          <div data-ocid="machine-list-empty" className="text-center py-10">
            <p className="text-3xl mb-2">🏋️</p>
            <p className="text-sm text-muted-foreground">
              No machine entries yet! Log your first lift above 💕
            </p>
          </div>
        ) : (
          <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
            {sorted.map((entry) => {
              const isPR = prMap[entry.machineName] === entry.weightKg;
              return (
                <div
                  key={String(entry.id)}
                  data-ocid={`machine-row-${entry.id}`}
                  className="flex items-center justify-between bg-muted/30 rounded-xl px-4 py-3 hover:bg-muted/50 transition-smooth gap-2 flex-wrap"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-lg shrink-0">🏋️</span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <p className="text-sm font-bold text-foreground">
                          {entry.machineName}
                        </p>
                        {isPR && (
                          <Badge className="text-xs px-1.5 py-0 rounded-lg bg-pink-100 text-pink-700 border border-pink-200">
                            🏆 PR
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {new Date(`${entry.date}T00:00:00`).toLocaleDateString(
                          "en-US",
                          {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          },
                        )}
                        {entry.notes ? ` · ${entry.notes}` : ""}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Badge
                      variant="secondary"
                      className="text-sm font-bold rounded-xl px-3"
                    >
                      {entry.weightKg} kg
                    </Badge>
                    <Badge
                      variant="outline"
                      className="text-xs rounded-xl px-2"
                    >
                      {Number(entry.sets)}×{Number(entry.reps)}
                    </Badge>
                    <button
                      type="button"
                      aria-label="Delete entry"
                      data-ocid={`machine-delete-${entry.id}`}
                      onClick={() => handleDelete(entry.id)}
                      disabled={deleteEntry.isPending}
                      className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
