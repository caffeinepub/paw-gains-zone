const EXERCISES = [
  // ─── LOWER BODY ─────────────────────────────────────────────────────────────
  {
    id: "leg-press",
    name: "Leg Press",
    emoji: "🦵",
    category: "Lower Body",
    day: "Day 1 & 4 – Lower Body",
    sets: "4",
    reps: "12–15",
    muscles: ["Quads", "Glutes", "Hamstrings", "Calves"],
    difficulty: "Beginner",
    steps: [
      "Sit in the leg press machine with your back flat against the pad.",
      "Place your feet shoulder-width apart on the platform, toes slightly turned out.",
      "Unlock the safety handles and lower the platform by bending your knees to 90°.",
      "Push through your heels and mid-foot to extend your legs — but don't fully lock out your knees!",
      "Pause for a moment at the top, then slowly lower back down with control.",
      "Keep your lower back pressed into the seat throughout the movement.",
      "Complete all reps, then engage the safety handles before unloading."
    ],
    tips: [
      "Keep your lower back flat on the pad — no lifting off!",
      "Push through the whole foot, not just your toes",
      "Control the lowering phase — don't let gravity do the work",
      "Wider stance = more glute activation; closer = more quads"
    ],
    mistakes: [
      "Locking out knees fully at the top (puts stress on joints)",
      "Lower back lifting off the seat",
      "Feet too high or too low on the platform",
      "Going too heavy too fast — build up gradually!"
    ],
    pawsomeTip: "Imagine you're pushing a grumpy cat off your lap — powerful and purposeful! 🐱",
    youtubeId: "wjUmnZH528Y"
  },
  {
    id: "leg-curl",
    name: "Leg Curl",
    emoji: "🍑",
    category: "Lower Body",
    day: "Day 1 & 4 – Lower Body",
    sets: "4",
    reps: "12–15",
    muscles: ["Hamstrings", "Calves", "Glutes"],
    difficulty: "Beginner",
    steps: [
      "Lie face down on the leg curl machine and secure the roller pad just above your heels.",
      "Grip the handles on the sides for stability.",
      "Take a breath in, then curl your legs upward by contracting your hamstrings.",
      "Bring your heels as close to your glutes as possible.",
      "Hold the contraction for 1 second at the top.",
      "Slowly lower your legs back to the starting position over 2–3 seconds.",
      "Keep your hips pressed down into the bench throughout."
    ],
    tips: [
      "Squeeze your glutes at the top for maximum activation",
      "Don't let your hips lift off the pad",
      "Slow and controlled on the way down is where the magic happens",
      "Point toes slightly for better hamstring isolation"
    ],
    mistakes: [
      "Using momentum to swing the weight up",
      "Hips lifting off the bench",
      "Going too fast and missing the muscle contraction",
      "Not fully extending at the bottom"
    ],
    pawsomeTip: "Your hamstrings are your secret weapon — like a cat's powerful hind legs! 🐾",
    youtubeId: "1Tq3QdYUuaY"
  },
  {
    id: "hip-abduction",
    name: "Hip Abduction",
    emoji: "✨",
    category: "Lower Body",
    day: "Day 1 & 4 – Lower Body",
    sets: "3",
    reps: "15",
    muscles: ["Glutes (Medius)", "Hip Abductors", "TFL"],
    difficulty: "Beginner",
    steps: [
      "Sit in the hip abduction machine with your back straight against the pad.",
      "Place your legs inside the pads so they rest against your outer thighs.",
      "Adjust the machine so your legs start in a slightly closed position.",
      "Push both legs outward against the resistance as wide as comfortable.",
      "Squeeze your glutes and hold at the widest point for 1 second.",
      "Slowly bring your legs back together to the starting position.",
      "Keep your core engaged and avoid leaning side to side."
    ],
    tips: [
      "Sit tall — don't slouch or hunch forward",
      "Focus on squeezing the outer glutes, not just moving the weight",
      "Full range of motion matters more than heavy weight here",
      "Can also be done standing with a resistance band"
    ],
    mistakes: [
      "Using momentum and bouncing",
      "Not sitting upright in the seat",
      "Rushing through the reps",
      "Going too heavy — this is a sculpting exercise!"
    ],
    pawsomeTip: "Wide and proud like a cat claiming their territory! Outer glutes activated! 😼",
    youtubeId: "kDyOhkQ1CB8"
  },
  {
    id: "calf-raises",
    name: "Calf Raises",
    emoji: "💃",
    category: "Lower Body",
    day: "Day 1 & 4 – Lower Body",
    sets: "4",
    reps: "15",
    muscles: ["Calves (Gastrocnemius)", "Soleus"],
    difficulty: "Beginner",
    steps: [
      "Stand with the balls of your feet on a step or calf raise platform.",
      "Hold onto a rail or wall for balance.",
      "Let your heels hang below the step to get a full stretch.",
      "Rise up onto your toes as high as possible, squeezing the calves at the top.",
      "Hold at the top for 1 full second.",
      "Slowly lower back down below the step level for a full stretch.",
      "Repeat without bouncing at the bottom."
    ],
    tips: [
      "Go through full range — deep stretch at bottom, full squeeze at top",
      "Slow it down for better muscle activation",
      "Add weight in one hand when bodyweight becomes easy",
      "Keep your body straight — no leaning forward"
    ],
    mistakes: [
      "Short range of motion (half reps)",
      "Bouncing at the bottom",
      "Going too fast and rushing through",
      "Not getting that full stretch at the bottom"
    ],
    pawsomeTip: "Cats walk on their tiptoes naturally — channel that feline grace! 🐱",
    youtubeId: "gwLzBJYoWlI"
  },
  {
    id: "romanian-deadlift",
    name: "Romanian Deadlift (RDL)",
    emoji: "🌸",
    category: "Lower Body",
    day: "Day 1 & 4 – Lower Body",
    sets: "3",
    reps: "12",
    muscles: ["Hamstrings", "Glutes", "Lower Back"],
    difficulty: "Intermediate",
    steps: [
      "Stand with feet hip-width apart, holding dumbbells or a barbell in front of your thighs.",
      "Engage your core and keep your chest up — slight arch in your lower back.",
      "Hinge at the hips (not the waist!) and push your hips backward.",
      "Lower the weights down the front of your legs, keeping them close to your body.",
      "Stop when you feel a deep stretch in your hamstrings (usually mid-shin level).",
      "Drive your hips forward to return to standing, squeezing your glutes at the top.",
      "Keep your shoulder blades pulled together throughout the movement."
    ],
    tips: [
      "Think 'hips back' not 'bend forward' — huge difference!",
      "The bar should almost graze your legs on the way down",
      "Soft bend in the knees — not a squat, not a stiff leg",
      "Feel the stretch in your hamstrings? That's the sweet spot!"
    ],
    mistakes: [
      "Rounding the lower back",
      "Bending the knees too much (turning it into a squat)",
      "Bar drifting too far from the body",
      "Not feeling it in the hamstrings — check your hip hinge!"
    ],
    pawsomeTip: "Imagine a cat stretching their back legs — long, controlled, and deeply satisfying! 😻",
    youtubeId: "2SHsk9AzdjA"
  },
  {
    id: "sumo-squat",
    name: "Sumo Squat",
    emoji: "👑",
    category: "Lower Body",
    day: "Day 1 & 4 – Lower Body",
    sets: "3",
    reps: "12",
    muscles: ["Inner Thighs (Adductors)", "Glutes", "Quads"],
    difficulty: "Beginner",
    steps: [
      "Stand with feet wider than shoulder-width, toes pointed out at 45°.",
      "Hold a single dumbbell vertically with both hands in front of you.",
      "Keep your chest up, back straight, and core braced.",
      "Push your hips back and bend your knees, lowering down into a squat.",
      "Go until your thighs are parallel to the floor (or as low as comfortable).",
      "Push through your heels to stand back up, squeezing your inner thighs and glutes.",
      "Don't let your knees cave inward — push them out in line with your toes."
    ],
    tips: [
      "Push your knees out — they should track over your pinky toe",
      "Chest up and proud — no rounding!",
      "Feel it in your inner thighs? Perfect!",
      "Try a goblet hold (dumbbell close to chest) for balance"
    ],
    mistakes: [
      "Knees caving inward",
      "Feet too narrow (that's just a regular squat!)",
      "Heels lifting off the floor",
      "Leaning too far forward"
    ],
    pawsomeTip: "Wide stance, big energy — you're claiming that floor like the queen you are! 👸",
    youtubeId: "qJwFAOlCG2g"
  },
  // ─── LOWER BODY – NEW ───────────────────────────────────────────────────────
  {
    id: "lower-body-7",
    name: "Barbell Hip Thrust",
    emoji: "🍑",
    category: "Lower Body",
    day: "Day 1 & 4 – Lower Body",
    sets: "4",
    reps: "12",
    muscles: ["Glutes (Maximus)", "Hamstrings", "Core"],
    difficulty: "Intermediate",
    steps: [
      "Sit on the floor with your upper back resting against a bench, knees bent, feet flat.",
      "Roll a barbell (or place a dumbbell) across your hip crease and hold it in place.",
      "Brace your core and drive through your heels to lift your hips toward the ceiling.",
      "Push until your body forms a straight line from shoulders to knees.",
      "Squeeze your glutes hard at the top and hold for 1–2 seconds.",
      "Slowly lower your hips back toward the floor — don't touch down completely.",
      "Immediately drive back up for the next rep without resting at the bottom."
    ],
    tips: [
      "Use a barbell pad or folded mat to protect your hip bones",
      "Chin tucked — don't hyperextend your neck at the top",
      "Drive through your whole foot, especially the heels",
      "Full glute squeeze at the top is the whole point of this exercise!"
    ],
    mistakes: [
      "Not getting full hip extension at the top",
      "Letting the hips drop too quickly on the way down",
      "Arching the lower back excessively — it should be your glutes doing the work",
      "Feet too far or too close — adjust until you feel it in the glutes"
    ],
    pawsomeTip: "Channel your inner queen cat — butt up, chin down, glutes absolutely FIRED! 🐈‍⬛👑",
    youtubeId: "SEdqd9BoBsQ"
  },
  {
    id: "lower-body-8",
    name: "Resistance Band Glute Kickback",
    emoji: "🎀",
    category: "Lower Body",
    day: "Day 4 – Lower Body",
    sets: "3",
    reps: "15 each leg",
    muscles: ["Glutes", "Hamstrings", "Core (stabilizer)"],
    difficulty: "Beginner",
    steps: [
      "Attach a resistance band around your ankles or just above your knees.",
      "Get on all fours on a mat — hands under shoulders, knees under hips.",
      "Engage your core so your spine stays neutral (no sagging or arching).",
      "Keeping your knee bent at 90°, drive your right heel up and back toward the ceiling.",
      "Squeeze your glute hard at the top when your thigh is parallel to the floor.",
      "Slowly lower your knee back down without touching the mat.",
      "Complete all reps on one side before switching."
    ],
    tips: [
      "The power comes from squeezing the glute — not momentum",
      "Keep your hips square to the floor throughout",
      "Heavier band = more resistance but maintain control",
      "Add a 1-second pause at the top for extra burn"
    ],
    mistakes: [
      "Rotating the hips — keep them level!",
      "Kicking too high and overextending the lower back",
      "Using a band that's too light — challenge yourself!",
      "Rushing through reps instead of controlling the movement"
    ],
    pawsomeTip: "Kick it back like a cat flicking their tail in pure sass! Glute queen energy! 😸",
    youtubeId: "9LkBp6fJLHY"
  },
  {
    id: "lower-body-9",
    name: "Bulgarian Split Squat",
    emoji: "🔥",
    category: "Lower Body",
    day: "Day 4 – Lower Body",
    sets: "3",
    reps: "10 each leg",
    muscles: ["Quads", "Glutes", "Hamstrings", "Balance"],
    difficulty: "Intermediate",
    steps: [
      "Stand about 2 feet in front of a bench or chair, facing away from it.",
      "Reach one foot back and rest the top of your foot on the bench.",
      "Hold dumbbells by your sides or place hands on your hips.",
      "Keep your chest upright and core engaged.",
      "Bend your front knee and lower your back knee toward the floor.",
      "Lower until your front thigh is roughly parallel to the ground.",
      "Press through the heel of your front foot to return to standing."
    ],
    tips: [
      "Front knee should not cave inward — push it slightly outward",
      "The further your front foot, the more glute activation",
      "Go slow on the descent — this is where the real work is",
      "Use a mirror to check your form initially"
    ],
    mistakes: [
      "Front foot too close to the bench (too much pressure on the knee)",
      "Leaning the torso too far forward",
      "Letting the front knee collapse inward",
      "Rushing the movement — slow and controlled wins"
    ],
    pawsomeTip: "One paw forward, one paw back — like a cat striking a dramatic pose! 🐾✨",
    youtubeId: "2C-uNgKwPLE"
  },
  {
    id: "lower-body-10",
    name: "Seated Hip Adduction",
    emoji: "💜",
    category: "Lower Body",
    day: "Day 1 – Lower Body",
    sets: "3",
    reps: "15",
    muscles: ["Inner Thighs (Adductors)", "Groin"],
    difficulty: "Beginner",
    steps: [
      "Sit in the hip adduction machine with the pads on the outside of your knees.",
      "Adjust the machine so your legs start slightly wider than your natural stance.",
      "Sit tall with your back flat against the pad.",
      "Squeeze your inner thighs and bring your legs together against the resistance.",
      "Hold for 1 second at the peak contraction.",
      "Slowly allow your legs to return to the starting position.",
      "Repeat without bouncing at the end range."
    ],
    tips: [
      "Focus on squeezing from the inner thigh, not the knee",
      "Slow and controlled — the inner thighs respond well to time under tension",
      "This pairs perfectly with hip abduction for balanced leg sculpting",
      "Don't go so wide that you feel discomfort in the hip joint"
    ],
    mistakes: [
      "Using too much weight and losing control",
      "Rushing through — this is a sculpting movement",
      "Not sitting upright in the machine",
      "Bouncing at the end range"
    ],
    pawsomeTip: "Inner thigh activation — like a cat slowly wrapping their paws around a snuggly toy! 🐱💕",
    youtubeId: "T9Y4xqGDNs0"
  },
  {
    id: "lower-body-11",
    name: "Curtsy Lunge",
    emoji: "🌺",
    category: "Lower Body",
    day: "Day 4 – Lower Body",
    sets: "3",
    reps: "12 each leg",
    muscles: ["Glutes (Medius)", "Quads", "Inner Thighs"],
    difficulty: "Intermediate",
    steps: [
      "Stand with feet hip-width apart, hands on your hips or holding light dumbbells.",
      "Step your right foot diagonally behind your left leg, crossing it behind.",
      "Bend both knees to lower into a curtsy-style lunge.",
      "Keep your front knee tracking over your front foot — don't let it cave in.",
      "Lower until your back knee nearly touches the ground.",
      "Drive through the heel of your front foot to return to standing.",
      "Alternate sides or complete all reps on one side before switching."
    ],
    tips: [
      "Keep your torso upright throughout the movement",
      "The wider the cross-behind, the more glute medius activation",
      "Great for sculpting that outer glute 'shelf' shape",
      "Add dumbbells when the bodyweight version becomes easy"
    ],
    mistakes: [
      "Front knee caving inward",
      "Leaning the torso heavily to one side",
      "Taking too small a step — go wider for more range",
      "Losing balance — it takes practice, keep going!"
    ],
    pawsomeTip: "Curtsy for the queen you are! Even cats bow to no one, but you're royalty! 👑🐱",
    youtubeId: "8p6mCMbzCXQ"
  },
  {
    id: "lower-body-12",
    name: "Glute Bridge",
    emoji: "🌟",
    category: "Lower Body",
    day: "Day 1 & 4 – Lower Body",
    sets: "3",
    reps: "20",
    muscles: ["Glutes", "Hamstrings", "Core"],
    difficulty: "Beginner",
    steps: [
      "Lie on your back with knees bent and feet flat on the floor, hip-width apart.",
      "Place your arms by your sides, palms pressing gently into the floor.",
      "Engage your core and squeeze your glutes.",
      "Press through your heels to lift your hips up until your body forms a straight line.",
      "Hold at the top for 2 seconds, squeezing glutes as hard as possible.",
      "Lower your hips back down slowly — don't crash to the floor.",
      "Repeat, keeping tension in the glutes throughout."
    ],
    tips: [
      "Drive through the heels, not the toes",
      "Squeeze glutes at the top — this is where the magic happens",
      "Progress to single-leg or weighted versions when this gets easy",
      "Great warm-up before heavy lower body days"
    ],
    mistakes: [
      "Feet too far forward or too close",
      "Not squeezing at the top",
      "Letting the lower back do the work instead of the glutes",
      "Dropping the hips too quickly"
    ],
    pawsomeTip: "Hips up high like a cat doing a full backstretch — pure feline bliss and booty gains! 😻",
    youtubeId: "wPM8icPu6H8"
  },
  {
    id: "lower-body-13",
    name: "Walking Lunges",
    emoji: "👣",
    category: "Lower Body",
    day: "Day 4 – Lower Body",
    sets: "3",
    reps: "12 each leg",
    muscles: ["Quads", "Glutes", "Hamstrings", "Balance"],
    difficulty: "Beginner",
    steps: [
      "Stand tall with feet together, holding dumbbells by your sides (optional).",
      "Step your right foot forward and lower into a lunge — both knees at 90°.",
      "Front knee stays over your ankle — don't let it go past your toes.",
      "Drive through your front heel to bring your back foot forward.",
      "Step the left foot forward into the next lunge — alternate continuously.",
      "Keep your torso upright and core engaged the entire time.",
      "Walk the length of the room (or do stationary alternating lunges if space is limited)."
    ],
    tips: [
      "Big stride for more glute activation, smaller for more quads",
      "Look straight ahead — don't look down",
      "Squeeze the glute of your front leg as you press up",
      "Start with bodyweight before adding dumbbells"
    ],
    mistakes: [
      "Front knee caving inward",
      "Letting the torso lean forward",
      "Taking steps too small — go for a full stride",
      "Rushing — slow walking lunges are more effective"
    ],
    pawsomeTip: "Walk like a confident cat strutting down the hallway — purposeful, sassy, unstoppable! 🐈",
    youtubeId: "L8fvypPrzzs"
  },
  {
    id: "lower-body-14",
    name: "Cable Pull-Through",
    emoji: "🏋️‍♀️",
    category: "Lower Body",
    day: "Day 1 – Lower Body",
    sets: "3",
    reps: "12",
    muscles: ["Glutes", "Hamstrings", "Lower Back"],
    difficulty: "Intermediate",
    steps: [
      "Set a cable machine to the lowest setting with a rope attachment.",
      "Stand facing away from the machine, straddle the cable with feet shoulder-width apart.",
      "Reach back and grab the rope between your legs.",
      "Hinge at the hips and let the weight pull your hips back — feel the hamstring stretch.",
      "Drive your hips forward powerfully to stand up tall, squeezing your glutes at the top.",
      "Let the cable pull back through your legs for the next rep.",
      "Keep your spine neutral throughout — no rounding!"
    ],
    tips: [
      "Think hip hinge, not squat — let the hips drive the movement",
      "Squeeze hard at the top for maximum glute activation",
      "Light weight to learn the movement before going heavier",
      "Great alternative to RDL if lower back is fatigued"
    ],
    mistakes: [
      "Squatting instead of hinging",
      "Rounding the back",
      "Standing too far from the machine (losing cable tension)",
      "Not achieving full hip extension at the top"
    ],
    pawsomeTip: "Pull through like a fierce cat going after what they want — with full hip power! 🐾🔥",
    youtubeId: "tpczTeSkHz0"
  },
  // ─── UPPER BODY ─────────────────────────────────────────────────────────────
  {
    id: "lat-pulldown",
    name: "Lat Pulldown",
    emoji: "🦋",
    category: "Upper Body",
    day: "Day 2 & 5 – Upper Body",
    sets: "4",
    reps: "12",
    muscles: ["Lats", "Biceps", "Rear Shoulders"],
    difficulty: "Beginner",
    steps: [
      "Sit at the lat pulldown machine and secure your thighs under the pad.",
      "Grip the bar slightly wider than shoulder-width, palms facing away from you.",
      "Lean back slightly (about 15–20°) and pull your shoulder blades down and back.",
      "Pull the bar down toward your upper chest, leading with your elbows.",
      "Touch the bar to your upper chest or chin-level.",
      "Hold for 1 second and squeeze your lats.",
      "Slowly allow the bar to rise back up to full arm extension."
    ],
    tips: [
      "Think 'elbows down to pockets' — not 'pull with hands'",
      "Don't shrug — keep shoulders away from ears",
      "Slight lean back is okay, but don't turn it into a row",
      "Full stretch at the top activates the full lat muscle"
    ],
    mistakes: [
      "Pulling with arms only, not engaging the lats",
      "Shrugging the shoulders up",
      "Using momentum and swinging",
      "Not getting full extension at the top"
    ],
    pawsomeTip: "Like a cat stretching their paws wide and then pulling in — majestic back engagement! 🐾",
    youtubeId: "CAwf7n6Luuc"
  },
  {
    id: "chest-press",
    name: "Machine Chest Press",
    emoji: "💪",
    category: "Upper Body",
    day: "Day 2 & 5 – Upper Body",
    sets: "4",
    reps: "12",
    muscles: ["Chest (Pecs)", "Shoulders", "Triceps"],
    difficulty: "Beginner",
    steps: [
      "Adjust the seat so the handles are at chest height.",
      "Sit with your back flat against the pad, feet flat on the floor.",
      "Grip the handles with palms facing forward.",
      "Exhale and press the handles forward until your arms are almost fully extended.",
      "Hold for 1 second at full extension.",
      "Inhale and slowly bring the handles back to chest level.",
      "Keep your chest up and shoulder blades squeezed together throughout."
    ],
    tips: [
      "Squeeze your chest like you're trying to squish something between your boobs",
      "Don't fully lock out elbows — keep a tiny bend at the top",
      "Control the return — slow and steady wins the gains!",
      "Keep your back flat — no arching off the pad"
    ],
    mistakes: [
      "Bouncing the weight from the chest",
      "Flaring elbows out too wide (shoulder danger!)",
      "Rushing through reps",
      "Not getting full range of motion"
    ],
    pawsomeTip: "Chest proud like a cat showing off their fluffiest belly! Confidence + strength! 😸",
    youtubeId: "rT7DgCr-3pg"
  },
  {
    id: "shoulder-press",
    name: "Dumbbell Shoulder Press",
    emoji: "🙌",
    category: "Upper Body",
    day: "Day 2 & 5 – Upper Body",
    sets: "3",
    reps: "12",
    muscles: ["Shoulders (Deltoids)", "Triceps", "Upper Traps"],
    difficulty: "Beginner",
    steps: [
      "Sit on a bench with back support, or stand with feet shoulder-width apart.",
      "Hold dumbbells at shoulder height, elbows bent at 90°, palms facing forward.",
      "Engage your core to protect your lower back.",
      "Press the dumbbells straight up above your head until arms are almost fully extended.",
      "Bring the dumbbells slightly together at the top (like forming a triangle).",
      "Slowly lower back to the starting position over 2–3 seconds.",
      "Keep your wrists straight throughout — don't let them bend back."
    ],
    tips: [
      "Core tight to avoid arching your lower back",
      "Press in a straight line — don't flare out wide",
      "Controlled descent is where the real work happens",
      "Start lighter than you think — shoulders are sensitive!"
    ],
    mistakes: [
      "Arching lower back (core needs to stay engaged!)",
      "Pressing in a wide arc rather than straight up",
      "Locking elbows out at the top",
      "Shrugging throughout — keep shoulders down"
    ],
    pawsomeTip: "Shoulders like a cat sitting tall and regal — posture is everything! 👑",
    youtubeId: "qEwKCR5JCog"
  },
  {
    id: "tricep-pushdown",
    name: "Tricep Pushdown",
    emoji: "💅",
    category: "Upper Body",
    day: "Day 2 & 5 – Upper Body",
    sets: "3",
    reps: "15",
    muscles: ["Triceps", "Forearms"],
    difficulty: "Beginner",
    steps: [
      "Stand at a cable machine with a straight bar or rope attachment at the top.",
      "Grab the attachment with both hands, elbows tucked at your sides.",
      "Lean forward slightly and engage your core.",
      "Push the bar/rope downward by extending your elbows until arms are straight.",
      "Squeeze your triceps hard at the bottom for 1 second.",
      "Slowly allow your forearms to return up to just past 90° at the elbow.",
      "Keep your upper arms completely still — only your forearms should move!"
    ],
    tips: [
      "Elbows stay glued to your sides — no chicken wings!",
      "Full extension at the bottom for maximum tricep activation",
      "Don't lean too far forward — slight lean is okay",
      "Rope attachment allows you to twist out at the bottom for extra squeeze"
    ],
    mistakes: [
      "Elbows drifting away from the body",
      "Using the back/shoulders to push down",
      "Not getting full extension",
      "Going too heavy and losing form"
    ],
    pawsomeTip: "Arms like noodles? Not on our watch! Tight arms = confident cat energy! 😼",
    youtubeId: "2-LAMcpzODU"
  },
  {
    id: "bicep-curl",
    name: "Dumbbell Bicep Curl",
    emoji: "🌟",
    category: "Upper Body",
    day: "Day 2 & 5 – Upper Body",
    sets: "3",
    reps: "12",
    muscles: ["Biceps", "Forearms"],
    difficulty: "Beginner",
    steps: [
      "Stand with feet shoulder-width apart, a dumbbell in each hand, palms facing forward.",
      "Keep your elbows tucked close to your body and your back straight.",
      "Curl both dumbbells upward by bending your elbows, rotating your wrists if needed.",
      "Bring the dumbbells to shoulder height, squeezing your biceps at the top.",
      "Hold for 1 second and feel that squeeze!",
      "Slowly lower the dumbbells back down over 2–3 seconds to full arm extension.",
      "Avoid swinging your body — keep it strict and controlled."
    ],
    tips: [
      "Full range of motion — don't stop halfway down",
      "No swinging! The cheat version builds ego, not biceps",
      "Rotate wrists slightly as you curl for better activation",
      "Alternate arms to focus on each one, or do both together"
    ],
    mistakes: [
      "Swinging the body to help lift the weight",
      "Elbows drifting forward",
      "Partial reps at the bottom",
      "Rushing the eccentric (lowering) phase"
    ],
    pawsomeTip: "Flex those biceps like a cat fluffing up to look bigger — show off those gains! 😻",
    youtubeId: "ykJmrZ5v0Oo"
  },
  {
    id: "face-pull",
    name: "Face Pull",
    emoji: "🎀",
    category: "Upper Body",
    day: "Day 2 & 5 – Upper Body",
    sets: "3",
    reps: "15",
    muscles: ["Rear Deltoids", "Rotator Cuff", "Upper Back", "Traps"],
    difficulty: "Beginner",
    steps: [
      "Set a cable machine at face height with a rope attachment.",
      "Grab both ends of the rope with thumbs pointing toward you.",
      "Step back until there's tension in the cable, feet shoulder-width apart.",
      "Pull the rope toward your face, keeping your elbows at shoulder height.",
      "Separate your hands as you pull — aiming for your ears.",
      "Squeeze your shoulder blades together and your rear delts hard at the end.",
      "Slowly extend your arms back to the starting position."
    ],
    tips: [
      "Elbows should stay at or above shoulder height throughout",
      "Think 'pull to the face, not the neck'",
      "This exercise is incredible for posture — do it every session!",
      "Light weight, high reps — technique first always"
    ],
    mistakes: [
      "Pulling too low (becomes a row, not a face pull)",
      "Elbows dropping below shoulders",
      "Using too heavy weight and losing form",
      "Not separating hands at the end of the movement"
    ],
    pawsomeTip: "Good posture is your superpower — stand tall like a confident kitty! 🐈",
    youtubeId: "eIq5CB9JfKE"
  },
  // ─── UPPER BODY – NEW ───────────────────────────────────────────────────────
  {
    id: "upper-body-7",
    name: "Seated Cable Row",
    emoji: "🚣‍♀️",
    category: "Upper Body",
    day: "Day 2 & 5 – Upper Body",
    sets: "3",
    reps: "12",
    muscles: ["Mid-Back", "Lats", "Biceps", "Rear Delts"],
    difficulty: "Beginner",
    steps: [
      "Sit at the cable row machine with your feet on the footrests and knees slightly bent.",
      "Grab the handle with both hands and sit upright — chest up, back neutral.",
      "Start with arms extended and feel a stretch in your upper back.",
      "Drive your elbows back, pulling the handle toward your lower chest.",
      "Squeeze your shoulder blades together hard at the end of the pull.",
      "Hold for 1 second, then slowly extend arms back to starting position.",
      "Keep your torso still — don't lean back and forward like a rowing machine!"
    ],
    tips: [
      "Lead with the elbows, not the hands",
      "Torso should barely move — all the work is in your back",
      "Feel the squeeze between your shoulder blades at the peak",
      "Use a wide grip for more rear delt activation"
    ],
    mistakes: [
      "Leaning back excessively to pull more weight",
      "Shrugging shoulders up during the pull",
      "Losing the neutral back position",
      "Letting arms fly forward uncontrolled"
    ],
    pawsomeTip: "Row like a cat pulling their favorite toy toward them — precise, controlled, focused! 🐾",
    youtubeId: "GZbfZ033f74"
  },
  {
    id: "upper-body-8",
    name: "Dumbbell Lateral Raise",
    emoji: "🕊️",
    category: "Upper Body",
    day: "Day 2 – Upper Body",
    sets: "3",
    reps: "15",
    muscles: ["Side Deltoids", "Traps"],
    difficulty: "Beginner",
    steps: [
      "Stand with feet hip-width apart, a light dumbbell in each hand by your sides.",
      "Slight bend in your elbows throughout — not straight, not too bent.",
      "Brace your core and keep your chest up.",
      "Raise both arms out to the sides until they reach shoulder height.",
      "Lead with your pinkies slightly (internally rotate) for better side delt activation.",
      "Hold for a brief moment at the top.",
      "Slowly lower the dumbbells back down over 3 seconds — that slow descent burns!"
    ],
    tips: [
      "Go lighter than you think — lateral raises are humbling!",
      "Pinky slightly higher than thumb at the top",
      "Slow on the way down — the eccentric builds the most muscle",
      "Don't shrug — this isolates the side delts, not traps"
    ],
    mistakes: [
      "Using too much weight and swinging",
      "Raising arms above shoulder height",
      "Shrugging shoulders to help lift",
      "Bending elbows too much (turns into a bicep curl)"
    ],
    pawsomeTip: "Spread those wings like a majestic cat stretching wide after a nap — side delts incoming! 🐱✨",
    youtubeId: "3VcKaXpzqRo"
  },
  {
    id: "upper-body-9",
    name: "Push-Up",
    emoji: "💥",
    category: "Upper Body",
    day: "Day 5 – Upper Body",
    sets: "3",
    reps: "10–15",
    muscles: ["Chest", "Triceps", "Shoulders", "Core"],
    difficulty: "Beginner",
    steps: [
      "Start in a high plank: hands slightly wider than shoulder-width, body in a straight line.",
      "Engage your core so your hips don't sag or pike up.",
      "Slowly lower your chest toward the floor, elbows at about 45° from your body.",
      "Lower until your chest nearly touches or grazes the floor.",
      "Press through your palms to push back up to the starting position.",
      "Fully extend at the top — push through to protract your shoulder blades.",
      "Modify: drop to your knees while keeping the same body alignment if needed."
    ],
    tips: [
      "Body should be a straight plank from head to heels",
      "Elbows at 45° — not flared wide, not tucked tight",
      "Look slightly ahead, not straight down",
      "Start on knees if regular push-ups are too challenging — no shame!"
    ],
    mistakes: [
      "Sagging hips (core not engaged)",
      "Neck craning forward instead of staying neutral",
      "Elbows flaring out too wide",
      "Partial range of motion — go all the way down!"
    ],
    pawsomeTip: "Cats stretch into a low pounce position naturally — your push-up is basically cat instinct! 🐱💪",
    youtubeId: "IODxDxX7oi4"
  },
  {
    id: "upper-body-10",
    name: "Overhead Tricep Extension",
    emoji: "🌙",
    category: "Upper Body",
    day: "Day 5 – Upper Body",
    sets: "3",
    reps: "12",
    muscles: ["Triceps (Long Head)", "Shoulders (stabilizer)"],
    difficulty: "Beginner",
    steps: [
      "Sit or stand, holding a single dumbbell with both hands at the top.",
      "Lift the dumbbell overhead until arms are fully extended.",
      "Keep your elbows close to your head — they should not flare out.",
      "Slowly bend at the elbows to lower the dumbbell behind your head.",
      "Lower until you feel a deep stretch in your triceps.",
      "Press the dumbbell back up by extending your elbows to the starting position.",
      "Only your forearms should move — upper arms stay still!"
    ],
    tips: [
      "Elbows stay pointing forward — don't let them flare wide",
      "Core engaged to avoid arching the lower back overhead",
      "Full stretch at the bottom = full muscle activation",
      "Great for developing the long head of the tricep (arm shape!)"
    ],
    mistakes: [
      "Elbows flaring outward",
      "Arching the lower back to help lift",
      "Not getting full range at the bottom",
      "Gripping the dumbbell incorrectly — use both hands around the weight"
    ],
    pawsomeTip: "Arms overhead like a cat doing the most dramatic stretch ever — beautiful tricep extension! 😸",
    youtubeId: "nRiJVZDpdL0"
  },
  {
    id: "upper-body-11",
    name: "Dumbbell Bent-Over Row",
    emoji: "🎯",
    category: "Upper Body",
    day: "Day 2 – Upper Body",
    sets: "3",
    reps: "12",
    muscles: ["Upper Back", "Lats", "Biceps", "Rear Delts"],
    difficulty: "Intermediate",
    steps: [
      "Hold a dumbbell in each hand, feet hip-width apart.",
      "Hinge forward at the hips until your torso is roughly parallel to the floor.",
      "Let the dumbbells hang directly below your chest, arms straight.",
      "Pull both dumbbells up toward your lower chest, driving elbows back.",
      "Squeeze your shoulder blades together hard at the top.",
      "Lower the dumbbells back down with control to full arm extension.",
      "Keep your back flat and spine neutral throughout — no rounding!"
    ],
    tips: [
      "Drive elbows back and up, not just up",
      "Think about pulling your elbows toward the ceiling",
      "Keep your neck neutral — eyes looking slightly forward, not down",
      "Engage your core to protect your lower back in the hinge position"
    ],
    mistakes: [
      "Rounding the upper back",
      "Using momentum by jerking upright",
      "Not getting full range — arms need to fully extend at the bottom",
      "Torso not parallel enough — stand too upright and it becomes a shrug"
    ],
    pawsomeTip: "Row those weights like a determined cat dragging their toy across the floor! 🐈‍⬛🎯",
    youtubeId: "FWJR5Ve8bnQ"
  },
  {
    id: "upper-body-12",
    name: "Cable Chest Fly",
    emoji: "🦋",
    category: "Upper Body",
    day: "Day 5 – Upper Body",
    sets: "3",
    reps: "15",
    muscles: ["Chest (Pecs)", "Front Deltoids"],
    difficulty: "Intermediate",
    steps: [
      "Set two cable pulleys to chest height (or use dumbbells on an incline bench).",
      "Stand between the cables, grab both handles, and step one foot forward.",
      "Arms should be out to the sides with a slight bend in the elbows.",
      "Bring both handles together in front of your chest in a hugging motion.",
      "Squeeze your chest together hard at the peak contraction.",
      "Slowly open your arms back to the starting position — feel the chest stretch.",
      "Keep your core tight and torso stable throughout."
    ],
    tips: [
      "Think 'hugging a big tree' — arc motion, not straight pull",
      "Keep the bend in your elbows consistent throughout",
      "The stretch at the end is where chest growth happens",
      "Light weight, full range beats heavy weight with half the movement"
    ],
    mistakes: [
      "Bending elbows too much (turns into a press)",
      "Using too much weight and losing the fly motion",
      "Shrugging during the movement",
      "Not getting a full chest stretch at the end position"
    ],
    pawsomeTip: "Hug it out like a cat greeting their favorite human — chest squeeze for the win! 😻💕",
    youtubeId: "Iwe6AmxVf7o"
  },
  {
    id: "upper-body-13",
    name: "Arnold Press",
    emoji: "✨",
    category: "Upper Body",
    day: "Day 5 – Upper Body",
    sets: "3",
    reps: "10",
    muscles: ["All 3 Deltoid Heads", "Triceps", "Upper Traps"],
    difficulty: "Intermediate",
    steps: [
      "Sit on a bench, holding dumbbells at chin height with palms facing YOU (reverse grip).",
      "This is the starting position — elbows pointing forward, dumbbells near face.",
      "As you press up, rotate your palms outward so they face forward at the top.",
      "Complete the press to full arm extension overhead.",
      "Reverse the rotation on the way down — palms rotate back toward you.",
      "Lower back to chin height with palms facing inward to complete one rep.",
      "The rotation should be smooth and continuous throughout the movement."
    ],
    tips: [
      "The rotation targets all 3 heads of the deltoid — that's what makes it special",
      "Go lighter than a regular press — the rotation adds difficulty",
      "Slow, controlled rotation is key to getting the benefit",
      "Named after Arnold Schwarzenegger — feel epic doing these!"
    ],
    mistakes: [
      "Rotating too fast and losing control",
      "Not rotating fully — get the full range of the movement",
      "Too heavy to maintain the rotation",
      "Arching the lower back"
    ],
    pawsomeTip: "Spin it up like a cat showing off every angle of their magnificence — full shoulder glow-up! 🐱✨",
    youtubeId: "6Z15_WdXmVw"
  },
  {
    id: "upper-body-14",
    name: "Resistance Band Pull-Apart",
    emoji: "🎀",
    category: "Upper Body",
    day: "Day 2 & 5 – Upper Body",
    sets: "3",
    reps: "20",
    muscles: ["Rear Delts", "Upper Back", "Rotator Cuff"],
    difficulty: "Beginner",
    steps: [
      "Hold a light resistance band with both hands, arms extended in front at shoulder height.",
      "Palms facing down, hands about shoulder-width apart on the band.",
      "Pull the band apart by moving your hands outward and backward.",
      "Keep your arms straight as the band stretches across your chest.",
      "Squeeze your shoulder blades together at full stretch.",
      "Slowly bring your hands back together to the starting position.",
      "Maintain arm height at shoulder level throughout."
    ],
    tips: [
      "Perform this between every upper body set for posture — it's a game changer!",
      "Keep arms straight — don't bend the elbows",
      "Focus on the squeeze between shoulder blades",
      "Can do overhand or underhand grip — both work great"
    ],
    mistakes: [
      "Bending the elbows (reduces effectiveness)",
      "Using too strong a band and losing range",
      "Not squeezing at full stretch",
      "Letting arms drop below shoulder height"
    ],
    pawsomeTip: "Stretch it apart like a cat doing a full body extension after a long nap — ahhhh! 🐾💕",
    youtubeId: "YCGDMGnRSOM"
  },
  // ─── CARDIO ──────────────────────────────────────────────────────────────────
  {
    id: "level-up-walk",
    name: "Level Up Walk",
    emoji: "🚶‍♀️",
    category: "Cardio",
    day: "Day 3 – Fun Cardio",
    sets: "1",
    reps: "25–30 min",
    muscles: ["Glutes", "Legs", "Cardio System"],
    difficulty: "Beginner",
    steps: [
      "Start on a treadmill at 0% incline, warm up for 2 minutes at 3.5 mph.",
      "Increase incline to 5% and walk for 5 minutes.",
      "Bump to 8% incline for the next 5 minutes.",
      "Go to 10–12% incline for 10 minutes — feel that burn!",
      "Drop back to 5% for 3 minutes to recover.",
      "Finish with 2 minutes at 0% for cool down.",
      "Arms should swing naturally — don't hold the rails!"
    ],
    tips: [
      "Keep your chest up and don't lean into the incline",
      "Don't hold the handrails — that's cheating the calorie burn!",
      "Stay hydrated — sip water every 5–10 minutes",
      "Music or a podcast makes this fly by!"
    ],
    mistakes: [
      "Holding the rails (reduces effectiveness significantly)",
      "Leaning too far forward on high inclines",
      "Starting too fast before warming up"
    ],
    pawsomeTip: "Incline walking is like climbing to cat heaven — the view from the top is worth it! ☁️🐱",
    youtubeId: "t64LXeQQivM"
  },
  {
    id: "interval-game",
    name: "Interval Game",
    emoji: "🎮",
    category: "Cardio",
    day: "Day 3 – Fun Cardio",
    sets: "6",
    reps: "30s sprint / 90s walk",
    muscles: ["Full Body", "Cardio System", "Legs"],
    difficulty: "Intermediate",
    steps: [
      "Warm up on the treadmill at a comfortable walk for 5 minutes.",
      "Set the speed to a challenging run/jog speed (whatever pushes you!).",
      "Sprint for 30 seconds at that high speed — give it your all!",
      "Immediately reduce speed and walk for 90 seconds to recover.",
      "Repeat the sprint-walk cycle 6 times total.",
      "Cool down with 5 minutes of easy walking.",
      "Each sprint should feel like a 7–8/10 effort level."
    ],
    tips: [
      "Start at a pace that challenges you but doesn't destroy you",
      "Each interval, try to maintain the same sprint speed",
      "Deep breathing during recovery helps you go harder on sprints",
      "Can be done on a bike too if treadmill feels intense"
    ],
    mistakes: [
      "Going too hard from the start and burning out",
      "Not recovering enough during the rest period",
      "Holding the rails during sprints",
      "Skipping the warm up"
    ],
    pawsomeTip: "Sprint like a cat who just spotted their favorite toy — full chaos energy! 😹",
    youtubeId: "8RVGdIyLzqg"
  },
  {
    id: "target-challenge",
    name: "Target Challenge",
    emoji: "🎯",
    category: "Cardio",
    day: "Day 3 – Fun Cardio",
    sets: "1",
    reps: "20 min",
    muscles: ["Full Body", "Cardio System"],
    difficulty: "Intermediate",
    steps: [
      "Choose 3 exercises: e.g., jump rope, jumping jacks, and high knees.",
      "Set a timer for 20 minutes.",
      "Perform exercise 1 for 1 minute, then rest for 30 seconds.",
      "Perform exercise 2 for 1 minute, then rest for 30 seconds.",
      "Perform exercise 3 for 1 minute, then rest for 30 seconds.",
      "Cycle through all 3 exercises repeatedly until the timer ends.",
      "Track your total reps per exercise each session to track improvement!"
    ],
    tips: [
      "Pick exercises you actually enjoy — this is supposed to be fun!",
      "Track your reps each session and try to beat your record",
      "Modify exercises if needed — do step touches instead of jumps",
      "Go at YOUR pace — this isn't a competition"
    ],
    mistakes: [
      "Choosing exercises you hate (you won't stick to it!)",
      "Not tracking progress",
      "Going too hard and dreading it next time"
    ],
    pawsomeTip: "You're the cat chasing the laser dot — playful, focused, unstoppable! 🔴🐱",
    youtubeId: null
  },
  {
    id: "hyrox-fun",
    name: "HYROX Fun Mode",
    emoji: "🏅",
    category: "Cardio",
    day: "Day 3 – Fun Cardio",
    sets: "2",
    reps: "Circuit",
    muscles: ["Full Body", "Endurance", "Strength"],
    difficulty: "Advanced",
    steps: [
      "Do a 5-minute warm-up jog or light cardio.",
      "Station 1: 200m row on the rowing machine.",
      "Station 2: 25 wall balls (throw a medicine ball to a target).",
      "Station 3: 50m sled push (or substitute: 20 goblet squats).",
      "Station 4: 100m farmer's carry (heavy dumbbells by your sides).",
      "Rest 2–3 minutes between full circuits.",
      "Complete 2 full rounds — rest more if needed, quality over speed!"
    ],
    tips: [
      "This is a workout, not a race — rest as needed",
      "Substitute any equipment you don't have access to",
      "Stay hydrated throughout",
      "This is a harder session — save it for high-energy days"
    ],
    mistakes: [
      "Going too fast and compromising form",
      "Skipping stations because they're hard",
      "Not hydrating enough before and during"
    ],
    pawsomeTip: "HYROX mode: when the cat activates maximum zoomies and nothing can stop them! 🌪️🐈",
    youtubeId: null
  },
  // ─── CARDIO – NEW ─────────────────────────────────────────────────────────
  {
    id: "cardio-5",
    name: "Jump Rope HIIT",
    emoji: "🪢",
    category: "Cardio",
    day: "Day 3 – Fun Cardio",
    sets: "5",
    reps: "40s on / 20s off",
    muscles: ["Calves", "Cardio System", "Coordination", "Core"],
    difficulty: "Intermediate",
    steps: [
      "Grab a jump rope and find a space with enough clearance above and around you.",
      "Start with both feet together, rope behind you.",
      "Swing the rope overhead and jump as it passes under your feet.",
      "Stay light on your feet — jump on the balls of your feet, not flat-footed.",
      "Jump for 40 seconds at a pace that challenges your breathing.",
      "Rest for 20 seconds — shake out your wrists and feet.",
      "Repeat for 5 rounds and feel the cardio burn!"
    ],
    tips: [
      "Small wrist circles do the work — no big arm movements",
      "Eyes forward, slight forward lean in the torso",
      "No rope? Do the same motion with imaginary handles — still works!",
      "Start slow to find your rhythm before going fast"
    ],
    mistakes: [
      "Jumping too high — small jumps only!",
      "Tensing shoulders up by the ears",
      "Big arm swings instead of wrist rotation",
      "Going too fast before you've mastered the rhythm"
    ],
    pawsomeTip: "Bounce like a cat who just spotted a bug on the floor — light, fast, totally chaotic! 😹🪢",
    youtubeId: "lMcVB4_GCBo"
  },
  {
    id: "cardio-6",
    name: "Dance Cardio",
    emoji: "💃",
    category: "Cardio",
    day: "Day 3 – Fun Cardio",
    sets: "1",
    reps: "20–30 min",
    muscles: ["Full Body", "Cardio System", "Coordination"],
    difficulty: "Beginner",
    steps: [
      "Open YouTube and search 'Zumba beginner' or 'dance cardio for beginners'.",
      "Clear a space in your room — you need room to move!",
      "Follow along with the instructor — don't worry if you mess up steps.",
      "Focus on keeping your body moving and your heart rate up.",
      "The basic steps: step-touch, salsa step, grapevine, march — all beginner-friendly.",
      "Keep smiling — this is supposed to be FUN!",
      "Cool down with slow marching in place and gentle stretches after."
    ],
    tips: [
      "Do NOT worry about looking perfect — nobody's watching!",
      "Even half-following the moves counts — just keep moving",
      "Heather Robertson on YouTube has great guided dance cardio",
      "This burns just as many calories as 'real' cardio but feels like a party"
    ],
    mistakes: [
      "Stopping when you get a move wrong — just keep going!",
      "Choosing too advanced a class to start",
      "Overthinking the steps instead of feeling the music"
    ],
    pawsomeTip: "Dance like a cat chasing their reflection — silly, joyful, and absolutely iconic! 🐱💃",
    youtubeId: "gC_L9qAHVJ8"
  },
  {
    id: "cardio-7",
    name: "Stair Climber",
    emoji: "🏔️",
    category: "Cardio",
    day: "Day 3 – Fun Cardio",
    sets: "1",
    reps: "20 min",
    muscles: ["Glutes", "Quads", "Calves", "Cardio System"],
    difficulty: "Intermediate",
    steps: [
      "Step onto the stair climber machine and set the speed to a comfortable challenge level.",
      "Hold the rails lightly for balance only — don't lean on them!",
      "Step with your full foot on each step, pushing through the heel for glute activation.",
      "Keep your body upright — slight forward lean is okay, but no hunching.",
      "Find your rhythm and maintain steady breathing.",
      "Increase the speed every 5 minutes for a progressive challenge.",
      "Cool down at a slow pace for the last 2 minutes."
    ],
    tips: [
      "Holding the rails removes up to 40% of the workout — let go!",
      "Full foot contact on each step = more glute work",
      "Try skipping steps (every other one) for extra glute burn",
      "The stair climber burns more calories than the treadmill at the same effort"
    ],
    mistakes: [
      "Leaning heavily on the handrails",
      "Going so fast you lose form",
      "Only using toes — put your whole foot on the step",
      "Hunching forward — stay tall!"
    ],
    pawsomeTip: "Climb like a cat who spotted a bird on the top shelf — determined, focused, unstoppable! 🐱🏔️",
    youtubeId: "ILlNPYsv51c"
  },
  // ─── LIGHT ACTIVITY ──────────────────────────────────────────────────────────
  {
    id: "steps-walk",
    name: "Daily Steps Walk",
    emoji: "👟",
    category: "Light Activity",
    day: "Day 6 – Light Activity",
    sets: "1",
    reps: "6,000–8,000 steps",
    muscles: ["Legs", "Cardio", "Mental Wellbeing"],
    difficulty: "Beginner",
    steps: [
      "Set your phone or fitness tracker to count steps.",
      "Start with a 15–20 minute morning walk if possible — fresh air is amazing!",
      "Take the stairs instead of elevators throughout the day.",
      "After lunch or dinner, go for a short 10–15 minute walk.",
      "Listen to your fave playlist, podcast, or call a friend while walking.",
      "Aim to reach 6,000–8,000 steps by end of day.",
      "Don't stress if you don't hit the goal every day — consistency over perfection!"
    ],
    tips: [
      "Morning walks boost your mood and metabolism for the whole day",
      "Break it into smaller chunks throughout the day if needed",
      "Good shoes matter — comfort = more walking!",
      "Walking outside in nature is even better for your mental health"
    ],
    mistakes: [
      "Waiting until the end of day to try to hit all steps at once",
      "Checking your step count every 5 minutes (stressful!)",
      "Skipping it because you don't have a full hour"
    ],
    pawsomeTip: "Every step counts! Even cats take leisurely strolls — it's their favorite hobby! 🐾",
    youtubeId: null
  },
  {
    id: "yoga",
    name: "Gentle Yoga Session",
    emoji: "🧘‍♀️",
    category: "Light Activity",
    day: "Day 6 – Light Activity",
    sets: "1",
    reps: "20–30 min",
    muscles: ["Full Body Flexibility", "Core", "Mental Wellbeing"],
    difficulty: "Beginner",
    steps: [
      "Find a quiet space and unroll your mat.",
      "Start in Child's Pose — hold for 5 breaths, letting your back relax completely.",
      "Move to Cat-Cow stretch: 10 slow breaths alternating between both poses.",
      "Flow through a few Sun Salutations (or modified versions) to warm up.",
      "Hold each pose for 5–8 breaths — don't rush!",
      "Finish in Savasana (lying flat on your back) for 3–5 minutes.",
      "Focus on breathing deeply throughout — yoga is as much mental as physical."
    ],
    tips: [
      "There's no 'wrong' in yoga — just do what feels good in your body",
      "Yin yoga (longer holds) is amazing for muscle recovery",
      "YouTube has great free beginner yoga flows",
      "Morning yoga is energizing; evening yoga helps sleep"
    ],
    mistakes: [
      "Forcing flexibility before you have it",
      "Holding your breath instead of breathing through poses",
      "Rushing through — yoga is supposed to be slow and mindful"
    ],
    pawsomeTip: "Cats are naturally yoga masters — the Cat-Cow pose is literally named after them! 😻",
    youtubeId: "v7AYKMP6rOE"
  },
  {
    id: "swimming",
    name: "Leisure Swimming",
    emoji: "🏊‍♀️",
    category: "Light Activity",
    day: "Day 6 – Light Activity",
    sets: "1",
    reps: "20–30 min",
    muscles: ["Full Body", "Cardio", "Core"],
    difficulty: "Beginner",
    steps: [
      "Warm up with a slow lap or two at the edge of the pool.",
      "Choose a stroke you're comfortable with — freestyle, breaststroke, or backstroke.",
      "Swim at a relaxed, conversational pace — you should be able to breathe comfortably.",
      "Rest at the wall between laps as needed.",
      "Mix in some water walking or floating if you need a break.",
      "Cool down with a few slow easy laps.",
      "Stretch your shoulders and legs by the poolside after."
    ],
    tips: [
      "Swimming is incredible full-body exercise without joint stress",
      "Focus on your breathing pattern — don't hold your breath",
      "Even just water walking counts on lighter days",
      "Swim caps protect your hair from chlorine!"
    ],
    mistakes: [
      "Trying to go fast before you have the technique",
      "Ignoring breathing rhythm",
      "Skipping the post-swim stretch"
    ],
    pawsomeTip: "Cats may not love water, but they'd absolutely love how toned swimming makes you! 💦🐾",
    youtubeId: null
  },
  {
    id: "stretching",
    name: "Full Body Stretch",
    emoji: "🌺",
    category: "Light Activity",
    day: "Day 6 – Light Activity",
    sets: "1",
    reps: "15–20 min",
    muscles: ["Full Body Flexibility", "Recovery"],
    difficulty: "Beginner",
    steps: [
      "Start with neck rolls — slowly roll your head in each direction, 5 times each.",
      "Shoulder cross-body stretch: pull one arm across your chest, hold 30 seconds each side.",
      "Standing quad stretch: pull your ankle to your glutes, hold 30 seconds each leg.",
      "Seated hamstring stretch: sit on the floor, legs out, reach toward your toes.",
      "Butterfly stretch: soles of feet together, gently push knees toward floor.",
      "Child's Pose: sit back on heels and stretch arms forward on the floor.",
      "Finish with lying spinal twist: on your back, drop knees to each side."
    ],
    tips: [
      "Hold each stretch for at least 20–30 seconds",
      "Never stretch to the point of pain — gentle tension only",
      "Breathe into each stretch — relax on the exhale",
      "Post-workout stretching is the best time (muscles are warm)"
    ],
    mistakes: [
      "Bouncing in a stretch (ballistic stretching — can cause injury)",
      "Holding your breath",
      "Rushing through — each stretch deserves time",
      "Skipping stretching altogether (recovery matters!)"
    ],
    pawsomeTip: "This is the cat stretch section! Cats stretch every single time they wake up — be like a cat! 🐱✨",
    youtubeId: null
  },
  // ─── LIGHT ACTIVITY – NEW ───────────────────────────────────────────────────
  {
    id: "light-activity-5",
    name: "Foam Rolling Recovery",
    emoji: "🌀",
    category: "Light Activity",
    day: "Day 6 – Light Activity",
    sets: "1",
    reps: "15–20 min",
    muscles: ["IT Band", "Quads", "Hamstrings", "Calves", "Upper Back"],
    difficulty: "Beginner",
    steps: [
      "Grab a foam roller and find a comfortable space on the floor.",
      "Start with your calves: place the roller under one calf and roll slowly up and down.",
      "When you hit a tender spot, pause and breathe through it for 20–30 seconds.",
      "Move to the IT band: lie on your side, roller under your outer thigh, roll from hip to knee.",
      "Upper back: sit on the floor, roller behind your mid-back, support your head and gently roll.",
      "Quads: lie face down, roller under thighs, roll from hip to knee.",
      "Finish with a gentle glute release: sit on the roller and cross one ankle over the knee."
    ],
    tips: [
      "Never roll directly over a joint — stay on the muscle bellies",
      "The sore spots = spots that need the most attention",
      "Slow is better than fast — let gravity do the work",
      "Do this after every workout for faster recovery"
    ],
    mistakes: [
      "Rolling too fast — slow down and find the tension",
      "Rolling directly on joints (knee, hip bone, spine)",
      "Holding your breath at tender spots — breathe through it!",
      "Skipping it because it's uncomfortable — that discomfort is progress!"
    ],
    pawsomeTip: "Rolling around on the floor like a content cat — but make it recovery! 🐱🌀",
    youtubeId: "vDUOTNEaxws"
  },
  {
    id: "light-activity-6",
    name: "Morning Mobility Flow",
    emoji: "🌅",
    category: "Light Activity",
    day: "Day 6 – Light Activity",
    sets: "1",
    reps: "10–15 min",
    muscles: ["Hip Flexors", "Spine", "Shoulders", "Ankles"],
    difficulty: "Beginner",
    steps: [
      "Start lying on your back — hug your knees to your chest and rock side to side.",
      "Move into Happy Baby pose: grab your feet, open your knees wide, hold for 5 breaths.",
      "Roll up to seated — do 10 neck rolls each direction.",
      "Stand up and do 10 hip circles in each direction.",
      "Lunge position hip flexor stretch: one knee down, lean forward gently, hold 30 sec each side.",
      "Standing thoracic rotation: hands behind head, rotate upper body 10 times each side.",
      "Finish with 10 ankle circles and toe raises to wake up the lower legs."
    ],
    tips: [
      "Best done first thing in the morning before your feet hit the floor",
      "These movements lubricate the joints and wake up the nervous system",
      "Don't force any movement — gentle exploration only",
      "Even 5 minutes of this is transformative for how your body feels all day"
    ],
    mistakes: [
      "Forcing range of motion in the morning when muscles are cold",
      "Skipping it because it seems too easy — consistency compounds!",
      "Rushing through instead of breathing into each position"
    ],
    pawsomeTip: "Morning stretch = cat's morning ritual! Wake up, stretch every inch, own the day! ☀️🐾",
    youtubeId: "4pKly2JojMw"
  },
  {
    id: "light-activity-7",
    name: "Pilates Core Flow",
    emoji: "🌊",
    category: "Light Activity",
    day: "Day 6 – Light Activity",
    sets: "1",
    reps: "20 min",
    muscles: ["Core", "Hip Flexors", "Lower Back", "Inner Thighs"],
    difficulty: "Beginner",
    steps: [
      "Lie on your back with knees bent, feet flat, and arms by your sides.",
      "Breathe in to prepare, then exhale and draw your navel toward your spine.",
      "Move 1 — Hundred: legs up at 45°, pump arms 100 times while breathing rhythmically.",
      "Move 2 — Single leg stretch: alternate pulling each knee to chest, extend the other leg.",
      "Move 3 — Leg circles: one leg extended up, draw small circles in each direction.",
      "Move 4 — Bridge: feet flat, lift and lower hips focusing on one vertebra at a time.",
      "Finish with a full body stretch — arms overhead, point your toes, then relax."
    ],
    tips: [
      "Quality over quantity — 5 perfect reps beats 20 sloppy ones",
      "Exhale on the effort — breath drives every Pilates movement",
      "Keep lower back gently imprinted into the mat (not arched)",
      "Sydney Cummings on YouTube has great beginner Pilates flows"
    ],
    mistakes: [
      "Holding your breath throughout",
      "Lower back arching off the mat",
      "Rushing through — Pilates is about slow, deliberate control",
      "Neglecting the breathing pattern — it's half the exercise!"
    ],
    pawsomeTip: "Flow like a cat moving in slow motion across a sunbeam — graceful, strong, and utterly focused! 🌊🐱",
    youtubeId: "9tgqUrWdlT0"
  },
  {
    id: "light-activity-8",
    name: "Evening Wind-Down Walk",
    emoji: "🌙",
    category: "Light Activity",
    day: "Day 6 – Light Activity",
    sets: "1",
    reps: "20–30 min",
    muscles: ["Legs", "Mental Wellbeing", "Stress Relief"],
    difficulty: "Beginner",
    steps: [
      "After dinner, put on comfortable shoes and head outside (or use a treadmill at slow speed).",
      "Walk at a leisurely, comfortable pace — this is NOT a workout, it's a decompression.",
      "Leave your headphones out for at least half — listen to the world around you.",
      "Let your mind wander, reflect on your day, or chat with someone.",
      "Walk for 20–30 minutes at whatever pace feels right.",
      "On the way back, take some slow deep breaths: inhale 4 counts, exhale 6 counts.",
      "Stretch for 5 minutes when you get home."
    ],
    tips: [
      "Evening walks significantly improve sleep quality",
      "Great for blood sugar regulation after dinner",
      "This counts toward your daily steps goal too!",
      "Walking with a partner or friend makes it even better"
    ],
    mistakes: [
      "Turning this into a speed walk — it defeats the purpose",
      "Being on your phone the whole time",
      "Skipping it because it 'doesn't count as real exercise' — it absolutely does!"
    ],
    pawsomeTip: "Night patrol, just like the neighborhood cat — mysterious, peaceful, and totally owning the evening! 🌙🐾",
    youtubeId: null
  }
];
const CATEGORIES = [
  "Lower Body",
  "Upper Body",
  "Cardio",
  "Light Activity"
];
const CATEGORY_META = {
  "Lower Body": {
    emoji: "🦵",
    color: "bg-primary/10 text-primary border-primary/20",
    gifCaption: "Leg day? More like LEG SLAY! 💪"
  },
  "Upper Body": {
    emoji: "💪",
    color: "bg-secondary/20 text-secondary-foreground border-secondary/30",
    gifCaption: "Arms of steel, heart of gold! 🌸"
  },
  Cardio: {
    emoji: "🏃‍♀️",
    color: "bg-accent/10 text-accent-foreground border-accent/20",
    gifCaption: "Cardio queen incoming! 👑"
  },
  "Light Activity": {
    emoji: "🌸",
    color: "bg-muted text-muted-foreground border-border",
    gifCaption: "Rest days are glow days! ✨"
  }
};
const DIFFICULTY_META = {
  Beginner: {
    color: "bg-green-100 text-green-700 border-green-200",
    emoji: "🌱"
  },
  Intermediate: {
    color: "bg-yellow-100 text-yellow-700 border-yellow-200",
    emoji: "⭐"
  },
  Advanced: { color: "bg-red-100 text-red-700 border-red-200", emoji: "🔥" }
};
export {
  CATEGORIES as C,
  DIFFICULTY_META as D,
  EXERCISES as E,
  CATEGORY_META as a
};
