import { ScrollWheel } from "./scrollWheel";

type ScoreCardProps = {
  options: Record<number, string>;
  currentValue: number;
  onChange: (value: number) => void;
};

export function ScoreCard({ options, currentValue, onChange }: ScoreCardProps) {
  const entries = Object.entries(options)
    .map(([key, label]) => ({
      value: Number(key),
      label,
    }))
    .sort((a, b) => a.value - b.value);

  return (
    <section
      aria-label="Energy picker"
      className="relative mx-auto w-full max-w-xs overflow-hidden rounded-3xl border border-zinc-800 bg-black p-5 text-white shadow-2xl"
    >
      <div className="mb-3 flex items-center justify-between text-xs font-medium tracking-widest text-zinc-500 uppercase">
        <span>Energy</span>
        <span>
          {currentValue} / {entries.length}
        </span>
      </div>
      <ScrollWheel options={options} currentValue={currentValue} onChange={onChange} />
    </section>
  );
}