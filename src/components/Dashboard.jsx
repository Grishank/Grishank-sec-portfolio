import { useMemo } from "react";
import { BADGES, MARQUEE_KEYWORDS } from "../data/portfolioData";
import Icon from "./Icon";
import Terminal from "./Terminal";
import { usePrefersReducedMotion } from "../utils/reducedMotion";

// Deterministic decorative pulse — illustrative only, not real telemetry.
function useDeterministicPulse(points = 28, seed = 7) {
  return useMemo(() => {
    let s = seed;
    const rand = () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
    return Array.from({ length: points }, (_, i) => 30 + rand() * 40 + Math.sin(i / 2) * 10);
  }, [points, seed]);
}

export default function Dashboard() {
  const reduced = usePrefersReducedMotion();
  const pulse = useDeterministicPulse();
  const max = Math.max(...pulse);

  return (
    <section id="dashboard" className="relative px-4 sm:px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-xl">
          <p className="eyebrow mb-3">06 · Dashboard</p>
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="section-heading">SOC dashboard</h2>
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-ink-500">
              Illustrative SOC Workflow
            </span>
          </div>
          <p className="mt-4 text-ink-300">
            A simulated look at the analyst workstation, plus a few status badges.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_380px] gap-6">
          <Terminal reduced={reduced} />

          <div className="flex flex-col gap-6">
            <div className="glass-panel p-5 sm:p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-500 mb-4">
                Status badges
              </p>
              <div className="flex flex-col gap-3">
                {BADGES.map((b) => (
                  <div
                    key={b.label}
                    className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.02] px-4 py-3"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-md bg-cyan/10 text-cyan shrink-0">
                      <Icon name={b.icon} className="w-4 h-4" />
                    </span>
                    <span className="font-mono text-xs text-ink-100">{b.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-panel p-5 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-500">
                  Network pulse
                </p>
                <span className="font-mono text-[9px] text-ink-500 italic">illustrative</span>
              </div>
              <div className="flex items-end gap-1 h-20">
                {pulse.map((v, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t bg-gradient-to-t from-cyan/70 to-emerald/60"
                    style={{ height: `${(v / max) * 100}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="mt-16 border-y border-white/10 py-4 overflow-hidden">
        <div className={`flex whitespace-nowrap ${reduced ? "" : "animate-marquee"}`}>
          {[...MARQUEE_KEYWORDS, ...MARQUEE_KEYWORDS].map((k, i) => (
            <span
              key={i}
              className="mx-6 font-mono text-xs tracking-[0.25em] text-ink-500 uppercase"
            >
              {k} <span className="text-cyan/50 ml-6">◆</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
