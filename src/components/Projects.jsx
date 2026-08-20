import { useState } from "react";
import { PROJECTS } from "../data/portfolioData";
import Icon from "./Icon";

export default function Projects() {
  const [expanded, setExpanded] = useState(PROJECTS[0].id);

  return (
    <section id="projects" className="relative px-4 sm:px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-xl">
          <p className="eyebrow mb-3">04 · SOC INVESTIGATIONS</p>
          <h2 className="section-heading">SOC investigation projects</h2>
          <p className="mt-4 text-ink-300">
            Three hands-on security investigations covering network traffic,
            authentication logs, and endpoint telemetry.
          </p>
        </div>

        <div className="space-y-4">
          {PROJECTS.map((p) => {
            const isOpen = expanded === p.id;
            return (
              <div
                key={p.id}
                className="glass-panel relative overflow-hidden transition-colors hover:border-cyan/25"
              >
                <button
                  onClick={() => setExpanded(isOpen ? null : p.id)}
                  className="flex w-full items-center gap-4 sm:gap-6 px-5 sm:px-7 py-5 sm:py-6 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-lg bg-cyan/10 text-cyan">
                    <Icon name={p.icon} className="w-5 h-5" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-ink-100">
                        {p.name}
                      </h3>
                      <span className="rounded-full border border-blue/30 bg-blue/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-blue">
                        {p.tags[0]}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-ink-500 uppercase tracking-widest">
                      {p.console}
                    </p>
                  </div>
                  <Icon
                    name="chevronRight"
                    className={`w-5 h-5 shrink-0 text-ink-500 transition-transform ${
                      isOpen ? "rotate-90 text-cyan" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-white/10 px-5 sm:px-7 py-6 relative">
                    <div className="scanline-overlay" />
                    <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-ink-300">
                      {p.description}
                    </p>

                    <div className="mt-6 grid sm:grid-cols-3 gap-3">
                      {p.focus.map((f) => (
                        <div
                          key={f}
                          className="rounded-lg border border-white/10 bg-white/[0.02] px-4 py-3 font-mono text-xs text-ink-300"
                        >
                          <span className="mr-2 inline-block w-1.5 h-1.5 rounded-full bg-cyan align-middle animate-pulseDot" />
                          {f}
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      {p.githubUrl ? (
                        <a
                          href={p.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary"
                        >
                          <Icon name="github" className="w-4 h-4" />
                          Repository
                        </a>
                      ) : (
                        <span className="font-mono text-[11px] text-ink-500 italic">
                          Repository link will be added once this lab is
                          complete.
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
