import { useCallback, useEffect, useMemo, useRef } from "react";

type ScrollWheelProps = {
  options: Record<number, string>;
  currentValue: number;
  onChange: (value: number) => void;
};

const ITEM_HEIGHT = 40;
const VISIBLE_ROWS = 5;
const VIEWPORT_HEIGHT = ITEM_HEIGHT * VISIBLE_ROWS;

export function ScrollWheel({
  options,
  currentValue,
  onChange,
}: ScrollWheelProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const rafRef = useRef<number | null>(null);
  const settleTimerRef = useRef<number | null>(null);
  const programmaticTargetRef = useRef<number | null>(null);

  const entries = useMemo(
    () =>
      Object.entries(options)
        .map(([key, label]) => ({
          value: Number(key),
          label,
        }))
        .sort((a, b) => a.value - b.value),
    [options]
  );

  const activeIndex = Math.max(
    0,
    entries.findIndex((item) => item.value === currentValue)
  );

  const applyCylinderTransforms = useCallback(
    (scrollIndex: number) => {
      const nearestIndex = Math.round(scrollIndex);

      itemRefs.current.forEach((el, index) => {
        if (!el) return;

        const distance = index - scrollIndex;
        const absDist = Math.abs(distance);

        const rotateX = Math.max(-72, Math.min(72, -distance * 22));
        const scale = Math.max(0.76, 1 - absDist * 0.08);
        const opacity = Math.max(0.18, 1 - absDist * 0.28);
        const isNearest = index === nearestIndex;

        el.style.transform = `translate3d(0, 0, 0) rotateX(${rotateX}deg) scale(${scale})`;
        el.style.opacity = String(opacity);
        el.dataset.active = isNearest ? "true" : "false";
      });
    },
    []
  );

  // Sync when currentValue changes externally (or on mount)
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const targetTop = activeIndex * ITEM_HEIGHT;
    if (Math.abs(el.scrollTop - targetTop) <= 1) {
      applyCylinderTransforms(activeIndex);
      return;
    }

    programmaticTargetRef.current = targetTop;
    el.scrollTo({ top: targetTop, behavior: "smooth" });
  }, [activeIndex, applyCylinderTransforms]);

  useEffect(() => {
    applyCylinderTransforms(activeIndex);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (settleTimerRef.current !== null) window.clearTimeout(settleTimerRef.current);
    };
  }, [activeIndex, applyCylinderTransforms]);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;

    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        const currentEl = scrollRef.current;
        if (!currentEl) return;
        applyCylinderTransforms(currentEl.scrollTop / ITEM_HEIGHT);
      });
    }

    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
    }

    settleTimerRef.current = window.setTimeout(() => {
      const currentEl = scrollRef.current;
      if (!currentEl) return;

      const clampedIndex = Math.max(
        0,
        Math.min(entries.length - 1, Math.round(currentEl.scrollTop / ITEM_HEIGHT))
      );
      const snappedTop = clampedIndex * ITEM_HEIGHT;

      // Clear programmatic lock once we've arrived (or been interrupted by user)
      if (
        programmaticTargetRef.current !== null &&
        Math.abs(currentEl.scrollTop - programmaticTargetRef.current) < 2
      ) {
        programmaticTargetRef.current = null;
        return;
      }
      programmaticTargetRef.current = null;

      const nextValue = entries[clampedIndex]?.value;
      if (nextValue !== undefined && nextValue !== currentValue) {
        onChange(nextValue);
      }

      if (Math.abs(currentEl.scrollTop - snappedTop) > 1) {
        currentEl.scrollTo({ top: snappedTop, behavior: "smooth" });
      }
    }, 90);
  };

  return (
    <div
      className="relative w-full select-none"
      style={{ height: VIEWPORT_HEIGHT }}
    >
      {/* Center Highlight Lens */}
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 z-10 -translate-y-1/2 rounded-xl border border-zinc-700/70 bg-zinc-800/45"
        style={{ height: ITEM_HEIGHT }}
      />

      {/* Top & Bottom Fade Masks */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-20 bg-gradient-to-b from-zinc-950 via-zinc-950/75 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-zinc-950 via-zinc-950/75 to-transparent" />

      {/* Scrollable Drum */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="h-full snap-y snap-proximity overflow-y-auto overscroll-y-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{
          perspective: "900px",
          paddingTop: ITEM_HEIGHT * 2,
          paddingBottom: ITEM_HEIGHT * 2,
          WebkitOverflowScrolling: "touch",
        }}
      >
        {entries.map((item, index) => {
          const isSelected = item.value === currentValue;

          return (
            <button
              key={item.value}
              ref={(node) => {
                itemRefs.current[index] = node;
              }}
              type="button"
              onClick={() => {
                const el = scrollRef.current;
                if (el) {
                  const targetTop = index * ITEM_HEIGHT;
                  programmaticTargetRef.current = targetTop;
                  el.scrollTo({ top: targetTop, behavior: "smooth" });
                }
                if (item.value !== currentValue) {
                  onChange(item.value);
                }
              }}
              aria-current={isSelected ? "true" : undefined}
              data-active={index === activeIndex ? "true" : "false"}
              className="flex w-full snap-center items-center justify-center gap-3 text-zinc-400 transition-colors duration-150 data-[active=true]:font-semibold data-[active=true]:text-white focus:outline-none"
              style={{
                height: ITEM_HEIGHT,
                transformOrigin: "center center",
                transformStyle: "preserve-3d",
                willChange: "transform, opacity",
              }}
            >
              <span className="tabular-nums text-zinc-400">{item.value}</span>
              <span className="text-lg">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}