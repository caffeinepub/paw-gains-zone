import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  useJournalEntryByDate,
  useUpsertJournalEntry,
} from "@/hooks/useBackend";
import { useState } from "react";
import { toast } from "sonner";

const JOURNAL_GIF = "https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif";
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

interface JournalPreviewWidgetProps {
  today: string;
}

export function JournalPreviewWidget({ today }: JournalPreviewWidgetProps) {
  const { data: entry, isLoading } = useJournalEntryByDate(today);
  const upsert = useUpsertJournalEntry();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");

  function startEdit() {
    setDraft(entry?.content ?? "");
    setEditing(true);
  }

  async function handleSave() {
    if (!draft.trim()) return;
    try {
      await upsert.mutateAsync({ date: today, content: draft.trim() });
      toast.success("Journal saved! 📝 You're doing great!");
      setEditing(false);
    } catch {
      toast.error("Couldn't save your journal — try again!");
    }
  }

  function handleCancel() {
    setEditing(false);
    setDraft("");
  }

  const preview = entry?.content
    ? entry.content.length > 120
      ? `${entry.content.slice(0, 120)}…`
      : entry.content
    : null;

  return (
    <div
      className="card-cute border border-secondary/30 space-y-4"
      data-ocid="journal-preview-widget"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-display font-bold text-base text-foreground flex items-center gap-2">
          <span>📔</span> Today's Journal
        </h3>
        {!editing && (
          <Button
            type="button"
            data-ocid="journal-edit-btn"
            onClick={startEdit}
            variant="outline"
            className="rounded-2xl text-xs border-secondary/40 text-foreground hover:bg-secondary/20"
          >
            {entry ? "✏️ Edit" : "✍️ Write"}
          </Button>
        )}
      </div>

      {isLoading ? (
        <div className="space-y-2">
          <div className="h-4 bg-muted/40 rounded animate-pulse w-full" />
          <div className="h-4 bg-muted/40 rounded animate-pulse w-3/4" />
        </div>
      ) : editing ? (
        <div className="space-y-3">
          <div className="flex items-center gap-3 bg-secondary/10 rounded-xl p-3 border border-secondary/20">
            <img
              src={JOURNAL_GIF}
              alt="Cat typing gif"
              className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
              onError={handleGifError}
            />
            <p className="text-xs text-muted-foreground italic">
              Type away, Aru — this is your safe space! 💜
            </p>
          </div>
          <Textarea
            data-ocid="journal-textarea"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="How are you feeling today? What's on your mind? ✨"
            className="min-h-28 rounded-xl border-secondary/30 bg-background/80 text-sm resize-none focus:border-secondary"
            autoFocus
          />
          <div className="flex gap-2">
            <Button
              type="button"
              data-ocid="journal-save-btn"
              onClick={handleSave}
              disabled={upsert.isPending || !draft.trim()}
              className="cute-button flex-1 text-sm py-2"
            >
              {upsert.isPending ? "Saving…" : "💾 Save"}
            </Button>
            <Button
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="rounded-2xl border-border/40 text-muted-foreground"
            >
              Cancel
            </Button>
          </div>
        </div>
      ) : preview ? (
        <button
          type="button"
          className="w-full text-left bg-secondary/10 rounded-xl p-4 border border-secondary/20 cursor-pointer hover:bg-secondary/20 transition-smooth"
          onClick={startEdit}
          data-ocid="journal-preview-text"
        >
          <p className="text-sm text-foreground leading-relaxed italic">
            "{preview}"
          </p>
        </button>
      ) : (
        <button
          type="button"
          className="w-full flex flex-col items-center gap-3 py-4 text-center cursor-pointer"
          onClick={startEdit}
          data-ocid="journal-empty-state"
        >
          <span className="text-4xl">✍️</span>
          <p className="text-sm text-muted-foreground">
            No entry yet today — write your thoughts! ✍️
          </p>
        </button>
      )}
    </div>
  );
}
