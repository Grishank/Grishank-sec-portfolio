import { useState } from "react";
import { NAV_SECTIONS, SITE } from "../data/portfolioData";
import Icon from "./Icon";

export default function Navbar({ activeSection, onOpenCommandPalette }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const primaryLinks = NAV_SECTIONS.filter((s) => s.showInPrimaryNav);

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mt-3 flex items-center justify-between rounded-xl border border-white/10 bg-bg/60 backdrop-blur-xl px-4 sm:px-5 py-3">
          <button
            onClick={() => goTo("home")}
            className="font-mono text-sm sm:text-base font-semibold tracking-widest text-ink-100 hover:text-cyan transition-colors"
          >
            {SITE.brand}
          </button>

          <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
            {primaryLinks.map((s) => (
              <button
                key={s.id}
                onClick={() => goTo(s.id)}
                className={`relative px-3 py-2 font-mono text-xs tracking-wider uppercase transition-colors rounded-md ${
                  activeSection === s.id
                    ? "text-cyan"
                    : "text-ink-300 hover:text-ink-100"
                }`}
              >
                {s.label}
                {activeSection === s.id && (
                  <span className="absolute left-3 right-3 -bottom-[1px] h-px bg-cyan shadow-glow" />
                )}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenCommandPalette}
              className="hidden sm:flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-ink-500 hover:text-cyan hover:border-cyan/40 transition-colors"
              aria-label="Open command palette"
            >
              <Icon name="search" className="w-3.5 h-3.5" />
              <span>⌘K</span>
            </button>
            <button
              className="md:hidden p-2 text-ink-100"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              <Icon name={mobileOpen ? "close" : "menu"} className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden fixed inset-0 top-[72px] z-40 bg-bg/98 backdrop-blur-xl">
          <nav
            className="flex flex-col gap-1 px-6 py-8"
            aria-label="Mobile primary"
          >
            {NAV_SECTIONS.filter((s) => s.id !== "home").map((s) => (
              <button
                key={s.id}
                onClick={() => goTo(s.id)}
                className={`text-left py-4 font-display text-2xl border-b border-white/5 ${
                  activeSection === s.id ? "text-cyan" : "text-ink-100"
                }`}
              >
                {s.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
