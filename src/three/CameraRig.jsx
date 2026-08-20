import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const SECTION_CAMERA = {
  home: { pos: [0, 0.4, 8], look: [0, 0, 0] },
  about: { pos: [2.2, 0.9, 6.4], look: [0.6, 0.2, 0] },
  skills: { pos: [-2.4, 1.2, 6.8], look: [-0.4, 0.3, 0] },
  certifications: { pos: [2.6, -0.4, 7.2], look: [0.4, -0.2, 0] },
  projects: { pos: [-2.2, -0.6, 6.6], look: [-0.5, -0.1, 0] },
  journey: { pos: [0, 1.6, 9.5], look: [0, 0.4, 0] },
  dashboard: { pos: [1.6, 0.2, 7], look: [0.3, 0, 0] },
  contact: { pos: [0, 0.2, 10.5], look: [0, 0, 0] },
};

export default function CameraRig({ activeSection = "home", mouse, reduced = false }) {
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3(0, 0, 0));
  const posVec = useRef(new THREE.Vector3(0, 0.4, 8));
  const lookVec = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((state, delta) => {
    const cfg = SECTION_CAMERA[activeSection] || SECTION_CAMERA.home;
    posVec.current.set(...cfg.pos);
    lookVec.current.set(...cfg.look);

    const parallaxX = reduced ? 0 : (mouse.current.x || 0) * 0.5;
    const parallaxY = reduced ? 0 : (mouse.current.y || 0) * 0.3;

    const damp = 1 - Math.pow(0.001, delta);
    camera.position.x += (posVec.current.x + parallaxX - camera.position.x) * damp;
    camera.position.y += (posVec.current.y + parallaxY - camera.position.y) * damp;
    camera.position.z += (posVec.current.z - camera.position.z) * damp;

    target.current.lerp(lookVec.current, damp);
    camera.lookAt(target.current);
  });

  return null;
}
