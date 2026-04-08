import { CatDecor, CatMeme } from "@/components/CatMeme";
import { ExerciseCard } from "@/components/ExerciseCard";
import { ExerciseDetailModal } from "@/components/ExerciseDetailModal";
import { Input } from "@/components/ui/input";
import {
  CATEGORIES,
  CATEGORY_META,
  EXERCISES,
  type Exercise,
  type ExerciseCategory,
} from "@/data/exercises";
import { motion } from "motion/react";
import { useState } from "react";

type FilterTab = "All" | ExerciseCategory;
const TABS: FilterTab[] = ["All", ...CATEGORIES];

export function ExercisesPage() {
  const [activeTab, setActiveTab] = useState<FilterTab>("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Exercise | null>(null);

  const filtered = EXERCISES.filter((ex) => {
    const matchesCategory = activeTab === "All" || ex.category === activeTab;
    const matchesSearch =
      search.trim() === "" ||
      ex.name.toLowerCase().includes(search.toLowerCase()) ||
      ex.muscles.some((m) => m.toLowerCase().includes(search.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const groupedCategories =
    activeTab === "All" ? CATEGORIES : [activeTab as ExerciseCategory];

  return (
    <>
      <ExerciseDetailModal
        exercise={selected}
        onClose={() => setSelected(null)}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        {/* ─── Page Header ────────────────────────────────────────────────────── */}
        <div className="text-center mb-10">
          <div className="flex justify-center mb-4">
            <CatDecor />
          </div>
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display font-bold text-4xl text-foreground mb-3"
          >
            Exercise Library 🏋️‍♀️
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="text-muted-foreground font-body max-w-lg mx-auto"
          >
            Every exercise explained just for you, Aru! Step-by-step
            instructions, pro tips, and videos for every single move. You've got
            this! 🐾
          </motion.p>
        </div>

        {/* ─── Search + Filter ────────────────────────────────────────────────── */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <Input
            data-ocid="exercise-search"
            type="search"
            placeholder="🔍 Search exercises or muscles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 rounded-2xl border-border/60 bg-card shadow-subtle focus:border-primary/60"
          />
        </div>

        {/* ─── Category Tabs ──────────────────────────────────────────────────── */}
        <div
          className="flex flex-wrap gap-2 mb-10"
          role="tablist"
          aria-label="Filter exercises by category"
        >
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              data-ocid={`tab-${tab.toLowerCase().replace(/\s+/g, "-")}`}
              aria-selected={activeTab === tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-2xl text-sm font-semibold border transition-smooth ${
                activeTab === tab
                  ? "bg-primary text-primary-foreground border-primary shadow-soft"
                  : "bg-card text-muted-foreground border-border/50 hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {tab === "All"
                ? "🐾 All Exercises"
                : `${CATEGORY_META[tab as ExerciseCategory].emoji} ${tab}`}
            </button>
          ))}
        </div>

        {/* ─── Exercise sections ──────────────────────────────────────────────── */}
        {groupedCategories.map((cat) => {
          const catExercises = filtered.filter((ex) => ex.category === cat);
          if (catExercises.length === 0) return null;
          const meta = CATEGORY_META[cat];

          return (
            <section key={cat} className="mb-14">
              {/* Category header with cat meme */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-3 flex-1">
                  <span className="w-2 h-8 rounded-full bg-primary inline-block shrink-0" />
                  <h2 className="font-display font-bold text-xl text-foreground">
                    {meta.emoji} {cat}
                  </h2>
                  <span className="text-sm text-muted-foreground">
                    ({catExercises.length} exercises)
                  </span>
                </div>
                <div className="shrink-0 hidden sm:block">
                  <CatMeme size="sm" captionOverride={meta.gifCaption} />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {catExercises.map((exercise, i) => (
                  <ExerciseCard
                    key={exercise.id}
                    exercise={exercise}
                    index={i}
                    onOpen={setSelected}
                  />
                ))}
              </div>
            </section>
          );
        })}

        {/* ─── Empty state ──────────────────────────────────────────────────────── */}
        {filtered.length === 0 && (
          <div
            data-ocid="exercise-empty"
            className="text-center py-16 flex flex-col items-center gap-4"
          >
            <CatMeme
              size="lg"
              captionOverride="Hmm, can't find that one... try a different search! 🔍"
            />
            <p className="text-muted-foreground font-body">
              No exercises found for "{search}" in {activeTab}.
            </p>
            <button
              type="button"
              className="cute-button text-sm"
              onClick={() => {
                setSearch("");
                setActiveTab("All");
              }}
            >
              Show all exercises 🐾
            </button>
          </div>
        )}

        {/* ─── Encouragement footer ───────────────────────────────────────────── */}
        {filtered.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center gap-4 mt-12 py-10 bg-card rounded-3xl border border-border/50 shadow-subtle"
          >
            <CatMeme
              size="lg"
              captionOverride="You just studied your whole workout plan! Aru is UNSTOPPABLE! 🏆"
            />
            <p className="text-sm text-muted-foreground font-body max-w-sm text-center">
              Remember — every rep is a step closer to your goal. You've got an
              incredible plan and an even more incredible person cheering you
              on! 💕
            </p>
          </motion.div>
        )}
      </div>
    </>
  );
}
