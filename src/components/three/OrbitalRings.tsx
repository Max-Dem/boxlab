"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { StageVisual } from "./specimen-core";

interface OrbitalRingsProps {
  shared: RefObject<StageVisual>;
  baseRadius?: number;
}

interface RingConfig {
  radius: number;
  tube: number;
  rotation: [number, number, number];
  speed: number;
  wobble: number;
  alt: boolean;
}

const RING_CONFIGS: RingConfig[] = [
  { radius: 1.9, tube: 0.0055, rotation: [1.18, 0.18, 0.34], speed: 0.2, wobble: 0.12, alt: false },
  { radius: 2.12, tube: 0.0038, rotation: [0.58, 0.92, -0.42], speed: -0.14, wobble: -0.08, alt: true },
  { radius: 2.4, tube: 0.0028, rotation: [1.46, -0.38, 0.86], speed: 0.09, wobble: 0.05, alt: false },
];

export function OrbitalRings({ shared, baseRadius = 1 }: OrbitalRingsProps) {
  const meshesRef = useRef<Array<THREE.Mesh | null>>([]);

  const assets = useMemo(() => {
    return RING_CONFIGS.map((config) => ({
      geometry: new THREE.TorusGeometry(config.radius * baseRadius, config.tube, 6, 220),
      material: new THREE.MeshBasicMaterial({
        color: config.alt ? "#3B82F6" : "#CCFF00",
        transparent: true,
        opacity: 0.25,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
      config,
    }));
  }, [baseRadius]);

  useEffect(() => {
    return () => {
      assets.forEach(({ geometry, material }) => {
        geometry.dispose();
        material.dispose();
      });
    };
  }, [assets]);

  useFrame(() => {
    const visual = shared.current;
    if (!visual) return;

    assets.forEach(({ material, config }, index) => {
      const mesh = meshesRef.current[index];
      if (!mesh) return;

      mesh.rotation.x = config.rotation[0] + Math.sin(visual.time * 0.23 + index) * config.wobble;
      mesh.rotation.y = config.rotation[1] + visual.time * config.speed;
      mesh.rotation.z = config.rotation[2] + Math.cos(visual.time * 0.19 + index * 2) * config.wobble;

      const targetColor = config.alt ? visual.accentAlt : visual.accent;
      material.color.lerp(targetColor, 0.06);
      material.opacity = visual.opacity * (0.2 + 0.12 * (0.5 + 0.5 * Math.sin(visual.time * 0.8 + index)));
    });
  });

  return (
    <group>
      {assets.map(({ geometry, material, config }, index) => (
        <mesh
          key={index}
          ref={(node) => {
            meshesRef.current[index] = node;
          }}
          geometry={geometry}
          material={material}
          rotation={config.rotation}
        />
      ))}
    </group>
  );
}
