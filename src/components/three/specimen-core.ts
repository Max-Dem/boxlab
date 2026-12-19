import * as THREE from "three";
import { SPECIMEN_FRAGMENT, SPECIMEN_VERTEX } from "./shaders";

export interface StageVisual {
  accent: THREE.Color;
  accentAlt: THREE.Color;
  opacity: number;
  time: number;
  pointerX: number;
  pointerY: number;
}

export function createSpecimenGeometry(detail: number): THREE.BufferGeometry {
  const geometry = new THREE.IcosahedronGeometry(1, detail);
  geometry.computeBoundingSphere();
  return geometry;
}

export function createSpecimenMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: SPECIMEN_VERTEX,
    fragmentShader: SPECIMEN_FRAGMENT,
    uniforms: {
      uTime: { value: 0 },
      uEnergy: { value: 0.8 },
      uNoise: { value: 0.5 },
      uTwist: { value: 0.35 },
      uBoxiness: { value: 0.2 },
      uAberration: { value: 1 },
      uOpacity: { value: 1 },
      uAccent: { value: new THREE.Color("#CCFF00") },
      uAccentAlt: { value: new THREE.Color("#3B82F6") },
      uPointer: { value: new THREE.Vector2(0, 0) },
    },
    transparent: true,
    depthWrite: false,
    side: THREE.FrontSide,
    toneMapped: false,
  });
}

export function disposeSpecimenAssets(geometry: THREE.BufferGeometry, material: THREE.ShaderMaterial) {
  geometry.dispose();
  material.dispose();
}
