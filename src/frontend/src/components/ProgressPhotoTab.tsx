import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  useAddPhotoEntry,
  useDeletePhotoEntry,
  useListPhotoEntries,
} from "@/hooks/useBackend";
import type { PhotoEntry } from "@/types";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Square,
  Trash2,
  X,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

const CELEBRATE_GIF = "https://media.giphy.com/media/Ov5NiLVXT8JEc/giphy.gif";
const ENCOURAGE_GIF =
  "https://media.giphy.com/media/BzyTuYCmvSORqs1ABM/giphy.gif";
const FALLBACK_GIF = "https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif";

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

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function monthsApart(isoA: string, isoB: string): number {
  const a = new Date(`${isoA}T00:00:00`);
  const b = new Date(`${isoB}T00:00:00`);
  return Math.abs(
    (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth()),
  );
}

function progressLabel(before: PhotoEntry, after: PhotoEntry): string {
  const months = monthsApart(before.date, after.date);
  const timeStr =
    months === 0 ? "Same month" : months === 1 ? "1 month" : `${months} months`;

  if (before.weightAtTime && after.weightAtTime) {
    const diff = after.weightAtTime - before.weightAtTime;
    const sign = diff <= 0 ? "" : "+";
    return `${timeStr} · ${sign}${diff.toFixed(1)} kg`;
  }
  return timeStr;
}

function PhotoCard({
  entry,
  isSelecting,
  isSelected,
  onToggleSelect,
  onDelete,
  isDeleting,
}: {
  entry: PhotoEntry;
  isSelecting: boolean;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  onDelete: (id: string) => void;
  isDeleting: boolean;
}) {
  return (
    <div
      data-ocid={`photo-card-${entry.id}`}
      className={`relative group rounded-2xl overflow-hidden border-2 transition-smooth shadow-soft ${
        isSelected
          ? "border-primary shadow-lg scale-[0.98]"
          : "border-transparent hover:border-border/60"
      }`}
    >
      <img
        src={entry.photoUrl}
        alt={`Aru on ${entry.date}`}
        className="w-full aspect-square object-cover"
      />
      <div className="absolute inset-0 bg-foreground/40 opacity-0 group-hover:opacity-100 transition-smooth flex flex-col justify-between p-3">
        {isSelecting && (
          <button
            type="button"
            aria-label={isSelected ? "Deselect photo" : "Select photo"}
            onClick={() => onToggleSelect(entry.id)}
            className="self-start text-white"
          >
            {isSelected ? (
              <CheckSquare className="w-6 h-6" />
            ) : (
              <Square className="w-6 h-6" />
            )}
          </button>
        )}
        <div className="flex justify-end mt-auto">
          <button
            type="button"
            aria-label="Delete photo"
            data-ocid={`photo-delete-${entry.id}`}
            onClick={() => onDelete(entry.id)}
            disabled={isDeleting}
            className="p-1.5 rounded-lg bg-destructive/80 text-white hover:bg-destructive transition-smooth"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      {isSelecting && (
        <button
          type="button"
          aria-label={isSelected ? "Deselect photo" : "Select photo"}
          onClick={() => onToggleSelect(entry.id)}
          className={`absolute top-2 left-2 w-6 h-6 rounded-md border-2 flex items-center justify-center ${
            isSelected
              ? "bg-primary border-primary text-primary-foreground"
              : "bg-card/80 border-white/60"
          }`}
        >
          {isSelected && <span className="text-xs font-bold">✓</span>}
        </button>
      )}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/70 to-transparent px-3 py-2">
        <p className="text-white text-xs font-semibold">
          {formatDate(entry.date)}
        </p>
        {entry.weightAtTime && (
          <p className="text-white/80 text-xs">{entry.weightAtTime} kg</p>
        )}
      </div>
    </div>
  );
}

/** Overlay badge pinned to a corner of a photo */
function OverlayBadge({
  children,
  position,
}: {
  children: React.ReactNode;
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}) {
  const cls = {
    "top-left": "top-2 left-2",
    "top-right": "top-2 right-2",
    "bottom-left": "bottom-2 left-2",
    "bottom-right": "bottom-2 right-2",
  }[position];
  return (
    <span
      className={`absolute ${cls} bg-black/60 text-white text-[10px] font-bold px-2 py-0.5 rounded-full backdrop-blur-sm pointer-events-none`}
    >
      {children}
    </span>
  );
}

/** A single before/after pair */
function BeforeAfterPair({
  before,
  after,
}: {
  before: PhotoEntry;
  after: PhotoEntry;
}) {
  const progress = progressLabel(before, after);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        {/* BEFORE */}
        <div className="relative">
          <img
            src={before.photoUrl}
            alt={`Before — ${formatDate(before.date)}`}
            className="w-full aspect-[3/4] object-cover rounded-2xl"
          />
          <OverlayBadge position="top-left">
            {formatDate(before.date)}
          </OverlayBadge>
          {before.weightAtTime && (
            <OverlayBadge position="top-right">
              {before.weightAtTime} kg
            </OverlayBadge>
          )}
          <OverlayBadge position="bottom-left">BEFORE</OverlayBadge>
          {before.note && (
            <div className="absolute bottom-2 right-2 max-w-[80%]">
              <span className="bg-black/60 text-white text-[9px] px-1.5 py-0.5 rounded backdrop-blur-sm line-clamp-1">
                {before.note}
              </span>
            </div>
          )}
        </div>

        {/* AFTER */}
        <div className="relative">
          <img
            src={after.photoUrl}
            alt={`After — ${formatDate(after.date)}`}
            className="w-full aspect-[3/4] object-cover rounded-2xl"
          />
          <OverlayBadge position="top-left">
            {formatDate(after.date)}
          </OverlayBadge>
          {after.weightAtTime && (
            <OverlayBadge position="top-right">
              {after.weightAtTime} kg
            </OverlayBadge>
          )}
          <OverlayBadge position="bottom-left">AFTER ✨</OverlayBadge>
          {after.note && (
            <div className="absolute bottom-2 right-2 max-w-[80%]">
              <span className="bg-black/60 text-white text-[9px] px-1.5 py-0.5 rounded backdrop-blur-sm line-clamp-1">
                {after.note}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Progress pill */}
      <div className="flex justify-center">
        <span className="inline-flex items-center gap-1.5 bg-primary/15 border border-primary/30 text-primary text-xs font-bold px-4 py-1.5 rounded-full">
          🐾 {progress}
        </span>
      </div>
    </div>
  );
}

/** Enhanced before/after carousel modal */
function BeforeAfterCarousel({
  entries,
  initialPair,
  onClose,
}: {
  entries: PhotoEntry[];
  initialPair: [PhotoEntry, PhotoEntry] | null;
  onClose: () => void;
}) {
  // Sort by date ascending
  const sorted = [...entries].sort((a, b) =>
    a.date < b.date ? -1 : a.date > b.date ? 1 : 0,
  );

  // Build all unique (before, after) pairs where before < after
  type Pair = [PhotoEntry, PhotoEntry];
  const pairs: Pair[] = [];
  for (let i = 0; i < sorted.length - 1; i++) {
    for (let j = i + 1; j < sorted.length; j++) {
      pairs.push([sorted[i], sorted[j]]);
    }
  }

  // Find initial index — default to oldest/newest (last pair)
  const defaultIdx = pairs.length - 1;
  const startIdx = initialPair
    ? pairs.findIndex(
        ([b, a]) => b.id === initialPair[0].id && a.id === initialPair[1].id,
      )
    : defaultIdx;
  const [pairIdx, setPairIdx] = useState(Math.max(0, startIdx));

  if (pairs.length === 0) return null;
  const [before, after] = pairs[pairIdx];

  return (
    <div
      data-ocid="before-after-carousel"
      className="fixed inset-0 z-50 bg-foreground/60 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="bg-card rounded-3xl border border-border/40 shadow-warm w-full max-w-lg overflow-hidden max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border/30 sticky top-0 bg-card z-10">
          <div>
            <h3 className="font-display font-bold text-lg text-foreground">
              Before & After ✨
            </h3>
            <p className="text-xs text-muted-foreground">
              Pair {pairIdx + 1} of {pairs.length}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close carousel"
            onClick={onClose}
            className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-smooth"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <BeforeAfterPair before={before} after={after} />

          {/* Navigation */}
          {pairs.length > 1 && (
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                aria-label="Previous pair"
                onClick={() => setPairIdx((i) => Math.max(0, i - 1))}
                disabled={pairIdx === 0}
                className="p-2 rounded-xl border border-border/50 text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-smooth disabled:opacity-30"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex gap-1">
                {pairs.map(([pb, pa], i) => (
                  <button
                    key={`${pb.id}-${pa.id}`}
                    type="button"
                    aria-label={`Go to pair ${i + 1}`}
                    onClick={() => setPairIdx(i)}
                    className={`w-2 h-2 rounded-full transition-smooth ${
                      i === pairIdx
                        ? "bg-primary scale-125"
                        : "bg-border hover:bg-muted-foreground/40"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                aria-label="Next pair"
                onClick={() =>
                  setPairIdx((i) => Math.min(pairs.length - 1, i + 1))
                }
                disabled={pairIdx === pairs.length - 1}
                className="p-2 rounded-xl border border-border/50 text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-smooth disabled:opacity-30"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* Motivational footer */}
          <div className="text-center space-y-2 pt-1">
            <img
              src={CELEBRATE_GIF}
              alt="Celebrating cat"
              className="w-20 h-20 rounded-2xl object-cover mx-auto"
              onError={handleGifError}
            />
            <p className="text-sm font-display font-bold text-primary">
              Look how far Aru has come! 🐾💕
            </p>
            <p className="text-xs text-muted-foreground">
              Every photo is proof of your dedication and strength. You're
              absolutely glowing! 🌸✨
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProgressPhotoTab() {
  const today = todayISO();
  const fileRef = useRef<HTMLInputElement>(null);
  const [date, setDate] = useState(today);
  const [note, setNote] = useState("");
  const [weightAtTime, setWeightAtTime] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const [isSelecting, setIsSelecting] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [showCarousel, setShowCarousel] = useState(false);
  const [carouselInitialPair, setCarouselInitialPair] = useState<
    [PhotoEntry, PhotoEntry] | null
  >(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const { data: photos = [], isLoading } = useListPhotoEntries();
  const addPhoto = useAddPhotoEntry();
  const deletePhoto = useDeletePhotoEntry();

  const sortedPhotos = [...photos].sort((a, b) =>
    a.date < b.date ? -1 : a.date > b.date ? 1 : 0,
  );

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setPreviewUrl(ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  }

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!previewUrl) {
      toast.error("Please select a photo first! 📸");
      return;
    }
    try {
      await addPhoto.mutateAsync({
        date,
        photoUrl: previewUrl,
        note: note || undefined,
        weightAtTime: weightAtTime ? Number(weightAtTime) : undefined,
      });
      toast.success("Progress photo saved! You're glowing! ✨🐱");
      setPreviewUrl(null);
      setNote("");
      setWeightAtTime("");
      if (fileRef.current) fileRef.current.value = "";
    } catch {
      toast.error("Couldn't save photo — try again 🐾");
    }
  }

  function handleToggleSelect(id: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else if (next.size < 2) next.add(id);
      else toast.error("Select exactly 2 photos to compare 📸");
      return next;
    });
  }

  function handleStartCompare() {
    if (selectedIds.size !== 2) {
      toast.error("Select exactly 2 photos to compare!");
      return;
    }
    const [id1, id2] = Array.from(selectedIds);
    const e1 = photos.find((p) => p.id === id1);
    const e2 = photos.find((p) => p.id === id2);
    if (e1 && e2) {
      const [before, after] = e1.date <= e2.date ? [e1, e2] : [e2, e1];
      setCarouselInitialPair([before, after]);
      setShowCarousel(true);
    }
  }

  function handleOpenAutoCarousel() {
    setCarouselInitialPair(null); // will default to oldest/newest
    setShowCarousel(true);
  }

  function handleDeleteRequest(id: string) {
    if (deleteConfirmId === id) {
      deletePhoto.mutate(id, {
        onSuccess: () => toast.success("Photo deleted 🗑️"),
        onError: () => toast.error("Couldn't delete — try again"),
      });
      setDeleteConfirmId(null);
    } else {
      setDeleteConfirmId(id);
      setTimeout(() => setDeleteConfirmId(null), 3000);
    }
  }

  return (
    <div className="space-y-6">
      {/* Cat encouragement */}
      <div className="card-cute border border-primary/20 flex items-center gap-4 bg-card">
        <img
          src={ENCOURAGE_GIF}
          alt="Encouraging cat"
          className="w-16 h-16 rounded-2xl object-cover shrink-0"
          onError={handleGifError}
        />
        <div>
          <p className="font-display font-bold text-foreground">
            Track Your Transformation! 📸✨
          </p>
          <p className="text-xs text-muted-foreground font-body mt-0.5">
            Progress photos are the best way to see how far you've come. Upload
            one regularly and watch yourself glow up! 🌸
          </p>
        </div>
      </div>

      {/* Upload form */}
      <form
        onSubmit={handleUpload}
        className="card-cute border border-border/40 space-y-4"
      >
        <div className="flex items-center gap-2 mb-1">
          <Camera className="w-5 h-5 text-primary" />
          <h3 className="font-display font-bold text-base text-foreground">
            Add Progress Photo 🌟
          </h3>
        </div>

        <div>
          <input
            ref={fileRef}
            id="photo-upload"
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleFileChange}
            className="sr-only"
          />
          <label
            htmlFor="photo-upload"
            data-ocid="photo-upload-trigger"
            className="flex flex-col items-center justify-center w-full h-36 rounded-2xl border-2 border-dashed border-primary/40 bg-primary/5 hover:bg-primary/10 cursor-pointer transition-smooth text-center px-4"
          >
            {previewUrl ? (
              <img
                src={previewUrl}
                alt="Preview"
                className="h-full max-w-full object-contain rounded-xl"
              />
            ) : (
              <>
                <Camera className="w-8 h-8 text-primary/60 mb-2" />
                <p className="text-sm font-semibold text-primary">
                  Tap to take or upload a photo 📸
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  JPG, PNG, or HEIC — phone camera works great!
                </p>
              </>
            )}
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
              Date
            </Label>
            <Input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="rounded-xl border-input"
              required
            />
          </div>
          <div>
            <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
              Weight (kg, optional)
            </Label>
            <Input
              type="number"
              step="0.1"
              placeholder="e.g. 63.5"
              value={weightAtTime}
              onChange={(e) => setWeightAtTime(e.target.value)}
              className="rounded-xl border-input"
            />
          </div>
          <div>
            <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
              Note (optional)
            </Label>
            <Input
              placeholder="e.g. After 4 weeks!"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="rounded-xl border-input"
            />
          </div>
        </div>

        <Button
          type="submit"
          data-ocid="photo-upload-submit"
          className="cute-button w-full sm:w-auto"
          disabled={addPhoto.isPending || !previewUrl}
        >
          {addPhoto.isPending ? (
            <Loader2 className="w-4 h-4 animate-spin mr-2" />
          ) : null}
          {addPhoto.isPending ? "Uploading..." : "Save Photo ✨"}
        </Button>
      </form>

      {/* Gallery */}
      <div className="card-cute border border-border/40">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <h3 className="font-display font-bold text-base text-foreground">
            Photo Gallery 🖼️
          </h3>
          {photos.length >= 2 && (
            <div className="flex gap-2 flex-wrap">
              <Button
                type="button"
                variant="outline"
                data-ocid="before-after-carousel-btn"
                onClick={handleOpenAutoCarousel}
                className="text-xs rounded-xl border-primary/30 text-primary hover:bg-primary/10"
              >
                Before/After Carousel 🎠
              </Button>
              {isSelecting ? (
                <>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setIsSelecting(false);
                      setSelectedIds(new Set());
                    }}
                    className="text-xs rounded-xl border-border/50"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="button"
                    data-ocid="compare-selected-btn"
                    onClick={handleStartCompare}
                    disabled={selectedIds.size !== 2}
                    className="text-xs cute-button"
                  >
                    Compare ({selectedIds.size}/2)
                  </Button>
                </>
              ) : (
                <Button
                  type="button"
                  variant="outline"
                  data-ocid="compare-mode-btn"
                  onClick={() => setIsSelecting(true)}
                  className="text-xs rounded-xl border-border/50 text-muted-foreground hover:text-foreground"
                >
                  Compare 2 🔍
                </Button>
              )}
            </div>
          )}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 gap-3">
            {(["sk1", "sk2", "sk3", "sk4"] as const).map((k) => (
              <Skeleton key={k} className="aspect-square rounded-2xl" />
            ))}
          </div>
        ) : photos.length === 0 ? (
          <div data-ocid="photo-gallery-empty" className="text-center py-12">
            <p className="text-4xl mb-3">📸</p>
            <p className="font-display font-bold text-foreground">
              No photos yet!
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Upload your first progress photo above to start tracking your
              transformation! 🌸
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {photos.map((entry) => (
              <PhotoCard
                key={entry.id}
                entry={entry}
                isSelecting={isSelecting}
                isSelected={selectedIds.has(entry.id)}
                onToggleSelect={handleToggleSelect}
                onDelete={handleDeleteRequest}
                isDeleting={deletePhoto.isPending && deleteConfirmId === null}
              />
            ))}
          </div>
        )}

        {deleteConfirmId && (
          <p className="text-xs text-center text-destructive mt-3 animate-pulse">
            Click delete again to confirm! ⚠️
          </p>
        )}

        {/* Quick preview: oldest → newest */}
        {sortedPhotos.length >= 2 && !isSelecting && (
          <div className="mt-5 pt-4 border-t border-border/30">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-wide">
                Latest Transformation Snapshot
              </p>
            </div>
            <BeforeAfterPair
              before={sortedPhotos[0]}
              after={sortedPhotos[sortedPhotos.length - 1]}
            />
            <button
              type="button"
              data-ocid="expand-carousel-btn"
              onClick={handleOpenAutoCarousel}
              className="mt-3 w-full text-xs font-semibold text-primary hover:underline flex items-center justify-center gap-1 transition-smooth"
            >
              See all {photos.length >= 3 ? "pairs" : "comparisons"} in full
              carousel →
            </button>
          </div>
        )}
      </div>

      {/* Before/After Carousel modal */}
      {showCarousel && photos.length >= 2 && (
        <BeforeAfterCarousel
          entries={photos}
          initialPair={carouselInitialPair}
          onClose={() => {
            setShowCarousel(false);
            setCarouselInitialPair(null);
            setIsSelecting(false);
            setSelectedIds(new Set());
          }}
        />
      )}
    </div>
  );
}
