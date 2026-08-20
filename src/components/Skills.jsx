import { useState } from "react";
import { SKILLS } from "../data/portfolioData";
import Icon from "./Icon";

const ACCENT_CLASSES = {
  cyan: { text: "text-cyan", border: "border-cyan/40", bg: "bg-cyan/10", dot: "bg-cyan" },
  emerald: { text: "text-emerald", border: "border-emerald/40", bg: "bg-emerald/10", dot: "bg-emerald" },
  blue: { text: "text-blue", border: "border-blue/40", bg: "bg-blue/10", dot: "bg-blue" },
  violet: { text: "text-violet", border: "border-violet/40", bg: "bg-violet/10", dot: "bg-violet" },
  threat: { text: "text-threat", border: "border-threat/40", bg: "bg-threat/10", dot: "bg-threat" },
};

export default function Skills() {
  const [active, setActive] = useState(1); // default open: SOC / Blue Team

  return (
    <section id="skills" className="relative px-4 sm:px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-xl">
          <p className="eyebrow mb-3">02 · Capability Matrix</p>
          <h2 className="section-heading">Security capability matrix</h2>
          <p className="mt-4 text-ink-300">
            Eight domains, one working system. Select a module to expand it.
          </p>
        </div>

        <div className="grid lg:grid-cols-[280px_1fr] gap-4 lg:gap-6">
          {/* Module selector */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-2.5">
            {SKILLS.map((s, i) => {
              const c = ACCENT_CLASSES[s.accent];
              const isActive = active === i;
              return (
                <button
                  key={s.category}
                  onClick={() => setActive(i)}
                  className={`group flex items-center gap-3 rounded-lg border px-4 py-3.5 text-left transition-all ${
                    isActive
                      ? `${c.border} ${c.bg}`
                      : "border-white/10 bg-white/[0.02] hover:border-white/25"
                  }`}
                  aria-pressed={isActive}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md ${
                      isActive ? c.bg : "bg-white/5"
                    } ${isActive ? c.text : "text-ink-500"}`}
                  >
                    <Icon name={s.icon} className="w-4 h-4" />
                  </span>
                  <span
                    className={`font-mono text-xs leading-tight ${
                      isActive ? "text-ink-100" : "text-ink-300"
                    }`}
                  >
                    {s.category}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Expanded module */}
          <div className="glass-panel relative overflow-hidden p-6 sm:p-10 min-h-[320px]">
            <div className="scanline-overlay" />
            {SKILLS.map((s, i) => {
              if (i !== active) return null;
              const c = ACCENT_CLASSES[s.accent];
              return (
                <div key={s.category} className="relative">
                  <div className="flex items-center gap-3 mb-8">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-lg ${c.bg} ${c.text}`}>
                      <Icon name={s.icon} className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-500">
                        Module 0{i + 1}
                      </p>
                      <h3 className="font-display text-2xl font-semibold text-ink-100">
                        {s.category}
                      </h3>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {s.items.map((item, idx) => (
                      <span
                        key={item}
                        className={`inline-flex items-center gap-2 rounded-full border ${c.border} bg-white/[0.02] px-3.5 py-2 font-mono text-xs text-ink-100 animate-[flicker_6s_linear_infinite]`}
                        style={{ animationDelay: `${idx * 120}ms` }}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex items-center gap-2 font-mono text-[10px] text-ink-500 uppercase tracking-widest">
                    <span className={`w-1.5 h-1.5 rounded-full ${c.dot} animate-pulseDot`} />
                    {s.items.length} tracked competencies
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
