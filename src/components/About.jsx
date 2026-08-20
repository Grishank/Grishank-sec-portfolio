import { SITE, ABOUT_FACTS } from "../data/portfolioData";

export default function About() {
  return (
    <section id="about" className="relative px-4 sm:px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-xl">
          <p className="eyebrow mb-3">01 · Security Profile</p>
          <h2 className="section-heading">About the analyst</h2>
        </div>

        <div className="grid lg:grid-cols-[380px_1fr] gap-6 lg:gap-10 items-start">
          {/* Holographic ID card */}
          <div className="glass-panel relative overflow-hidden p-6 sm:p-8">
            <div className="scanline-overlay" />
            <div className="flex items-start justify-between">
              <div>
                <p className="font-mono text-[10px] tracking-[0.25em] text-cyan/70 uppercase">
                  Tactical Profile
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-ink-100">
                  {SITE.name.toUpperCase()}
                </h3>
              </div>
              <span className="status-dot mt-1.5" />
            </div>

            <div className="mt-4 inline-block rounded border border-cyan/30 bg-cyan/5 px-2.5 py-1 font-mono text-[11px] tracking-widest text-cyan">
              {SITE.role.toUpperCase()}
            </div>

            <div className="mt-8 space-y-3 font-mono text-xs">
              <div className="flex justify-between text-ink-500">
                <span>STATUS</span>
                <span className="text-emerald">SOC ANALYST CANDIDATE</span>
              </div>
              <div className="flex justify-between text-ink-500">
                <span>AVAILABILITY</span>
                <span className="text-emerald flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald animate-pulseDot" />
                  OPEN TO SOC ANALYST ROLES
                </span>
              </div>
              <div className="flex justify-between text-ink-500">
                <span>SECTOR</span>
                <span className="text-ink-100">{SITE.location}</span>
              </div>
            </div>

            <div className="mt-8 h-px bg-white/10" />
            <p className="mt-4 font-mono text-[10px] text-ink-500 leading-relaxed">
              PROFILE TYPE — PUBLIC PORTFOLIO
            </p>
          </div>

          {/* Facts grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {ABOUT_FACTS.map((f) => (
              <div
                key={f.label}
                className="glass-panel px-5 py-5 hover:border-cyan/30 transition-colors group"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-500 group-hover:text-cyan/70 transition-colors">
                  {f.label}
                </p>
                <p className="mt-2 font-display text-lg text-ink-100">{f.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
