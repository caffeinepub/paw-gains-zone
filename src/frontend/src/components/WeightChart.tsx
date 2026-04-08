import type { WeightEntry } from "@/types";

interface WeightChartProps {
  entries: WeightEntry[];
  goalWeight?: number;
}

export function WeightChart({ entries, goalWeight }: WeightChartProps) {
  if (entries.length < 2) {
    return (
      <div className="flex items-center justify-center h-32 text-muted-foreground text-sm">
        Log at least 2 entries to see your trend chart 📈
      </div>
    );
  }

  const sorted = [...entries].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  );

  const weights = sorted.map((e) => e.weightKg);
  const allValues = goalWeight ? [...weights, goalWeight] : weights;
  const minVal = Math.min(...allValues) - 1;
  const maxVal = Math.max(...allValues) + 1;
  const range = maxVal - minVal || 1;

  const W = 600;
  const H = 160;
  const padX = 40;
  const padY = 12;

  const xOf = (i: number) => padX + (i / (sorted.length - 1)) * (W - padX * 2);
  const yOf = (val: number) => padY + ((maxVal - val) / range) * (H - padY * 2);

  const linePath = sorted
    .map((e, i) => `${i === 0 ? "M" : "L"} ${xOf(i)} ${yOf(e.weightKg)}`)
    .join(" ");

  const areaPath = `${linePath} L ${xOf(sorted.length - 1)} ${H - padY} L ${xOf(0)} ${H - padY} Z`;

  const goalY = goalWeight ? yOf(goalWeight) : null;

  // X-axis labels (show first, middle, last)
  const labelIndices = [
    0,
    Math.floor(sorted.length / 2),
    sorted.length - 1,
  ].filter((v, i, arr) => arr.indexOf(v) === i);

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${W} ${H + 24}`}
        className="w-full h-auto"
        aria-label="Weight trend chart"
        role="img"
      >
        <defs>
          <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor="oklch(0.72 0.16 340)"
              stopOpacity="0.25"
            />
            <stop
              offset="100%"
              stopColor="oklch(0.72 0.16 340)"
              stopOpacity="0"
            />
          </linearGradient>
        </defs>

        {/* Area fill */}
        <path d={areaPath} fill="url(#weightGrad)" />

        {/* Goal line */}
        {goalY !== null && (
          <>
            <line
              x1={padX}
              y1={goalY}
              x2={W - padX}
              y2={goalY}
              stroke="oklch(0.8 0.12 280)"
              strokeWidth="1.5"
              strokeDasharray="6 4"
              opacity="0.7"
            />
            <text
              x={W - padX + 2}
              y={goalY + 4}
              fontSize="9"
              fill="oklch(0.5 0.08 280)"
              fontFamily="Inter, sans-serif"
            >
              Goal
            </text>
          </>
        )}

        {/* Main line */}
        <path
          d={linePath}
          fill="none"
          stroke="oklch(0.72 0.16 340)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Data points */}
        {sorted.map((e, i) => (
          <circle
            key={e.id}
            cx={xOf(i)}
            cy={yOf(e.weightKg)}
            r="3.5"
            fill="oklch(0.72 0.16 340)"
            stroke="white"
            strokeWidth="1.5"
          />
        ))}

        {/* X-axis labels */}
        {labelIndices.map((i) => (
          <text
            key={i}
            x={xOf(i)}
            y={H + 18}
            textAnchor="middle"
            fontSize="9"
            fill="oklch(0.5 0.02 280)"
            fontFamily="Inter, sans-serif"
          >
            {new Date(`${sorted[i].date}T00:00:00`).toLocaleDateString(
              "en-US",
              {
                month: "short",
                day: "numeric",
              },
            )}
          </text>
        ))}

        {/* Y-axis labels */}
        {[minVal + 1, (minVal + maxVal) / 2, maxVal - 1].map((val) => (
          <text
            key={val}
            x={padX - 4}
            y={yOf(val) + 4}
            textAnchor="end"
            fontSize="9"
            fill="oklch(0.5 0.02 280)"
            fontFamily="Inter, sans-serif"
          >
            {val.toFixed(1)}
          </text>
        ))}
      </svg>
    </div>
  );
}
