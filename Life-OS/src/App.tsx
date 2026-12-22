import { useState } from "react";
import { Navbar, type NavTab } from "./componenets/navbar";

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>("daily");

  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[1.15fr_0.85fr]">
          {/* Primary Area Placeholder */}
          <div className="flex min-h-[320px] items-center justify-center rounded-3xl border border-dashed border-zinc-800 bg-zinc-950/60 p-6 text-sm text-zinc-500">
            {activeTab.toUpperCase()} — Primary Slot (ScoreCard)
          </div>

          {/* Secondary Area Placeholder */}
          <div className="flex min-h-[320px] items-center justify-center rounded-3xl border border-dashed border-zinc-800 bg-zinc-950/60 p-6 text-sm text-zinc-500">
            {activeTab.toUpperCase()} — Secondary Slot (Pillars)
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;