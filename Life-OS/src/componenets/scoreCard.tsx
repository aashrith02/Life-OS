interface ScoreCardProps {
  options: Record<number, string>;
  currentValue: number;
}

export function ScoreCard({ options, currentValue }: ScoreCardProps) {
  const entries = Object.entries(options)
    .map(([key, label]) => ({
      value: Number(key),
      label,
    }))
    .sort((a, b) => a.value - b.value);

  const activeEntry =
    entries.find((item) => item.value === currentValue) ?? entries[0];

  const minValue = entries[0]?.value ?? 0;
  const maxValue = entries[entries.length - 1]?.value ?? 1;
  const span = Math.max(1, maxValue - minValue);
  const progress = Math.max(
    0,
    Math.min(1, (currentValue - minValue) / span)
  );

  // Semi-circle tachometer math (180° left to 0° right)
  const cx = 130;
  const cy = 120;
  const r = 92;
  const arcLength = Math.PI * r;
  const dashOffset = arcLength * (1 - progress);

  const angleRad = ((180 - progress * 180) * Math.PI) / 180;
  const knobX = cx + r * Math.cos(angleRad);
  const knobY = cy - r * Math.sin(angleRad);

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/95 p-5 text-slate-50 shadow-lg">
      <div className="flex items-center justify-between text-xs tracking-widest text-slate-400 uppercase">
        <span>ScoreCard</span>
        <span>
          {currentValue} / {maxValue}
        </span>
      </div>

      <svg viewBox="0 0 260 140" className="mx-auto mt-3 w-full max-w-[280px]">
        {/* Track */}
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          fill="none"
          stroke="#1e293b"
          strokeWidth="12"
          strokeLinecap="round"
        />

        {/* Active Fill */}
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          fill="none"
          stroke="#38bdf8"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={arcLength}
          strokeDashoffset={dashOffset}
          style={{
            transition:
              "stroke-dashoffset 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
          }}
        />

        {/* Knob */}
        <circle
          cx={knobX}
          cy={knobY}
          r="9"
          fill="#0f172a"
          stroke="#38bdf8"
          strokeWidth="3.5"
          style={{
            transition:
              "cx 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), cy 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
          }}
        />

        {/* Center Label */}
        <text
          x={cx}
          y={cy - 22}
          textAnchor="middle"
          className="fill-slate-400 text-[10px] font-semibold tracking-widest uppercase"
        >
          Value {currentValue}
        </text>
        <text
          x={cx}
          y={cy}
          textAnchor="middle"
          className="fill-sky-400 text-[20px] font-bold"
        >
          {activeEntry?.label ?? ""}
        </text>
      </svg>

      {/* Key-Value Legend */}
      <div className="mt-2 flex flex-wrap justify-center gap-2 text-xs">
        {entries.map((item) => {
          const isCurrent = item.value === currentValue;
          return (
            <span
              key={item.value}
              className={`rounded-md px-2 py-1 ${
                isCurrent
                  ? "bg-sky-500/20 font-semibold text-sky-300 ring-1 ring-sky-400/50"
                  : "bg-slate-800/70 text-slate-400"
              }`}
            >
              {item.value}: {item.label}
            </span>
          );
        })}
      </div>
    </div>
  );
}