import { SITE, STATS } from "../data/portfolioData";
import Icon from "./Icon";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-center px-4 sm:px-6"
    >
      <div className="mx-auto w-full max-w-7xl pt-28 pb-16">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald/30 bg-emerald/5 px-3 py-1.5 mb-6">
            <span className="status-dot" />
            <span className="font-mono text-[11px] tracking-[0.15em] uppercase text-emerald">
              System Online — SOC Analyst Profile
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-semibold leading-[1.05] tracking-tight text-ink-100">
            {SITE.name}
          </h1>

          <p className="mt-4 font-display text-2xl sm:text-4xl font-medium text-cyan">
            {SITE.heroStatement}
          </p>

          <p className="mt-3 font-mono text-xs sm:text-sm tracking-[0.2em] uppercase text-ink-300">
            {SITE.roleTags.join("  ·  ")}
          </p>

          <p className="mt-6 max-w-lg text-base sm:text-lg leading-relaxed text-ink-300">
            I focus on defensive security, with hands-on practice in alert
            triage, log analysis, threat detection, and incident response.
          </p>
          <p className="mt-2 max-w-lg text-base sm:text-lg leading-relaxed text-ink-300">
            Currently building practical SOC labs and targeting entry-level
            SOC Analyst roles.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#projects" onClick={(e)=>{e.preventDefault(); document.getElementById('projects')?.scrollIntoView({behavior:'smooth'});}} className="btn-primary">
              View Projects
              <Icon name="arrowUpRight" className="w-4 h-4" />
            </a>
            <a
              href={SITE.resumePath}
              download
              className="btn-secondary"
            >
              <Icon name="download" className="w-4 h-4" />
              Download Resume
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-ink-500">
            <span className="inline-flex items-center gap-1.5">
              <Icon name="net" className="w-3.5 h-3.5" />
              {SITE.location}
            </span>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-1.5 hover:text-cyan transition-colors"
            >
              <Icon name="mail" className="w-3.5 h-3.5" />
              {SITE.email}
            </a>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl">
          {STATS.map((s) => (
            <div key={s.label} className="glass-panel px-4 py-3">
              <div className="font-display text-xl sm:text-2xl font-semibold text-cyan">
                {s.value}
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-ink-500">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-ink-500">
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-cyan to-transparent" />
      </div>
    </section>
  );
}
