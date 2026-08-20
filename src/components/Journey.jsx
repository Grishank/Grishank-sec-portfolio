import { JOURNEY } from "../data/portfolioData";

const STATE_STYLE = {
  done: { dot: "bg-cyan", ring: "border-cyan/40", text: "text-cyan" },
  active: { dot: "bg-emerald", ring: "border-emerald/50", text: "text-emerald" },
  future: { dot: "bg-ink-500", ring: "border-white/15", text: "text-ink-500" },
};

export default function Journey() {
  return (
    <section id="journey" className="relative px-4 sm:px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-xl">
          <p className="eyebrow mb-3">05 · Trajectory</p>
          <h2 className="section-heading">Cybersecurity journey</h2>
          <p className="mt-4 text-ink-300">
            Learning → certification → SOC → labs → career. Steady and logged.
          </p>
        </div>

        <div className="relative pl-8 sm:pl-10">
          {/* glowing path */}
          <div className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px bg-gradient-to-b from-cyan via-cyan/40 to-transparent" />

          <ol className="space-y-8 sm:space-y-10">
            {JOURNEY.map((j) => {
              const st = STATE_STYLE[j.state];
              return (
                <li key={j.title} className="relative">
                  <span
                    className={`absolute -left-8 sm:-left-10 top-1.5 w-3.5 h-3.5 rounded-full border-2 ${st.ring} ${st.dot} ${
                      j.state === "active" ? "animate-pulseDot" : ""
                    }`}
                    style={{ boxShadow: j.state !== "future" ? "0 0 12px currentColor" : "none" }}
                  />
                  <div
                    className={`glass-panel px-5 sm:px-6 py-4 sm:py-5 ${
                      j.state === "active" ? "border-emerald/40 shadow-glow" : ""
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className={`font-mono text-xs uppercase tracking-widest ${st.text}`}>
                        {j.date}
                      </span>
                      {j.state === "active" && (
                        <span className="rounded-full border border-emerald/40 bg-emerald/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-emerald">
                          In progress
                        </span>
                      )}
                      {j.state === "future" && (
                        <span className="rounded-full border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-ink-500">
                          Target
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 font-display text-lg sm:text-xl font-semibold text-ink-100">
                      {j.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-ink-300 leading-relaxed">
                      {j.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
