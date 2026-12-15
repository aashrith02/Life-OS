type ScoreCardProps = {
  options: Record<number, string>;
  currentValue: number;
};

function ScoreCard({ options, currentValue }: ScoreCardProps) {
  return (
    <section className="rounded-lg border p-4" aria-label="Energy score">
      <h2 className="mb-3 font-semibold">Energy</h2>
      <ul className="flex justify-between gap-2">
        {Object.entries(options).map(([value, label]) => (
          <li
            key={value}
            aria-current={Number(value) === currentValue ? "true" : undefined}
            className={Number(value) === currentValue ? "font-bold" : "text-gray-500"}
          >
            {label}
          </li>
        ))}
      </ul>
    </section>
  );
}

const ENERGY_SCALE: Record<number, string> = {
  1: "Drained",
  2: "Low",
  3: "Steady",
  4: "Strong",
  5: "Charged",
};

export function App() {
  return (
    <main className="mx-auto max-w-md p-6">
      <ScoreCard options={ENERGY_SCALE} currentValue={4} />
    </main>
  );
}