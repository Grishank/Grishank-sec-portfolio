import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";

const CYAN = "#22D3EE";
const EMERALD = "#10B981";
const RED = "#F43F5E";

/**
 * The Security Core: a glowing central node with orbiting endpoint /
 * server nodes connected by data links. Periodically one link is
 * flagged, flashes red, and is visually "contained" back to a
 * stable state — a wordless detect -> analyze -> contain loop.
 */
export default function SecurityCore({ nodeCount = 7, reduced = false }) {
  const coreRef = useRef();
  const ringA = useRef();
  const ringB = useRef();
  const ringC = useRef();
  const groupRef = useRef();

  const nodes = useMemo(() => {
    const pts = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      const scale = 3.2;
      pts.push(
        new THREE.Vector3(
          Math.cos(theta) * r * scale,
          y * scale * 0.85,
          Math.sin(theta) * r * scale
        )
      );
    }
    return pts;
  }, [nodeCount]);

  const [threatIndex, setThreatIndex] = useState(null);
  const [threatPhase, setThreatPhase] = useState("idle"); // idle | detect | contain
  const timerRef = useRef(0);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (!reduced) {
      if (groupRef.current) groupRef.current.rotation.y = t * 0.05;
      if (coreRef.current) {
        coreRef.current.rotation.y = t * 0.15;
        coreRef.current.rotation.x = Math.sin(t * 0.2) * 0.1;
        const s = 1 + Math.sin(t * 1.4) * 0.03;
        coreRef.current.scale.setScalar(s);
      }
      if (ringA.current) ringA.current.rotation.z = t * 0.12;
      if (ringB.current) ringB.current.rotation.x = t * -0.09;
      if (ringB.current) ringB.current.rotation.z = t * 0.05;
      if (ringC.current) ringC.current.rotation.y = t * 0.08;
    }

    // Threat cycle: idle -> detect (red) -> contain (green flash) -> idle
    if (!reduced) {
      timerRef.current += delta;
      if (threatPhase === "idle" && timerRef.current > 4.5) {
        setThreatIndex(Math.floor(Math.random() * nodeCount));
        setThreatPhase("detect");
        timerRef.current = 0;
      } else if (threatPhase === "detect" && timerRef.current > 1.4) {
        setThreatPhase("contain");
        timerRef.current = 0;
      } else if (threatPhase === "contain" && timerRef.current > 1.1) {
        setThreatPhase("idle");
        setThreatIndex(null);
        timerRef.current = 0;
      }
    }
  });

  return (
    <group ref={groupRef}>
      {/* Core */}
      <group ref={coreRef}>
        <mesh>
          <icosahedronGeometry args={[1.1, 1]} />
          <meshStandardMaterial
            color={CYAN}
            emissive={CYAN}
            emissiveIntensity={0.7}
            wireframe
            transparent
            opacity={0.65}
          />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.62, 0]} />
          <meshStandardMaterial
            color="#0b1420"
            emissive={CYAN}
            emissiveIntensity={1.2}
            transparent
            opacity={0.75}
          />
        </mesh>
        <pointLight color={CYAN} intensity={4.4} distance={9} />
      </group>

      {/* Rings */}
      <mesh ref={ringA} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[2.05, 0.006, 8, 128]} />
        <meshBasicMaterial color={CYAN} transparent opacity={0.25} />
      </mesh>
      <mesh ref={ringB} rotation={[Math.PI / 3, Math.PI / 6, 0]}>
        <torusGeometry args={[2.7, 0.005, 8, 128]} />
        <meshBasicMaterial color={"#3B82F6"} transparent opacity={0.18} />
      </mesh>
      <mesh ref={ringC} rotation={[Math.PI / 1.9, 0, Math.PI / 5]}>
        <torusGeometry args={[3.5, 0.004, 8, 128]} />
        <meshBasicMaterial color={EMERALD} transparent opacity={0.13} />
      </mesh>

      {/* Nodes + links */}
      {nodes.map((pos, i) => {
        const isThreat = i === threatIndex;
        const color = isThreat
          ? threatPhase === "detect"
            ? RED
            : EMERALD
          : CYAN;
        return (
          <group key={i}>
            <Line
              points={[[0, 0, 0], [pos.x, pos.y, pos.z]]}
              color={color}
              transparent
              opacity={isThreat ? 0.8 : 0.16}
              lineWidth={isThreat ? 2 : 1}
            />
            <mesh position={pos}>
              <sphereGeometry args={[isThreat ? 0.1 : 0.065, 12, 12]} />
              <meshStandardMaterial
                color={color}
                emissive={color}
                emissiveIntensity={isThreat ? 2.0 : 0.85}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
