"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { DUST_FRAGMENT, DUST_VERTEX } from "./shaders";
import type { StageVisual } from "./specimen-core";

interface DustFieldProps {
  shared: RefObject<StageVisual>;
  count?: number;
}

function seededRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

export function DustField({ shared, count }: DustFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const gl = useThree((state) => state.gl);

  const actualCount = useMemo(() => {
    if (count) return count;
    if (typeof window === "undefined") return 220;
    return window.innerWidth < 768 ? 150 : 420;
  }, [count]);

  const assets = useMemo(() => {
    const rand = seededRandom(4071);
    const positions = new Float32Array(actualCount * 3);
    const sizes = new Float32Array(actualCount);
    const phases = new Float32Array(actualCount);

    for (let i = 0; i < actualCount; i += 1) {
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      const radius = 2.05 + Math.pow(rand(), 0.7) * 3.6;
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi) * 0.72;
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta) * 0.75;
      sizes[i] = 2.2 + rand() * 6.4;
      phases[i] = rand();
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));

    const material = new THREE.ShaderMaterial({
      vertexShader: DUST_VERTEX,
      fragmentShader: DUST_FRAGMENT,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
        uAccent: { value: new THREE.Color("#CCFF00") },
        uAccentAlt: { value: new THREE.Color("#3B82F6") },
        uOpacity: { value: 1 },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    });

    return { geometry, material };
  }, [actualCount, gl]);

  useEffect(() => {
    return () => {
      assets.geometry.dispose();
      assets.material.dispose();
    };
  }, [assets]);

  useFrame(() => {
    const visual = shared.current;
    const points = pointsRef.current;
    if (!visual || !points) return;

    assets.material.uniforms.uTime.value = visual.time;
    assets.material.uniforms.uOpacity.value = visual.opacity * 0.85;
    (assets.material.uniforms.uPixelRatio.value as number) = Math.min(gl.getPixelRatio(), 2);
    (assets.material.uniforms.uAccent.value as THREE.Color).copy(visual.accent);
    (assets.material.uniforms.uAccentAlt.value as THREE.Color).copy(visual.accentAlt);

    points.rotation.y = visual.time * 0.035;
    points.rotation.x = Math.sin(visual.time * 0.11) * 0.1 + visual.pointerY * -0.08;
  });

  return <points ref={pointsRef} geometry={assets.geometry} material={assets.material} />;
}
