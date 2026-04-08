import { createActor } from "@/backend";
import type { JournalEntry, JournalEntryInput } from "@/backend.d.ts";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ChevronDown, ChevronUp, Loader2, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

function useBackendActor() {
  return useActor(createActor);
}

function useListJournalEntries() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<JournalEntry[]>({
    queryKey: ["journalEntries"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listJournalEntries();
    },
    enabled: !!actor && !isFetching,
  });
}

function useGetJournalByDate(date: string) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<JournalEntry | null>({
    queryKey: ["journalByDate", date],
    queryFn: async () => {
      if (!actor || !date) return null;
      return actor.getJournalEntryByDate(date);
    },
    enabled: !!actor && !isFetching && !!date,
  });
}

function useUpsertJournalEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: JournalEntryInput) => {
      if (!actor) throw new Error("Not connected");
      return actor.upsertJournalEntry(input);
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["journalEntries"] });
      qc.invalidateQueries({ queryKey: ["journalByDate", vars.date] });
    },
  });
}

function useDeleteJournalEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (date: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteJournalEntry(date);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["journalEntries"] });
      qc.invalidateQueries({ queryKey: ["journalByDate"] });
    },
  });
}

const CAT_GIF = "https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif";
const FALLBACK_GIF = "https://media.giphy.com/media/Ov5NiLVXT8JEc/giphy.gif";

function handleGifError(e: React.SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget;
  if (img.src !== FALLBACK_GIF) {
    img.src = FALLBACK_GIF;
  } else {
    img.style.display = "none";
    const fallback = document.createElement("div");
    fallback.className =
      "flex items-center justify-center text-3xl w-full h-full";
    fallback.textContent = "🐱";
    img.parentNode?.insertBefore(fallback, img);
  }
}

export function JournalTab() {
  const today = todayISO();
  const [content, setContent] = useState("");
  const [initialized, setInitialized] = useState(false);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());

  const { data: allEntries = [], isLoading } = useListJournalEntries();
  const { data: todayEntry } = useGetJournalByDate(today);
  const upsertEntry = useUpsertJournalEntry();
  const deleteEntry = useDeleteJournalEntry();

  // Initialize textarea with today's existing content
  if (todayEntry && !initialized) {
    setContent(todayEntry.content);
    setInitialized(true);
  }
  if (!todayEntry && initialized && content === "") {
    setInitialized(false);
  }

  const pastEntries = [...allEntries]
    .filter((e) => e.date !== today)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  async function handleSave() {
    if (!content.trim()) {
      toast.error("Write something first! Your thoughts matter 💕");
      return;
    }
    try {
      await upsertEntry.mutateAsync({ date: today, content: content.trim() });
      toast.success("Journal saved! 📓 Keep expressing yourself, Aru!");
    } catch {
      toast.error("Couldn't save — try again 🐾");
    }
  }

  function handleBlur() {
    if (content.trim()) {
      upsertEntry.mutate({ date: today, content: content.trim() });
    }
  }

  async function handleDelete(date: string) {
    try {
      await deleteEntry.mutateAsync(date);
      toast.success("Entry removed 🗑️");
    } catch {
      toast.error("Couldn't delete — try again");
    }
  }

  function toggleExpand(id: string) {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="space-y-6">
      {/* Today's entry card */}
      <div className="card-cute border border-border/40 space-y-4 bg-secondary/15">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-xl">📓</span>
            <div>
              <h3 className="font-display font-bold text-base text-foreground">
                Today's Journal Entry
              </h3>
              <p className="text-xs text-muted-foreground">
                {new Date(`${today}T00:00:00`).toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>
          {/* Cat GIF decoration */}
          <img
            src={CAT_GIF}
            alt="Typing cat"
            className="w-14 h-14 rounded-xl object-cover shadow-soft shrink-0"
            onError={handleGifError}
          />
        </div>

        <Textarea
          data-ocid="journal-textarea-today"
          placeholder="What's on your mind today, Aru? 🌸 Write anything — achievements, feelings, thoughts, dreams... This is your safe space! 💕"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onBlur={handleBlur}
          className="rounded-xl border-input text-sm min-h-[140px] resize-none leading-relaxed"
        />

        <div className="flex items-center justify-between gap-3 flex-wrap">
          <p className="text-xs text-muted-foreground">
            {upsertEntry.isPending ? (
              <span className="flex items-center gap-1">
                <Loader2 className="w-3 h-3 animate-spin" /> Auto-saving…
              </span>
            ) : todayEntry ? (
              "✅ Auto-saved"
            ) : (
              "Auto-saves when you click away 🐾"
            )}
          </p>
          <Button
            data-ocid="journal-save-btn"
            type="button"
            onClick={handleSave}
            className="cute-button"
            disabled={upsertEntry.isPending}
          >
            {upsertEntry.isPending ? (
              <Loader2 className="w-4 h-4 animate-spin mr-2" />
            ) : null}
            Save today's entry 💕
          </Button>
        </div>
      </div>

      {/* Past entries */}
      <div className="card-cute border border-border/40 bg-secondary/15">
        <h3 className="font-display font-bold text-base text-foreground mb-4">
          Past Entries 📚
        </h3>
        {isLoading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
          </div>
        ) : pastEntries.length === 0 ? (
          <div data-ocid="journal-list-empty" className="text-center py-10">
            <p className="text-3xl mb-2">📓</p>
            <p className="text-sm text-muted-foreground">
              No past entries yet! Write today's first entry above 💕
            </p>
          </div>
        ) : (
          <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
            {pastEntries.map((entry) => {
              const id = String(entry.id);
              const isExpanded = expandedIds.has(id);
              const preview = entry.content.slice(0, 100);
              const hasMore = entry.content.length > 100;

              return (
                <div
                  key={id}
                  data-ocid={`journal-row-${id}`}
                  className="bg-muted/30 rounded-xl px-4 py-3 hover:bg-muted/50 transition-smooth"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-muted-foreground mb-1">
                        {new Date(`${entry.date}T00:00:00`).toLocaleDateString(
                          "en-US",
                          {
                            weekday: "short",
                            month: "long",
                            day: "numeric",
                            year: "numeric",
                          },
                        )}
                      </p>
                      <p className="text-sm text-foreground whitespace-pre-wrap break-words leading-relaxed">
                        {isExpanded ? entry.content : preview}
                        {!isExpanded && hasMore && (
                          <span className="text-muted-foreground">…</span>
                        )}
                      </p>
                      {hasMore && (
                        <button
                          type="button"
                          onClick={() => toggleExpand(id)}
                          className="mt-1.5 flex items-center gap-1 text-xs text-primary font-semibold hover:underline transition-smooth"
                        >
                          {isExpanded ? (
                            <>
                              <ChevronUp className="w-3 h-3" /> Show less
                            </>
                          ) : (
                            <>
                              <ChevronDown className="w-3 h-3" /> Read more
                            </>
                          )}
                        </button>
                      )}
                    </div>
                    <button
                      type="button"
                      aria-label="Delete journal entry"
                      data-ocid={`journal-delete-${id}`}
                      onClick={() => handleDelete(entry.date)}
                      disabled={deleteEntry.isPending}
                      className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth shrink-0"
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
