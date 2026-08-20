import { useEffect, useMemo, useRef, useState } from "react";
import Scene from "./three/Scene";
import Loader from "./components/Loader";
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import CommandPalette from "./components/CommandPalette";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Certifications from "./components/Certifications";
import Projects from "./components/Projects";
import Journey from "./components/Journey";
import Dashboard from "./components/Dashboard";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { NAV_SECTIONS } from "./data/portfolioData";
import { useScrollProgress } from "./utils/useScrollProgress";
import { usePrefersReducedMotion } from "./utils/reducedMotion";
import { getDeviceTier } from "./utils/performance";
import { isWebGLAvailable } from "./utils/webgl";

const SECTION_IDS = NAV_SECTIONS.map((s) => s.id);

export default function App() {
  const [loading, setLoading] = useState(true);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const paletteTriggerRef = useRef(null);
  const reduced = usePrefersReducedMotion();
  const webglOk = useMemo(() => isWebGLAvailable(), []);
  const deviceTier = useMemo(() => getDeviceTier(), []);
  const { activeSection } = useScrollProgress(SECTION_IDS);

  const openPalette = () => {
    paletteTriggerRef.current = document.activeElement;
    setPaletteOpen(true);
  };

  const closePalette = () => {
    setPaletteOpen(false);
    paletteTriggerRef.current?.focus?.();
  };

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (paletteOpen) {
          closePalette();
        } else {
          openPalette();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paletteOpen]);

  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
  }, [loading]);

  return (
    <>
      <Loader onDone={() => setLoading(false)} reduced={reduced} />

      {webglOk && (
        <Scene activeSection={activeSection} deviceTier={deviceTier} reduced={reduced} />
      )}
      {!webglOk && (
        <div
          className="fixed inset-0 -z-10 bg-bg bg-grid bg-grid opacity-[0.12]"
          aria-hidden="true"
        />
      )}

      <CustomCursor />

      <div
        className={`relative transition-opacity duration-700 ${
          loading ? "opacity-0" : "opacity-100"
        }`}
      >
        <Navbar
          activeSection={activeSection}
          onOpenCommandPalette={openPalette}
        />
        <CommandPalette open={paletteOpen} onClose={closePalette} />

        <main>
          <Hero />
          <About />
          <Skills />
          <Certifications />
          <Projects />
          <Journey />
          <Dashboard />
          <Contact />
        </main>

        <Footer />
      </div>
    </>
  );
}
