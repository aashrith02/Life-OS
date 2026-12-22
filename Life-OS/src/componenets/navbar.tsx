export type NavTab = "daily" | "pillars" | "logs" | "insights";

type NavbarProps = {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
};

const TABS: { id: NavTab; label: string }[] = [
  { id: "daily", label: "Daily" },
  { id: "pillars", label: "Pillars" },
  { id: "logs", label: "Logs" },
  { id: "insights", label: "Insights" },
];

export function Navbar({ activeTab, onTabChange }: NavbarProps) {
  const todayLabel = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Left: Brand + Date */}
        <div className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
          <span className="text-sm font-semibold tracking-tight text-white">
            Life OS
          </span>
          <span className="hidden text-xs text-zinc-500 sm:inline">
            {todayLabel}
          </span>
        </div>

        {/* Center: Navigation Tabs */}
        <nav aria-label="Main navigation" className="flex items-center gap-1">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition sm:text-sm ${
                  isActive
                    ? "bg-zinc-800/90 text-white"
                    : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Status Pill */}
        <div className="hidden items-center sm:flex">
          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
            Local
          </span>
        </div>
      </div>
    </header>
  );
}