export function Chart({ points }: { points: readonly number[] }) {
  const line = points
    .map(
      (value, index) =>
        `${(index * 480) / (points.length - 1)},${140 - value * 0.04}`,
    )
    .join(" ");
  return (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 480 150"
        className="mt-5 w-full overflow-visible"
      >
        <defs>
          <linearGradient id="area" x2="0" y2="1">
            <stop
              stopColor="currentColor"
              className="text-primary"
              stopOpacity=".38"
            />
            <stop
              offset="1"
              stopOpacity="0"
              className="text-primary"
              stopColor="currentColor"
            />
          </linearGradient>
        </defs>
        <path
          d="M0 30H480M0 80H480M0 130H480"
          className="stroke-border"
          strokeDasharray="4 5"
        />
        <polygon points={`0,150 ${line} 480,150`} fill="url(#area)" />
        <polyline
          points={line}
          className="fill-none stroke-success stroke-3"
          strokeLinejoin="round"
        />
        <circle
          cx="480"
          cy={140 - points[points.length - 1] * 0.04}
          r="5"
          className="fill-success stroke-primary/25 stroke-[10]"
        />
      </svg>
      <div
        aria-hidden="true"
        className="mb-5 flex justify-between text-xs tabular-nums text-muted-foreground"
      >
        <span>Dia 01</span>
        <span>Dia 15</span>
        <span>Dia 30</span>
      </div>
    </>
  );
}
