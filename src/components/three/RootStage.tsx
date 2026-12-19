"use client";

import {
  Component,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import { useStage } from "@/components/providers/StageProvider";
import { clamp, damp, hexToRgb } from "@/lib/utils";
import {
  createSpecimenGeometry,
  createSpecimenMaterial,
  disposeSpecimenAssets,
  type StageVisual,
} from "./specimen-core";
import { OrbitalRings } from "./OrbitalRings";
import { DustField } from "./DustField";

function paintColor(color: THREE.Color, hex: string) {
  const [r, g, b] = hexToRgb(hex);
  color.setRGB(r, g, b, THREE.LinearSRGBColorSpace);
  return color;
}

function createSharedVisual(): StageVisual {
  return {
    accent: paintColor(new THREE.Color(), "#CCFF00"),
    accentAlt: paintColor(new THREE.Color(), "#3B82F6"),
    opacity: 1,
    time: 0,
    pointerX: 0,
    pointerY: 0,
  };
}

class StageBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    if (process.env.NODE_ENV === "development") {
      console.warn("BoxLab WebGL stage fallback:", error);
    }
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="stage-fallback" aria-hidden="true">
          <span className="stage-fallback__orb" />
          <span className="stage-fallback__ring" />
        </div>
      );
    }
    return this.props.children;
  }
}

function RootSpecimen({ shared }: { shared: RefObject<StageVisual> }) {
  const { target, pointer, scroll } = useStage();
  const { size } = useThree();
  const groupRef = useRef<THREE.Group>(null);

  const geometry = useMemo(() => {
    const compact = typeof window !== "undefined" && window.innerWidth < 768;
    return createSpecimenGeometry(compact ? 11 : 16);
  }, []);
  const material = useMemo(() => createSpecimenMaterial(), []);

  useEffect(() => {
    return () => disposeSpecimenAssets(geometry, material);
  }, [geometry, material]);

  const current = useRef({
    energy: 0.8,
    noise: 0.52,
    twist: 0.36,
    boxiness: 0.2,
    speed: 0.8,
    scale: 1,
    x: 1.25,
    y: -0.12,
    opacity: 1,
    aberration: 1,
    rotX: 0,
    rotY: 0,
    rotZ: 0,
  });

  useFrame((_, delta) => {
    const group = groupRef.current;
    const visual = shared.current;
    if (!group || !visual) return;

    const dt = Math.min(delta, 0.05);
    const t = target.current;
    const p = pointer.current;
    const s = scroll.current;
    const cur = current.current;
    const u = material.uniforms;

    cur.energy = damp(cur.energy, t.energy, 3.6, dt);
    cur.noise = damp(cur.noise, t.noise, 3.6, dt);
    cur.twist = damp(cur.twist, t.twist, 3.2, dt);
    cur.boxiness = damp(cur.boxiness, t.boxiness, 3.2, dt);
    cur.speed = damp(cur.speed, t.speed, 3.0, dt);
    cur.aberration = damp(cur.aberration, t.aberration, 3.0, dt);
    const hero = clamp(s.hero, 0, 1.4);

    visual.time += dt * cur.speed;
    visual.opacity = damp(visual.opacity, t.opacity * (1 - hero * 0.3), 3.5, dt);
    visual.pointerX = damp(visual.pointerX, p.x, 4, dt);
    visual.pointerY = damp(visual.pointerY, p.y, 4, dt);
    visual.accent.lerp(paintColor(tmpColor, t.accent), 1 - Math.exp(-4.2 * dt));
    visual.accentAlt.lerp(paintColor(tmpColorAlt, t.accentAlt), 1 - Math.exp(-4.2 * dt));

    const mobile = size.width < 768;
    const homeLike = t.mode === "home";
    const targetX = mobile ? (homeLike ? 0.14 : 0.76) : t.offsetX;
    const targetY = mobile ? (homeLike ? 0.52 : 0.42) + hero * 0.5 : t.offsetY + hero * 0.5;
    const targetScale = t.scale * (mobile ? 0.6 : 1) * (1 - hero * 0.1);

    cur.x = damp(cur.x, targetX, 2.6, dt);
    cur.y = damp(cur.y, targetY, 2.6, dt);
    cur.scale = damp(cur.scale, targetScale, 2.6, dt);

    const baseRotY =
      visual.time * 0.13 +
      p.x * 0.34 +
      (t.mode === "case" ? -0.5 : 0) +
      (t.mode === "studio" ? 0.24 : 0) +
      hero * 0.36;
    const baseRotX = -p.y * 0.22 + Math.sin(visual.time * 0.27) * 0.07 + hero * 0.72;
    const baseRotZ = p.x * -0.08 + Math.sin(visual.time * 0.2) * 0.05;

    cur.rotX = damp(cur.rotX, baseRotX, 2.8, dt);
    cur.rotY = damp(cur.rotY, baseRotY, 2.8, dt);
    cur.rotZ = damp(cur.rotZ, baseRotZ, 2.8, dt);

    group.position.set(cur.x, cur.y, 0);
    group.scale.setScalar(cur.scale);
    group.rotation.set(cur.rotX, cur.rotY, cur.rotZ);
    group.visible = visual.opacity > 0.008;

    cur.opacity = visual.opacity;

    u.uTime.value = visual.time;
    u.uEnergy.value = cur.energy;
    u.uNoise.value = cur.noise;
    u.uTwist.value = cur.twist;
    u.uBoxiness.value = cur.boxiness;
    u.uAberration.value = cur.aberration;
    u.uOpacity.value = cur.opacity;
    (u.uAccent.value as THREE.Color).copy(visual.accent);
    (u.uAccentAlt.value as THREE.Color).copy(visual.accentAlt);
    (u.uPointer.value as THREE.Vector2).set(visual.pointerX, visual.pointerY);
  });

  return (
    <group ref={groupRef}>
      <mesh geometry={geometry} material={material} frustumCulled={false} renderOrder={2} />
      <OrbitalRings shared={shared} />
      <DustField shared={shared} />
    </group>
  );
}

const tmpColor = new THREE.Color();
const tmpColorAlt = new THREE.Color();

function RootScene() {
  const shared = useRef<StageVisual>(createSharedVisual());
  return <RootSpecimen shared={shared} />;
}

function StageCanvas() {
  const [maxDpr, setMaxDpr] = useState(2);

  return (
    <Canvas
      dpr={[1, maxDpr]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        stencil: false,
      }}
      camera={{ fov: 35, position: [0, 0, 6.4], near: 0.1, far: 80 }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
      style={{ pointerEvents: "none" }}
    >
      <RootScene />
      <PerformanceMonitor
        ms={280}
        iterations={8}
        flipflops={4}
        onDecline={() => setMaxDpr(1)}
        onIncline={() => setMaxDpr(2)}
      />
    </Canvas>
  );
}

export function RootStage() {
  return (
    <div className="root-stage" aria-hidden="true">
      <StageBoundary>
        <StageCanvas />
      </StageBoundary>
    </div>
  );
}
