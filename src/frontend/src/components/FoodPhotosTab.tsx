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
import {
  useAddFoodEntry,
  useAnalyzeFoodPhoto,
  useFoodEntriesByDate,
} from "@/hooks/useBackend";
import type { FoodEntry } from "@/types";
import { Camera, ImageIcon, Loader2, Sparkles, X } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

const SNIFF_GIF = "https://media.giphy.com/media/ICOgUNjpvO0PC/giphy.gif";
const CONFUSED_GIF = "https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif";
const FALLBACK_GIF = "https://media.giphy.com/media/Ov5NiLVXT8JEc/giphy.gif";

function handleGifError(e: React.SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget;
  if (img.src !== FALLBACK_GIF) {
    img.src = FALLBACK_GIF;
  } else {
    img.style.display = "none";
    const fallback = document.createElement("div");
    fallback.className =
      "flex items-center justify-center text-4xl w-full h-full";
    fallback.textContent = "🐱";
    img.parentNode?.insertBefore(fallback, img);
  }
}

type MealType = FoodEntry["mealType"];

const MEAL_TYPES: { id: MealType; label: string; emoji: string }[] = [
  { id: "breakfast", label: "Breakfast", emoji: "🌅" },
  { id: "lunch", label: "Lunch", emoji: "☀️" },
  { id: "dinner", label: "Dinner", emoji: "🌙" },
  { id: "snack", label: "Snack", emoji: "🍬" },
];

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

interface PhotoEntry extends FoodEntry {
  photoUrl: string;
}

interface CaptureFormState {
  name: string;
  calories: string;
  proteinG: string;
  carbsG: string;
  fatG: string;
  mealType: MealType;
}

// tracks which fields were AI-filled and haven't been manually edited
type AiFilledFields = Set<keyof CaptureFormState>;

const EMPTY_CAPTURE: CaptureFormState = {
  name: "",
  calories: "",
  proteinG: "",
  carbsG: "",
  fatG: "",
  mealType: "lunch",
};

type AnalysisState = "idle" | "analyzing" | "done" | "failed";

export function FoodPhotosTab() {
  const today = todayISO();
  const [selectedDate, setSelectedDate] = useState(today);
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);
  const [showCapture, setShowCapture] = useState(false);
  const [captureForm, setCaptureForm] =
    useState<CaptureFormState>(EMPTY_CAPTURE);
  const [aiFilledFields, setAiFilledFields] = useState<AiFilledFields>(
    new Set(),
  );
  const [analysisState, setAnalysisState] = useState<AnalysisState>("idle");
  const [showRetryModal, setShowRetryModal] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoEntry | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const retryInputRef = useRef<HTMLInputElement>(null);

  const { data: entries = [], isLoading } = useFoodEntriesByDate(selectedDate);
  const addFood = useAddFoodEntry();
  const analyzePhoto = useAnalyzeFoodPhoto();

  const photoEntries = entries.filter((e): e is PhotoEntry => !!e.photoUrl);

  function setField<K extends keyof CaptureFormState>(
    key: K,
    value: CaptureFormState[K],
  ) {
    setCaptureForm((prev) => ({ ...prev, [key]: value }));
    // Mark as manually edited — remove AI badge for this field
    setAiFilledFields((prev) => {
      const next = new Set(prev);
      next.delete(key);
      return next;
    });
  }

  function extractBase64AndType(dataUrl: string): {
    base64: string;
    mediaType: string;
  } {
    // data:image/jpeg;base64,/9j/4AAQ...
    const match = dataUrl.match(/^data:([^;]+);base64,(.+)$/);
    if (!match) return { base64: dataUrl, mediaType: "image/jpeg" };
    return { base64: match[2], mediaType: match[1] };
  }

  async function runAiAnalysis(dataUrl: string) {
    setAnalysisState("analyzing");
    const { base64, mediaType } = extractBase64AndType(dataUrl);
    try {
      const result = await analyzePhoto.mutateAsync({
        photoBase64: base64,
        mediaType,
      });
      const isFailed =
        result.confidence === "failed" ||
        (result.calories === 0 && result.foodName === "unknown");

      if (isFailed) {
        setAnalysisState("failed");
        setShowRetryModal(true);
        return;
      }

      // Pre-fill the form with AI results
      const filled: CaptureFormState = {
        name: result.foodName || "",
        calories: result.calories > 0 ? String(result.calories) : "",
        proteinG: result.proteinG > 0 ? String(result.proteinG) : "",
        carbsG: result.carbsG > 0 ? String(result.carbsG) : "",
        fatG: result.fatG > 0 ? String(result.fatG) : "",
        mealType: "lunch",
      };
      setCaptureForm(filled);
      // mark all non-empty numeric fields as AI-filled
      const aiFields: AiFilledFields = new Set();
      if (filled.name) aiFields.add("name");
      if (filled.calories) aiFields.add("calories");
      if (filled.proteinG) aiFields.add("proteinG");
      if (filled.carbsG) aiFields.add("carbsG");
      if (filled.fatG) aiFields.add("fatG");
      setAiFilledFields(aiFields);
      setAnalysisState("done");
      setShowCapture(true);
    } catch {
      setAnalysisState("failed");
      setShowRetryModal(true);
    }
  }

  function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result;
      if (typeof result === "string") {
        setPhotoDataUrl(result);
        setShowCapture(false);
        setCaptureForm(EMPTY_CAPTURE);
        setAiFilledFields(new Set());
        setAnalysisState("idle");
        runAiAnalysis(result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  function handleRetryInputSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setShowRetryModal(false);
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result;
      if (typeof result === "string") {
        setPhotoDataUrl(result);
        setShowCapture(false);
        setCaptureForm(EMPTY_CAPTURE);
        setAiFilledFields(new Set());
        setAnalysisState("idle");
        runAiAnalysis(result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  function handleEnterManually() {
    setShowRetryModal(false);
    setCaptureForm(EMPTY_CAPTURE);
    setAiFilledFields(new Set());
    setAnalysisState("done");
    setShowCapture(true);
  }

  async function handleSavePhoto(e: React.FormEvent) {
    e.preventDefault();
    if (!photoDataUrl || !captureForm.name) return;
    try {
      await addFood.mutateAsync({
        date: selectedDate,
        mealName: captureForm.name,
        calories: Number(captureForm.calories) || 0,
        proteinG: Number(captureForm.proteinG) || 0,
        carbsG: Number(captureForm.carbsG) || 0,
        fatG: Number(captureForm.fatG) || 0,
        mealTime: captureForm.mealType,
        photoUrl: photoDataUrl,
        id: "",
      } as unknown as FoodEntry);
      toast.success("Photo food entry saved! 📸🍽️");
      setPhotoDataUrl(null);
      setCaptureForm(EMPTY_CAPTURE);
      setAiFilledFields(new Set());
      setShowCapture(false);
      setAnalysisState("idle");
    } catch {
      toast.error("Couldn't save — try again 🐾");
    }
  }

  function handleCancel() {
    setPhotoDataUrl(null);
    setCaptureForm(EMPTY_CAPTURE);
    setAiFilledFields(new Set());
    setShowCapture(false);
    setAnalysisState("idle");
  }

  return (
    <div className="space-y-6">
      {/* Date picker */}
      <div className="card-cute border border-border/40">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div>
            <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
              Browse by date
            </Label>
            <div className="flex gap-2">
              <Input
                data-ocid="photos-date-picker"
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
          <div className="sm:ml-auto text-center">
            <p className="text-lg font-display font-bold text-primary">
              {photoEntries.length}
            </p>
            <p className="text-xs text-muted-foreground">photos today</p>
          </div>
        </div>
      </div>

      {/* Camera / upload action card */}
      {!showCapture && analysisState !== "analyzing" && (
        <div className="card-cute border border-border/40 text-center space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <CatDecor className="shrink-0" />
            <h3 className="font-display font-bold text-base text-foreground">
              Add Food Photo 📸
            </h3>
          </div>
          <p className="text-sm text-muted-foreground">
            Snap or upload a photo — our AI kitty will sniff out those calories!
            🐱✨
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Button
              type="button"
              data-ocid="photos-camera-btn"
              onClick={() => cameraInputRef.current?.click()}
              className="cute-button gap-2"
            >
              <Camera className="w-4 h-4" />
              Take Photo
            </Button>
            <Button
              type="button"
              variant="outline"
              data-ocid="photos-upload-btn"
              onClick={() => fileInputRef.current?.click()}
              className="rounded-2xl border-primary/40 gap-2"
            >
              <ImageIcon className="w-4 h-4" />
              Upload Photo
            </Button>
          </div>

          {/* Hidden file inputs */}
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={handleFileSelect}
          />
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileSelect}
          />
        </div>
      )}

      {/* AI Analyzing loading state */}
      {analysisState === "analyzing" && photoDataUrl && (
        <div
          data-ocid="photos-ai-analyzing"
          className="card-cute border-2 border-primary/30 shadow-warm text-center space-y-4"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.96 0.05 340), oklch(0.95 0.04 280))",
          }}
        >
          {/* Photo preview while analyzing */}
          <div className="relative rounded-2xl overflow-hidden border border-border/40 max-h-48">
            <img
              src={photoDataUrl}
              alt="Analyzing food"
              className="w-full max-h-48 object-cover opacity-70"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              {/* Animated cat GIF */}
              <img
                src={SNIFF_GIF}
                alt="Cute cat sniffing"
                className="w-20 h-20 rounded-2xl shadow-soft border-2 border-white/60"
                onError={handleGifError}
              />
            </div>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-2 text-primary font-display font-bold text-base">
              <Loader2 className="w-5 h-5 animate-spin" />
              Sniffing out those calories... 🐾
            </div>
            <p className="text-sm text-muted-foreground">
              Our AI kitty is analysing your meal. Just a sec! ✨
            </p>
          </div>
        </div>
      )}

      {/* Photo capture + details form */}
      {showCapture && photoDataUrl && (
        <form
          onSubmit={handleSavePhoto}
          className="card-cute border-2 border-primary/40 space-y-4"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h3 className="font-display font-bold text-base text-foreground">
                Add meal details 🍽️
              </h3>
              {analysisState === "done" && aiFilledFields.size > 0 && (
                <Badge className="text-xs rounded-xl bg-secondary text-secondary-foreground border-0 gap-1 px-2">
                  <Sparkles className="w-3 h-3" />
                  AI filled
                </Badge>
              )}
            </div>
            <button
              type="button"
              aria-label="Cancel"
              onClick={handleCancel}
              className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-smooth"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Photo preview */}
          <div className="relative rounded-2xl overflow-hidden border border-border/40 bg-muted/20">
            <img
              src={photoDataUrl}
              alt="Food preview"
              className="w-full max-h-64 object-cover"
            />
            <Badge className="absolute top-2 left-2 bg-card/90 text-foreground border-0 text-xs">
              📸 Preview
            </Badge>
          </div>

          {/* AI hint banner */}
          {analysisState === "done" && aiFilledFields.size > 0 && (
            <div
              className="rounded-xl px-4 py-2.5 text-sm flex items-center gap-2 border border-secondary/40"
              style={{ background: "oklch(0.92 0.06 280 / 0.3)" }}
            >
              <Sparkles className="w-4 h-4 text-secondary-foreground shrink-0" />
              <span className="text-secondary-foreground">
                ✨ Fields with a purple glow were estimated by our AI kitty —
                feel free to edit anything!
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="sm:col-span-2">
              <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
                What did you eat? *
              </Label>
              <div className="relative">
                <Input
                  data-ocid="photos-name-input"
                  placeholder="e.g. Grilled salmon with salad 🥗"
                  value={captureForm.name}
                  onChange={(e) => setField("name", e.target.value)}
                  className={`rounded-xl border-input transition-smooth ${
                    aiFilledFields.has("name")
                      ? "border-secondary/60 bg-secondary/10 ring-1 ring-secondary/30"
                      : ""
                  }`}
                  required
                />
                {aiFilledFields.has("name") && <AiBadge />}
              </div>
            </div>
            <div>
              <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
                Calories (kcal)
              </Label>
              <div className="relative">
                <Input
                  data-ocid="photos-calories-input"
                  type="number"
                  min={0}
                  placeholder="e.g. 450"
                  value={captureForm.calories}
                  onChange={(e) => setField("calories", e.target.value)}
                  className={`rounded-xl border-input transition-smooth ${
                    aiFilledFields.has("calories")
                      ? "border-secondary/60 bg-secondary/10 ring-1 ring-secondary/30"
                      : ""
                  }`}
                />
                {aiFilledFields.has("calories") && <AiBadge />}
              </div>
            </div>
            <div>
              <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
                Protein (g)
              </Label>
              <div className="relative">
                <Input
                  type="number"
                  min={0}
                  step="0.1"
                  placeholder="e.g. 35"
                  value={captureForm.proteinG}
                  onChange={(e) => setField("proteinG", e.target.value)}
                  className={`rounded-xl border-input transition-smooth ${
                    aiFilledFields.has("proteinG")
                      ? "border-secondary/60 bg-secondary/10 ring-1 ring-secondary/30"
                      : ""
                  }`}
                />
                {aiFilledFields.has("proteinG") && <AiBadge />}
              </div>
            </div>
            <div>
              <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
                Carbs (g)
              </Label>
              <div className="relative">
                <Input
                  type="number"
                  min={0}
                  step="0.1"
                  placeholder="e.g. 40"
                  value={captureForm.carbsG}
                  onChange={(e) => setField("carbsG", e.target.value)}
                  className={`rounded-xl border-input transition-smooth ${
                    aiFilledFields.has("carbsG")
                      ? "border-secondary/60 bg-secondary/10 ring-1 ring-secondary/30"
                      : ""
                  }`}
                />
                {aiFilledFields.has("carbsG") && <AiBadge />}
              </div>
            </div>
            <div>
              <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
                Fat (g)
              </Label>
              <div className="relative">
                <Input
                  type="number"
                  min={0}
                  step="0.1"
                  placeholder="e.g. 12"
                  value={captureForm.fatG}
                  onChange={(e) => setField("fatG", e.target.value)}
                  className={`rounded-xl border-input transition-smooth ${
                    aiFilledFields.has("fatG")
                      ? "border-secondary/60 bg-secondary/10 ring-1 ring-secondary/30"
                      : ""
                  }`}
                />
                {aiFilledFields.has("fatG") && <AiBadge />}
              </div>
            </div>
            <div className="sm:col-span-2">
              <Label className="text-xs font-semibold text-muted-foreground mb-1 block">
                Meal Time
              </Label>
              <Select
                value={captureForm.mealType}
                onValueChange={(v) => setField("mealType", v as MealType)}
              >
                <SelectTrigger
                  data-ocid="photos-mealtype-select"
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
          </div>

          <div className="flex gap-3">
            <Button
              data-ocid="photos-save-btn"
              type="submit"
              className="cute-button flex-1"
              disabled={addFood.isPending}
            >
              {addFood.isPending ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : null}
              {addFood.isPending ? "Saving..." : "Save Entry 📸"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              className="rounded-2xl border-border"
            >
              Cancel
            </Button>
          </div>
        </form>
      )}

      {/* Photo gallery */}
      {isLoading ? (
        <div className="flex justify-center py-10">
          <Loader2 className="w-6 h-6 animate-spin text-primary" />
        </div>
      ) : photoEntries.length === 0 ? (
        <div
          data-ocid="photos-gallery-empty"
          className="card-cute border border-border/40 text-center py-14"
        >
          <p className="text-4xl mb-3">📷</p>
          <p className="font-display font-semibold text-foreground">
            No food photos yet!
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            Snap your meals and let's track together, paw-some one! 🐾
          </p>
        </div>
      ) : (
        <>
          <h3 className="font-display font-bold text-base text-foreground">
            📸 Photo Gallery
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {photoEntries.map((entry) => (
              <button
                key={entry.id}
                type="button"
                data-ocid={`photo-card-${entry.id}`}
                onClick={() => setSelectedPhoto(entry)}
                className="group relative rounded-2xl overflow-hidden border-2 border-border/30 shadow-soft card-hover text-left"
              >
                <img
                  src={entry.photoUrl}
                  alt={entry.name}
                  className="w-full aspect-square object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
                <div className="absolute bottom-0 left-0 right-0 p-2">
                  <p className="text-white text-xs font-semibold truncate drop-shadow">
                    {entry.name}
                  </p>
                  <p className="text-white/80 text-xs drop-shadow">
                    {entry.calories} kcal ·{" "}
                    {new Date(`${entry.date}T00:00:00`).toLocaleDateString(
                      "en-US",
                      { month: "short", day: "numeric" },
                    )}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </>
      )}

      {/* Photo detail modal */}
      {selectedPhoto && (
        <dialog
          data-ocid="photo-detail-modal"
          open
          aria-modal="true"
          aria-label={selectedPhoto.name}
          className="fixed inset-0 m-auto bg-transparent border-0 p-4 z-50 max-w-md w-full"
        >
          <div
            role="presentation"
            className="fixed inset-0 bg-foreground/50 backdrop-blur-sm -z-10"
            onClick={() => setSelectedPhoto(null)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setSelectedPhoto(null);
            }}
          />
          <div className="card-cute border-2 border-primary/30 shadow-warm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-base text-foreground">
                {selectedPhoto.name}
              </h3>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setSelectedPhoto(null)}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-smooth"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden border border-border/40 mb-4">
              <img
                src={selectedPhoto.photoUrl}
                alt={selectedPhoto.name}
                className="w-full max-h-72 object-cover"
              />
            </div>

            <div className="flex gap-3 flex-wrap">
              <Badge variant="secondary" className="rounded-xl">
                🔥 {selectedPhoto.calories} kcal
              </Badge>
              <Badge variant="secondary" className="rounded-xl">
                💪 {selectedPhoto.proteinG}g protein
              </Badge>
              <Badge variant="secondary" className="rounded-xl">
                {MEAL_TYPES.find((m) => m.id === selectedPhoto.mealType)?.emoji}{" "}
                {selectedPhoto.mealType}
              </Badge>
              <Badge variant="secondary" className="rounded-xl">
                📅{" "}
                {new Date(`${selectedPhoto.date}T00:00:00`).toLocaleDateString(
                  "en-US",
                  {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  },
                )}
              </Badge>
            </div>

            {selectedPhoto.note && (
              <p className="text-xs text-muted-foreground mt-3 italic">
                "{selectedPhoto.note}"
              </p>
            )}
          </div>
        </dialog>
      )}

      {/* Oops retry modal — shown when AI can't detect food */}
      {showRetryModal && (
        <dialog
          data-ocid="ai-retry-modal"
          open
          aria-modal="true"
          aria-label="Couldn't detect food"
          className="fixed inset-0 m-auto bg-transparent border-0 p-4 z-50 max-w-sm w-full"
        >
          <div
            role="presentation"
            className="fixed inset-0 bg-foreground/50 backdrop-blur-sm -z-10"
            onClick={() => setShowRetryModal(false)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setShowRetryModal(false);
            }}
          />
          <div className="card-cute border-2 border-primary/40 shadow-warm text-center space-y-4 relative">
            <button
              type="button"
              aria-label="Close"
              onClick={() => setShowRetryModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-smooth"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Confused cat GIF */}
            <div className="flex justify-center">
              <img
                src={CONFUSED_GIF}
                alt="Confused cat"
                className="w-28 h-28 rounded-2xl shadow-soft border-2 border-primary/20 object-cover"
                onError={handleGifError}
              />
            </div>

            <div>
              <h3 className="font-display font-bold text-lg text-foreground mb-1">
                Oops! Couldn't sniff out that food 😹
              </h3>
              <p className="text-sm text-muted-foreground">
                That photo was a bit mysterious! Want to snap another pic or
                enter it manually?
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <Button
                type="button"
                data-ocid="retry-another-photo-btn"
                className="cute-button w-full gap-2"
                onClick={() => retryInputRef.current?.click()}
              >
                <Camera className="w-4 h-4" />
                Try another photo 📸
              </Button>
              <Button
                type="button"
                data-ocid="retry-enter-manually-btn"
                variant="outline"
                className="rounded-2xl border-primary/40 w-full"
                onClick={handleEnterManually}
              >
                Enter manually ✏️
              </Button>
            </div>

            {/* Hidden input for retry */}
            <input
              ref={retryInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleRetryInputSelect}
            />
          </div>
        </dialog>
      )}
    </div>
  );
}

// Small AI badge component shown inside AI-filled input fields
function AiBadge() {
  return (
    <span
      aria-label="AI estimate"
      className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-0.5 text-xs font-semibold px-1.5 py-0.5 rounded-lg pointer-events-none"
      style={{
        background: "oklch(0.88 0.08 280 / 0.5)",
        color: "oklch(0.35 0.1 280)",
      }}
    >
      <Sparkles className="w-2.5 h-2.5" />
      AI
    </span>
  );
}
