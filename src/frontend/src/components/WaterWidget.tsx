import { Button } from "@/components/ui/button";
import {
  useAddWaterEntry,
  useUpdateWaterEntry,
  useWaterEntryByDate,
} from "@/hooks/useBackend";
import { toast } from "sonner";

const HYDRATION_GIF = "https://media.giphy.com/media/vFKqnCdLPNOKc/giphy.gif";
const FALLBACK_GIF = "https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif";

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

interface WaterWidgetProps {
  today: string;
  waterGoal?: number;
}

export function WaterWidget({ today, waterGoal = 8 }: WaterWidgetProps) {
  const { data: waterEntry, isLoading } = useWaterEntryByDate(today);
  const addWater = useAddWaterEntry();
  const updateWater = useUpdateWaterEntry();

  const glasses = waterEntry?.glasses ?? 0;
  const goal = waterGoal;
  const isGoalMet = glasses >= goal;

  async function handleAddGlass() {
    try {
      if (waterEntry) {
        await updateWater.mutateAsync({
          id: waterEntry.id,
          glasses: glasses + 1,
          date: today,
        });
      } else {
        await addWater.mutateAsync({ date: today, glasses: 1 });
      }
      toast.success("Sip sip! 💧 Staying hydrated!");
    } catch {
      toast.error("Couldn't log water — try again!");
    }
  }

  const isPending = addWater.isPending || updateWater.isPending;

  return (
    <div
      className="card-cute border border-primary/20 space-y-4"
      data-ocid="water-widget"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-display font-bold text-base text-foreground flex items-center gap-2">
          <span>💧</span> Water Intake
        </h3>
        <span className="text-xs bg-primary/10 text-primary px-2.5 py-1 rounded-full font-semibold border border-primary/20">
          {glasses} / {goal} glasses
        </span>
      </div>

      {isGoalMet ? (
        <div className="flex flex-col items-center gap-2 py-2">
          <img
            src={HYDRATION_GIF}
            alt="Hydration queen cat gif"
            className="w-20 h-20 rounded-xl object-cover shadow-subtle"
            onError={handleGifError}
          />
          <p className="text-sm font-bold text-primary text-center">
            Hydration queen! 👸 Goal crushed!
          </p>
        </div>
      ) : (
        <div
          className="flex flex-wrap gap-1.5"
          aria-label="Water glasses tracker"
        >
          {Array.from({ length: goal }, (_, i) => `glass-${i}`).map(
            (key, i) => (
              <span
                key={key}
                className={`text-xl transition-smooth ${i < glasses ? "opacity-100" : "opacity-25"}`}
                aria-label={i < glasses ? "glass filled" : "glass empty"}
              >
                💧
              </span>
            ),
          )}
        </div>
      )}

      {isLoading ? (
        <div className="h-9 bg-muted/40 rounded-2xl animate-pulse" />
      ) : (
        <Button
          type="button"
          data-ocid="add-water-glass-btn"
          onClick={handleAddGlass}
          disabled={isPending}
          className="cute-button w-full text-sm py-2"
        >
          {isPending
            ? "Logging…"
            : isGoalMet
              ? "🐾 Log another glass"
              : "+ Glass"}
        </Button>
      )}
    </div>
  );
}
