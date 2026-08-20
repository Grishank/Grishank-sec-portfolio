import { useEffect, useRef, useState } from "react";

/**
 * Tracks overall page scroll progress (0-1) and which section id is
 * currently most in view. Drives both the scroll-spy nav and the 3D
 * camera rig, kept lightweight (rAF-throttled, IntersectionObserver
 * for section spy) so it doesn't fight the render loop.
 */
export function useScrollProgress(sectionIds = []) {
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState(sectionIds[0] || "home");
  const ticking = useRef(false);
  const idsKey = sectionIds.join(",");

  useEffect(() => {
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        const h = document.documentElement;
        const scrollTop = h.scrollTop || document.body.scrollTop;
        const height = h.scrollHeight - h.clientHeight;
        setProgress(height > 0 ? Math.min(1, Math.max(0, scrollTop / height)) : 0);
        ticking.current = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = idsKey ? idsKey.split(",") : [];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [idsKey]);

  return { progress, activeSection };
}
