import { Suspense, useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import SecurityCore from "./SecurityCore";
import ParticleField from "./ParticleField";
import GridFloor from "./GridFloor";
import CameraRig from "./CameraRig";
import { TIER_CONFIG } from "../utils/performance";

export default function Scene({ activeSection, deviceTier = "high", reduced = false }) {
  const mouse = useRef({ x: 0, y: 0 });
  const tier = TIER_CONFIG[deviceTier] || TIER_CONFIG.high;

  useEffect(() => {
    if (reduced) return;
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced]);

  return (
    <Canvas
      dpr={tier.dpr}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ fov: 45, position: [0, 0.4, 8] }}
      style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}
    >
      <color attach="background" args={["#08090B"]} />
      <fog attach="fog" args={["#08090B", 7, 19]} />
      <ambientLight intensity={0.2} />
      <Suspense fallback={null}>
        <SecurityCore nodeCount={tier.nodes} reduced={reduced} />
        <ParticleField count={tier.particles} reduced={reduced} />
        <GridFloor />
        <CameraRig activeSection={activeSection} mouse={mouse} reduced={reduced} />
      </Suspense>
    </Canvas>
  );
}
