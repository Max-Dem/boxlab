"use client";

import {
  Component,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useInView } from "@/hooks/useMedia";
import { damp, hexToRgb } from "@/lib/utils";
import {
  createSpecimenGeometry,
  createSpecimenMaterial,
  disposeSpecimenAssets,
  type StageVisual,
} from "./specimen-core";
import { OrbitalRings } from "./OrbitalRings";
import { DustField } from "./DustField";

interface LabCanvasProps {
  speed: number;
  distortion: number;
  color: string;
  accentAlt: string;
  className?: string;
  title?: string;
}

interface LabPointer {
  x: number;
  y: number;
}

function paintColor(color: THREE.Color, hex: string) {
  const [r, g, b] = hexToRgb(hex);
  color.setRGB(r, g, b, THREE.LinearSRGBColorSpace);
  return color;
}

class LabBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    if (process.env.NODE_ENV === "development") {
      console.warn("BoxLab lab WebGL fallback:", error);
    }
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="lab-fallback" aria-hidden="true">
          <span>WebGL недоступен в этом браузере</span>
        </div>
      );
    }
    return this.props.children;
  }
}

function LabSpecimen({
  shared,
  pointer,
  values,
}: {
  shared: RefObject<StageVisual>;
  pointer: RefObject<LabPointer>;
  values: RefObject<LabCanvasProps>;
}) {
  const { size } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const geometry = useMemo(() => createSpecimenGeometry(size.width < 640 ? 11 : 16), [size.width]);
  const material = useMemo(() => createSpecimenMaterial(), []);
  const orbitColor = useMemo(() => new THREE.Color(), []);

  useEffect(() => {
    return () => disposeSpecimenAssets(geometry, material);
  }, [geometry, material]);

  const current = useRef({ noise: 0.48, energy: 0.85, twist: 0.5, boxiness: 0.22 });

  useFrame((_, delta) => {
    const group = groupRef.current;
    const visual = shared.current;
    if (!group || !visual) return;

    const dt = Math.min(delta, 0.05);
    const v = values.current;
    const p = pointer.current;
    const u = material.uniforms;
    const cur = current.current;

    visual.time += dt * v.speed;
    visual.pointerX = damp(visual.pointerX, p.x, 5, dt);
    visual.pointerY = damp(visual.pointerY, p.y, 5, dt);
    visual.accent.lerp(paintColor(orbitColor, v.color), 1 - Math.exp(-5 * dt));
    visual.accentAlt.lerp(paintColor(tmpAlt, v.accentAlt), 1 - Math.exp(-5 * dt));
    visual.opacity = 1;

    cur.noise = damp(cur.noise, v.distortion, 5, dt);
    cur.energy = damp(cur.energy, 0.55 + v.distortion * 0.45, 5, dt);
    cur.twist = damp(cur.twist, 0.16 + v.distortion * 0.92, 5, dt);
    cur.boxiness = damp(cur.boxiness, 0.26 - v.distortion * 0.12, 5, dt);

    const compact = size.width < 640;
    group.scale.setScalar(compact ? 1.0 : 1.14);
    group.position.y = damp(group.position.y, visual.pointerY * 0.14, 4, dt);
    group.position.x = damp(group.position.x, visual.pointerX * 0.16, 4, dt);
    group.rotation.y = visual.time * 0.16 + visual.pointerX * 0.58;
    group.rotation.x = -visual.pointerY * 0.42 + Math.sin(visual.time * 0.3) * 0.08;
    group.rotation.z = Math.sin(visual.time * 0.22) * 0.06;

    u.uTime.value = visual.time;
    u.uEnergy.value = cur.energy;
    u.uNoise.value = cur.noise;
    u.uTwist.value = cur.twist;
    u.uBoxiness.value = cur.boxiness;
    u.uAberration.value = 0.7 + v.distortion * 1.1;
    u.uOpacity.value = 1;
    (u.uAccent.value as THREE.Color).copy(visual.accent);
    (u.uAccentAlt.value as THREE.Color).copy(visual.accentAlt);
    (u.uPointer.value as THREE.Vector2).set(visual.pointerX, visual.pointerY);
  });

  return (
    <group ref={groupRef}>
      <mesh geometry={geometry} material={material} frustumCulled={false} renderOrder={2} />
      <OrbitalRings shared={shared} baseRadius={0.9} />
      <DustField shared={shared} count={size.width < 640 ? 90 : 200} />
    </group>
  );
}

const tmpAlt = new THREE.Color();

function LabScene({
  pointer,
  values,
}: {
  pointer: RefObject<LabPointer>;
  values: RefObject<LabCanvasProps>;
}) {
  const shared = useRef<StageVisual>({
    accent: paintColor(new THREE.Color(), values.current?.color ?? "#CCFF00"),
    accentAlt: paintColor(new THREE.Color(), values.current?.accentAlt ?? "#3B82F6"),
    opacity: 1,
    time: 0,
    pointerX: 0,
    pointerY: 0,
  });

  return <LabSpecimen shared={shared} pointer={pointer} values={values} />;
}

export function LabCanvas({ speed, distortion, color, accentAlt, className, title }: LabCanvasProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const pointer = useRef<LabPointer>({ x: 0, y: 0 });
  const values = useRef<LabCanvasProps>({ speed, distortion, color, accentAlt, className, title });
  values.current = { speed, distortion, color, accentAlt, className, title };
  const inView = useInView(wrapperRef, { rootMargin: "160px 0px", threshold: 0.01 });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setReady(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointer.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.current.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const onPointerLeave = () => {
    pointer.current.x = 0;
    pointer.current.y = 0;
  };

  return (
    <div
      ref={wrapperRef}
      className={`lab-canvas ${className ?? ""}`}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      role="img"
      aria-label={title ?? "Интерактивный 3D-объект лаборатории BoxLab"}
      data-cursor-label="ТЯНУТЬ"
      data-cursor-mode="drag"
    >
      {ready ? (
        <LabBoundary>
          <Canvas
            dpr={[1, 2]}
            frameloop={inView ? "always" : "never"}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
              stencil: false,
            }}
            camera={{ fov: 35, position: [0, 0, 6.2], near: 0.1, far: 80 }}
            onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
          >
            <LabScene pointer={pointer} values={values} />
          </Canvas>
        </LabBoundary>
      ) : (
        <div className="lab-canvas__boot" aria-hidden="true">
          <span />
        </div>
      )}
      <span className="lab-canvas__tag">SPECIMEN.LIVE / GLSL 3D</span>
    </div>
  );
}
