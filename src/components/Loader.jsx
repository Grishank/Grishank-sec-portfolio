import { useEffect, useState } from "react";

const STEPS = [
  "INITIALIZING GRISHANK.SEC",
  "LOADING SECURITY CORE...",
  "LOADING NETWORK...",
  "LOADING THREAT ENGINE...",
  "VERIFYING INTERFACE...",
  "SYSTEM ONLINE",
];

export default function Loader({ onDone, reduced = false }) {
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (reduced) {
      onDone?.();
      return;
    }
    const duration = 1600;
    const start = performance.now();
    let raf;

    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      setProgress(p);
      setStepIndex(Math.min(STEPS.length - 1, Math.floor(p * STEPS.length)));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setLeaving(true), 250);
        setTimeout(() => onDone?.(), 700);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone, reduced]);

  if (reduced) return null;

  return (
    <div
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center bg-bg transition-opacity duration-500 ${
        leaving ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="absolute inset-0 bg-grid bg-grid opacity-[0.15]" />
      <div className="relative flex flex-col items-center gap-6 px-6">
        <div className="relative h-16 w-16">
          <div className="absolute inset-0 rounded-full border border-cyan/30" />
          <div
            className="absolute inset-0 rounded-full border-t-2 border-cyan animate-spin"
            style={{ animationDuration: "1.1s" }}
          />
          <div className="absolute inset-3 rounded-full bg-cyan/20 blur-md" />
        </div>

        <div className="font-mono text-xs sm:text-sm tracking-[0.2em] text-cyan/90 h-5">
          {STEPS[stepIndex]}
        </div>

        <div className="w-64 sm:w-80 h-[3px] bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan via-blue to-emerald"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        <div className="font-mono text-[11px] text-ink-500 tabular-nums">
          {Math.round(progress * 100)}%
        </div>
      </div>
    </div>
  );
}
