import { useEffect, useMemo, useRef, useState } from "react";
import { NAV_SECTIONS, COMMAND_EXTRAS } from "../data/portfolioData";
import Icon from "./Icon";

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const items = useMemo(() => {
    const navItems = NAV_SECTIONS.map((s) => ({
      label: s.label === "Home" ? "Go to Home" : `Go to ${s.label}`,
      icon: "chevronRight",
      action: () => document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" }),
    }));
    const extraItems = COMMAND_EXTRAS.map((c) => ({
      label: c.label,
      icon: c.icon,
      action: () => window.open(c.href, "_blank", "noopener,noreferrer"),
    }));
    return [...navItems, ...extraItems];
  }, []);

  const filtered = items.filter((i) =>
    i.label.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => Math.min(filtered.length - 1, i + 1));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => Math.max(0, i - 1));
      }
      if (e.key === "Enter" && filtered[activeIndex]) {
        filtered[activeIndex].action();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, filtered, activeIndex, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-start justify-center pt-24 sm:pt-32 px-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-lg glass-panel bg-surface/95 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <Icon name="search" className="w-4 h-4 text-cyan" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Type a command or search..."
            className="flex-1 bg-transparent font-mono text-sm text-ink-100 placeholder:text-ink-500 outline-none"
          />
          <kbd className="font-mono text-[10px] text-ink-500 border border-white/10 rounded px-1.5 py-0.5">
            ESC
          </kbd>
        </div>
        <ul className="max-h-72 overflow-y-auto py-2">
          {filtered.length === 0 && (
            <li className="px-4 py-6 text-center text-sm text-ink-500 font-mono">
              No matches found.
            </li>
          )}
          {filtered.map((item, i) => (
            <li key={item.label}>
              <button
                onClick={() => {
                  item.action();
                  onClose();
                }}
                onMouseEnter={() => setActiveIndex(i)}
                className={`flex w-full items-center gap-3 px-4 py-2.5 text-left font-mono text-sm transition-colors ${
                  i === activeIndex
                    ? "bg-cyan/10 text-cyan"
                    : "text-ink-300 hover:bg-white/[0.03]"
                }`}
              >
                <Icon name={item.icon} className="w-4 h-4 shrink-0" />
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
