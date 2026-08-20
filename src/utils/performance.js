/**
 * Very small heuristic device-tier detector. Used to scale particle
 * counts, geometry detail and pixel ratio in the 3D scene so mobile /
 * low-end devices stay smooth instead of just shrinking the desktop
 * scene.
 */
export function getDeviceTier() {
  if (typeof window === "undefined") return "high";

  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const isSmallScreen = window.innerWidth < 768;
  const cores = navigator.hardwareConcurrency || 4;
  const mem = navigator.deviceMemory || 4;

  if ((isCoarsePointer && isSmallScreen) || cores <= 4 || mem <= 4) {
    return "low";
  }
  if (isCoarsePointer || window.innerWidth < 1200) {
    return "mid";
  }
  return "high";
}

export const TIER_CONFIG = {
  low: { particles: 220, nodes: 5, dpr: [1, 1.3], fog: 0.06, shadows: false },
  mid: { particles: 450, nodes: 7, dpr: [1, 1.6], fog: 0.045, shadows: false },
  high: { particles: 800, nodes: 9, dpr: [1, 2], fog: 0.035, shadows: false },
};
