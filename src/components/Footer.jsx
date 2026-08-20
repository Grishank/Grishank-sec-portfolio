import { useEffect, useState } from "react";
import { SITE, SOCIAL_LINKS } from "../data/portfolioData";
import Icon from "./Icon";

export default function Footer() {
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const timeStr = time.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <footer className="relative border-t border-white/10 px-4 sm:px-6 py-10">
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center sm:items-start gap-1.5">
          <span className="font-mono text-sm tracking-widest text-ink-100">
            {SITE.brand}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald">
            <span className="status-dot" />
            STATUS: OPEN TO ROLES
          </span>
        </div>

        <div className="flex items-center gap-4">
          {SOCIAL_LINKS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.icon === "mail" ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="text-ink-500 hover:text-cyan transition-colors"
              aria-label={s.label}
            >
              <Icon name={s.icon} className="w-4.5 h-4.5" />
            </a>
          ))}
        </div>

        <div className="flex flex-col items-center sm:items-end gap-1 font-mono text-[11px] text-ink-500">
          <span className="tabular-nums">{timeStr} local</span>
          <span>© {new Date().getFullYear()} {SITE.name}</span>
        </div>
      </div>
    </footer>
  );
}
