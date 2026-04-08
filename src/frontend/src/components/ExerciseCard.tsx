import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DIFFICULTY_META, type Exercise } from "@/data/exercises";
import { motion } from "motion/react";

interface ExerciseCardProps {
  exercise: Exercise;
  index: number;
  onOpen: (exercise: Exercise) => void;
}

export function ExerciseCard({ exercise, index, onOpen }: ExerciseCardProps) {
  const diff = DIFFICULTY_META[exercise.difficulty];

  return (
    <motion.div
      data-ocid={`exercise-card-${exercise.id}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07 }}
      className="card-cute card-hover border border-border/50 flex flex-col gap-4 cursor-pointer group"
      onClick={() => onOpen(exercise)}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-3xl shrink-0">{exercise.emoji}</span>
          <div className="min-w-0">
            <h3 className="font-display font-bold text-base text-foreground leading-snug truncate">
              {exercise.name}
            </h3>
            <div className="flex flex-wrap gap-1 mt-1">
              {exercise.muscles.slice(0, 3).map((m) => (
                <Badge
                  key={m}
                  variant="secondary"
                  className="text-xs bg-secondary/40 text-secondary-foreground border-0"
                >
                  {m}
                </Badge>
              ))}
              {exercise.muscles.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{exercise.muscles.length - 3}
                </Badge>
              )}
            </div>
          </div>
        </div>
        {/* Sets / reps */}
        <div className="text-right shrink-0">
          <p className="text-sm font-bold text-primary leading-none">
            {exercise.sets} sets
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {exercise.reps}
          </p>
        </div>
      </div>

      {/* Difficulty + Day */}
      <div className="flex items-center gap-2 flex-wrap">
        <span
          className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${diff.color}`}
        >
          {diff.emoji} {exercise.difficulty}
        </span>
        <span className="text-xs text-muted-foreground">{exercise.day}</span>
      </div>

      {/* First step preview */}
      <p className="text-sm text-muted-foreground font-body leading-relaxed line-clamp-2 flex-1">
        {exercise.steps[0]}
      </p>

      {/* CTA */}
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="w-full border-primary/30 text-primary hover:bg-primary/10 rounded-xl font-semibold transition-smooth group-hover:border-primary/60"
        onClick={(e) => {
          e.stopPropagation();
          onOpen(exercise);
        }}
      >
        See full guide + video 🐾
      </Button>
    </motion.div>
  );
}
