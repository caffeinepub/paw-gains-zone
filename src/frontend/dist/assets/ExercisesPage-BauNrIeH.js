import { j as jsxRuntimeExports, B as Button, r as reactExports, a as cn, C as CatMeme, b as CatDecor } from "./index-87u-OYOo.js";
import { B as Badge } from "./badge-1fxbZOYI.js";
import { D as DIFFICULTY_META, E as EXERCISES, C as CATEGORIES, a as CATEGORY_META } from "./exercises-DzE4XoJ7.js";
import { m as motion, A as AnimatePresence } from "./proxy-CPQUPW7K.js";
import { P as Primitive, I as Input } from "./input-CZjH4FCy.js";
function ExerciseCard({ exercise, index, onOpen }) {
  const diff = DIFFICULTY_META[exercise.difficulty];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      "data-ocid": `exercise-card-${exercise.id}`,
      initial: { opacity: 0, y: 20 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { delay: index * 0.07 },
      className: "card-cute card-hover border border-border/50 flex flex-col gap-4 cursor-pointer group",
      onClick: () => onOpen(exercise),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl shrink-0", children: exercise.emoji }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-base text-foreground leading-snug truncate", children: exercise.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1 mt-1", children: [
                exercise.muscles.slice(0, 3).map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "secondary",
                    className: "text-xs bg-secondary/40 text-secondary-foreground border-0",
                    children: m
                  },
                  m
                )),
                exercise.muscles.length > 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "text-xs", children: [
                  "+",
                  exercise.muscles.length - 3
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold text-primary leading-none", children: [
              exercise.sets,
              " sets"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: exercise.reps })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: `text-xs font-semibold px-2 py-0.5 rounded-full border ${diff.color}`,
              children: [
                diff.emoji,
                " ",
                exercise.difficulty
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: exercise.day })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body leading-relaxed line-clamp-2 flex-1", children: exercise.steps[0] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            size: "sm",
            className: "w-full border-primary/30 text-primary hover:bg-primary/10 rounded-xl font-semibold transition-smooth group-hover:border-primary/60",
            onClick: (e) => {
              e.stopPropagation();
              onOpen(exercise);
            },
            children: "See full guide + video 🐾"
          }
        )
      ]
    }
  );
}
var NAME = "Separator";
var DEFAULT_ORIENTATION = "horizontal";
var ORIENTATIONS = ["horizontal", "vertical"];
var Separator$1 = reactExports.forwardRef((props, forwardedRef) => {
  const { decorative, orientation: orientationProp = DEFAULT_ORIENTATION, ...domProps } = props;
  const orientation = isValidOrientation(orientationProp) ? orientationProp : DEFAULT_ORIENTATION;
  const ariaOrientation = orientation === "vertical" ? orientation : void 0;
  const semanticProps = decorative ? { role: "none" } : { "aria-orientation": ariaOrientation, role: "separator" };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.div,
    {
      "data-orientation": orientation,
      ...semanticProps,
      ...domProps,
      ref: forwardedRef
    }
  );
});
Separator$1.displayName = NAME;
function isValidOrientation(orientation) {
  return ORIENTATIONS.includes(orientation);
}
var Root = Separator$1;
function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "separator",
      decorative,
      orientation,
      className: cn(
        "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        className
      ),
      ...props
    }
  );
}
function ExerciseDetailModal({
  exercise,
  onClose
}) {
  reactExports.useEffect(() => {
    if (!exercise) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [exercise, onClose]);
  reactExports.useEffect(() => {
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
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: exercise && diff && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        className: "fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm",
        onClick: onClose
      },
      "backdrop"
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.section,
      {
        "aria-label": `${exercise.name} exercise guide`,
        initial: { opacity: 0, scale: 0.94, y: 20 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0.94, y: 20 },
        transition: { type: "spring", stiffness: 300, damping: 28 },
        className: "fixed inset-x-4 z-50 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-2xl flex flex-col bg-card rounded-3xl shadow-soft border border-border/60 overflow-hidden",
        style: {
          top: "1.5rem",
          bottom: "1.5rem",
          maxHeight: "calc(100dvh - 3rem)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4 p-6 pb-4 bg-card border-b border-border/40 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl", children: exercise.emoji }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground leading-snug", children: exercise.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 mt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "span",
                  {
                    className: `text-xs font-semibold px-2 py-0.5 rounded-full border ${diff.color}`,
                    children: [
                      diff.emoji,
                      " ",
                      exercise.difficulty
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground bg-muted/60 px-2 py-0.5 rounded-full", children: [
                  exercise.sets,
                  " sets × ",
                  exercise.reps
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground bg-muted/60 px-2 py-0.5 rounded-full", children: exercise.day })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "ghost",
                size: "icon",
                "aria-label": "Close exercise guide",
                onClick: onClose,
                className: "rounded-xl shrink-0 hover:bg-muted/60",
                children: "✕"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex-1 min-h-0 overflow-y-auto overscroll-contain px-6 py-4",
              style: { touchAction: "pan-y" },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground mb-2 uppercase tracking-wide", children: "💪 Muscles Worked" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: exercise.muscles.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "secondary",
                      className: "bg-secondary/40 text-secondary-foreground border-0 text-sm",
                      children: m
                    },
                    m
                  )) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border/50" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CatMeme, { size: "md" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground italic", children: "Your personal cheer squad 🐾" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border/50" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground mb-3 uppercase tracking-wide", children: "📋 Step-by-Step Instructions" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "space-y-3", children: exercise.steps.map((step, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-3 items-start", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 w-6 h-6 rounded-full bg-primary/15 text-primary text-xs font-bold flex items-center justify-center", children: i + 1 }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed pt-0.5", children: step })
                  ] }, step)) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border/50" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground mb-3 uppercase tracking-wide", children: "💡 Pro Tips" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: exercise.tips.map((tip) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "li",
                    {
                      className: "flex gap-2 text-sm text-muted-foreground",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary shrink-0 mt-0.5", children: "✓" }),
                        tip
                      ]
                    },
                    tip
                  )) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground mb-3 uppercase tracking-wide", children: "⚠️ Common Mistakes to Avoid" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: exercise.mistakes.map((mistake) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "li",
                    {
                      className: "flex gap-2 text-sm text-muted-foreground",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive shrink-0 mt-0.5", children: "✗" }),
                        mistake
                      ]
                    },
                    mistake
                  )) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border/50" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary/8 border border-primary/20 rounded-2xl p-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold text-primary uppercase tracking-wide mb-1", children: "🐾 Paw-some Tip" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground font-body italic leading-relaxed", children: [
                    '"',
                    exercise.pawsomeTip,
                    '"'
                  ] })
                ] }),
                exercise.youtubeId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground mb-3 uppercase tracking-wide", children: "🎬 Watch Proper Form" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "rounded-2xl overflow-hidden border border-border/40 shadow-subtle",
                      style: { paddingTop: "0" },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "relative",
                          style: { paddingTop: "56.25%" },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "iframe",
                            {
                              src: `https://www.youtube.com/embed/${exercise.youtubeId}?rel=0&modestbranding=1`,
                              title: `How to do ${exercise.name}`,
                              allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
                              allowFullScreen: true,
                              className: "absolute inset-0 w-full h-full",
                              loading: "lazy"
                            }
                          )
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-2 text-center", children: "Watch carefully before your first time! 📺" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2" })
              ] })
            }
          )
        ]
      },
      "modal"
    )
  ] }) });
}
const TABS = ["All", ...CATEGORIES];
function ExercisesPage() {
  const [activeTab, setActiveTab] = reactExports.useState("All");
  const [search, setSearch] = reactExports.useState("");
  const [selected, setSelected] = reactExports.useState(null);
  const filtered = EXERCISES.filter((ex) => {
    const matchesCategory = activeTab === "All" || ex.category === activeTab;
    const matchesSearch = search.trim() === "" || ex.name.toLowerCase().includes(search.toLowerCase()) || ex.muscles.some((m) => m.toLowerCase().includes(search.toLowerCase()));
    return matchesCategory && matchesSearch;
  });
  const groupedCategories = activeTab === "All" ? CATEGORIES : [activeTab];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ExerciseDetailModal,
      {
        exercise: selected,
        onClose: () => setSelected(null)
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 py-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CatDecor, {}) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.h1,
          {
            initial: { opacity: 0, y: -20 },
            animate: { opacity: 1, y: 0 },
            className: "font-display font-bold text-4xl text-foreground mb-3",
            children: "Exercise Library 🏋️‍♀️"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.p,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { delay: 0.15 },
            className: "text-muted-foreground font-body max-w-lg mx-auto",
            children: "Every exercise explained just for you, Aru! Step-by-step instructions, pro tips, and videos for every single move. You've got this! 🐾"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col sm:flex-row gap-4 mb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          "data-ocid": "exercise-search",
          type: "search",
          placeholder: "🔍 Search exercises or muscles...",
          value: search,
          onChange: (e) => setSearch(e.target.value),
          className: "flex-1 rounded-2xl border-border/60 bg-card shadow-subtle focus:border-primary/60"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex flex-wrap gap-2 mb-10",
          role: "tablist",
          "aria-label": "Filter exercises by category",
          children: TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "data-ocid": `tab-${tab.toLowerCase().replace(/\s+/g, "-")}`,
              "aria-selected": activeTab === tab,
              onClick: () => setActiveTab(tab),
              className: `px-4 py-2 rounded-2xl text-sm font-semibold border transition-smooth ${activeTab === tab ? "bg-primary text-primary-foreground border-primary shadow-soft" : "bg-card text-muted-foreground border-border/50 hover:border-primary/40 hover:text-foreground"}`,
              children: tab === "All" ? "🐾 All Exercises" : `${CATEGORY_META[tab].emoji} ${tab}`
            },
            tab
          ))
        }
      ),
      groupedCategories.map((cat) => {
        const catExercises = filtered.filter((ex) => ex.category === cat);
        if (catExercises.length === 0) return null;
        const meta = CATEGORY_META[cat];
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mb-14", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-8 rounded-full bg-primary inline-block shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-xl text-foreground", children: [
                meta.emoji,
                " ",
                cat
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground", children: [
                "(",
                catExercises.length,
                " exercises)"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 hidden sm:block", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CatMeme, { size: "sm", captionOverride: meta.gifCaption }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: catExercises.map((exercise, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            ExerciseCard,
            {
              exercise,
              index: i,
              onOpen: setSelected
            },
            exercise.id
          )) })
        ] }, cat);
      }),
      filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "exercise-empty",
          className: "text-center py-16 flex flex-col items-center gap-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              CatMeme,
              {
                size: "lg",
                captionOverride: "Hmm, can't find that one... try a different search! 🔍"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground font-body", children: [
              'No exercises found for "',
              search,
              '" in ',
              activeTab,
              "."
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "cute-button text-sm",
                onClick: () => {
                  setSearch("");
                  setActiveTab("All");
                },
                children: "Show all exercises 🐾"
              }
            )
          ]
        }
      ),
      filtered.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          className: "flex flex-col items-center gap-4 mt-12 py-10 bg-card rounded-3xl border border-border/50 shadow-subtle",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              CatMeme,
              {
                size: "lg",
                captionOverride: "You just studied your whole workout plan! Aru is UNSTOPPABLE! 🏆"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body max-w-sm text-center", children: "Remember — every rep is a step closer to your goal. You've got an incredible plan and an even more incredible person cheering you on! 💕" })
          ]
        }
      )
    ] })
  ] });
}
export {
  ExercisesPage
};
