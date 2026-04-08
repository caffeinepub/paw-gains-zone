import { CatMeme } from "@/components/CatMeme";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { DIFFICULTY_META, type Exercise } from "@/data/exercises";
import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";

interface ExerciseDetailModalProps {
  exercise: Exercise | null;
  onClose: () => void;
}

export function ExerciseDetailModal({
  exercise,
  onClose,
}: ExerciseDetailModalProps) {
  // Close on Escape
  useEffect(() => {
    if (!exercise) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [exercise, onClose]);

  // Lock body scroll
  useEffect(() => {
    if (exercise) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [exercise]);

  const diff = exercise ? DIFFICULTY_META[exercise.difficulty] : null;

  return (
    <AnimatePresence>
      {exercise && diff && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal panel — use section not dialog to avoid Android Chrome scroll bugs */}
          <motion.section
            key="modal"
            aria-label={`${exercise.name} exercise guide`}
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="fixed inset-x-4 z-50 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-2xl flex flex-col bg-card rounded-3xl shadow-soft border border-border/60 overflow-hidden"
            style={{
              top: "1.5rem",
              bottom: "1.5rem",
              maxHeight: "calc(100dvh - 3rem)",
            }}
          >
            {/* Modal header */}
            <div className="flex items-start gap-4 p-6 pb-4 bg-card border-b border-border/40 shrink-0">
              <span className="text-4xl">{exercise.emoji}</span>
              <div className="flex-1 min-w-0">
                <h2 className="font-display font-bold text-xl text-foreground leading-snug">
                  {exercise.name}
                </h2>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${diff.color}`}
                  >
                    {diff.emoji} {exercise.difficulty}
                  </span>
                  <span className="text-xs text-muted-foreground bg-muted/60 px-2 py-0.5 rounded-full">
                    {exercise.sets} sets × {exercise.reps}
                  </span>
                  <span className="text-xs text-muted-foreground bg-muted/60 px-2 py-0.5 rounded-full">
                    {exercise.day}
                  </span>
                </div>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Close exercise guide"
                onClick={onClose}
                className="rounded-xl shrink-0 hover:bg-muted/60"
              >
                ✕
              </Button>
            </div>

            {/* Scrollable body — native scroll for mobile Chrome compatibility */}
            <div
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-6 py-4"
              style={{ touchAction: "pan-y" }}
            >
              <div className="space-y-6">
                {/* Muscles worked */}
                <div>
                  <h3 className="font-display font-semibold text-sm text-foreground mb-2 uppercase tracking-wide">
                    💪 Muscles Worked
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {exercise.muscles.map((m) => (
                      <Badge
                        key={m}
                        variant="secondary"
                        className="bg-secondary/40 text-secondary-foreground border-0 text-sm"
                      >
                        {m}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Separator className="bg-border/50" />

                {/* Cat meme */}
                <div className="flex flex-col items-center gap-1">
                  <CatMeme size="md" />
                  <p className="text-xs text-muted-foreground italic">
                    Your personal cheer squad 🐾
                  </p>
                </div>

                <Separator className="bg-border/50" />

                {/* Step-by-step */}
                <div>
                  <h3 className="font-display font-semibold text-sm text-foreground mb-3 uppercase tracking-wide">
                    📋 Step-by-Step Instructions
                  </h3>
                  <ol className="space-y-3">
                    {exercise.steps.map((step, i) => (
                      <li key={step} className="flex gap-3 items-start">
                        <span className="shrink-0 w-6 h-6 rounded-full bg-primary/15 text-primary text-xs font-bold flex items-center justify-center">
                          {i + 1}
                        </span>
                        <p className="text-sm text-foreground leading-relaxed pt-0.5">
                          {step}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>

                <Separator className="bg-border/50" />

                {/* Tips */}
                <div>
                  <h3 className="font-display font-semibold text-sm text-foreground mb-3 uppercase tracking-wide">
                    💡 Pro Tips
                  </h3>
                  <ul className="space-y-2">
                    {exercise.tips.map((tip) => (
                      <li
                        key={tip}
                        className="flex gap-2 text-sm text-muted-foreground"
                      >
                        <span className="text-primary shrink-0 mt-0.5">✓</span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Common mistakes */}
                <div>
                  <h3 className="font-display font-semibold text-sm text-foreground mb-3 uppercase tracking-wide">
                    ⚠️ Common Mistakes to Avoid
                  </h3>
                  <ul className="space-y-2">
                    {exercise.mistakes.map((mistake) => (
                      <li
                        key={mistake}
                        className="flex gap-2 text-sm text-muted-foreground"
                      >
                        <span className="text-destructive shrink-0 mt-0.5">
                          ✗
                        </span>
                        {mistake}
                      </li>
                    ))}
                  </ul>
                </div>

                <Separator className="bg-border/50" />

                {/* Paw-some tip */}
                <div className="bg-primary/8 border border-primary/20 rounded-2xl p-4">
                  <p className="text-xs font-bold text-primary uppercase tracking-wide mb-1">
                    🐾 Paw-some Tip
                  </p>
                  <p className="text-sm text-foreground font-body italic leading-relaxed">
                    "{exercise.pawsomeTip}"
                  </p>
                </div>

                {/* YouTube embed */}
                {exercise.youtubeId && (
                  <div>
                    <h3 className="font-display font-semibold text-sm text-foreground mb-3 uppercase tracking-wide">
                      🎬 Watch Proper Form
                    </h3>
                    <div
                      className="rounded-2xl overflow-hidden border border-border/40 shadow-subtle"
                      style={{ paddingTop: "0" }}
                    >
                      <div
                        className="relative"
                        style={{ paddingTop: "56.25%" }}
                      >
                        <iframe
                          src={`https://www.youtube.com/embed/${exercise.youtubeId}?rel=0&modestbranding=1`}
                          title={`How to do ${exercise.name}`}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="absolute inset-0 w-full h-full"
                          loading="lazy"
                        />
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2 text-center">
                      Watch carefully before your first time! 📺
                    </p>
                  </div>
                )}

                {/* Bottom spacer */}
                <div className="h-2" />
              </div>
            </div>
          </motion.section>
        </>
      )}
    </AnimatePresence>
  );
}
