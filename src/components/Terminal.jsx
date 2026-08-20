import { useEffect, useRef, useState } from "react";
import { SITE, TERMINAL_LINES } from "../data/portfolioData";

const LINE_COLOR = {
  cmd: "text-ink-100",
  out: "text-ink-300",
  alert: "text-threat",
  ok: "text-emerald",
};

export default function Terminal({ reduced = false }) {
  const [visibleCount, setVisibleCount] = useState(reduced ? TERMINAL_LINES.length : 0);
  const [started, setStarted] = useState(reduced);
  const ref = useRef(null);

  useEffect(() => {
    if (reduced) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) setStarted(true);
      },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started, reduced]);

  useEffect(() => {
    if (!started || reduced) return;
    if (visibleCount >= TERMINAL_LINES.length) return;
    const line = TERMINAL_LINES[visibleCount];
    const delay = line.type === "cmd" ? 550 : 320;
    const t = setTimeout(() => setVisibleCount((v) => v + 1), delay);
    return () => clearTimeout(t);
  }, [started, visibleCount, reduced]);

  return (
    <div ref={ref} className="glass-panel relative overflow-hidden">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="w-2.5 h-2.5 rounded-full bg-threat/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-cyan/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-emerald/70" />
        <span className="ml-3 font-mono text-[11px] text-ink-500">
          {SITE.terminalPrompt} — simulated session
        </span>
        <span className="ml-auto rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-ink-500">
          Simulated Analyst Workstation
        </span>
      </div>
      <div className="px-4 sm:px-6 py-5 font-mono text-[12px] sm:text-[13px] leading-relaxed min-h-[280px] max-h-[340px] overflow-y-auto">
        {TERMINAL_LINES.slice(0, visibleCount).map((line, i) => (
          <div key={i} className={LINE_COLOR[line.type]}>
            {line.type === "cmd" ? (
              <span>
                <span className="text-cyan">{SITE.terminalPrompt}:~$</span> {line.text}
              </span>
            ) : (
              <span className="pl-1">{line.text}</span>
            )}
          </div>
        ))}
        {started && visibleCount < TERMINAL_LINES.length && (
          <span className="inline-block w-2 h-4 bg-cyan/80 animate-pulse align-middle" />
        )}
        {started && visibleCount >= TERMINAL_LINES.length && (
          <div className="mt-2">
            <span className="text-cyan">{SITE.terminalPrompt}:~$</span>{" "}
            <span className="inline-block w-2 h-4 bg-cyan/80 animate-pulse align-middle" />
          </div>
        )}
      </div>
    </div>
  );
}
