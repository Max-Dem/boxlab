"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
  type RefObject,
} from "react";
import { usePathname } from "next/navigation";
import { getProject } from "@/data/projects";
import type { Service } from "@/data/services";
import { clamp } from "@/lib/utils";

export type SceneMode = "home" | "work" | "case" | "studio";

export interface StageTarget {
  mode: SceneMode;
  accent: string;
  accentAlt: string;
  energy: number;
  noise: number;
  twist: number;
  boxiness: number;
  speed: number;
  scale: number;
  offsetX: number;
  offsetY: number;
  opacity: number;
  aberration: number;
  phase: number;
}

export interface StagePointer {
  x: number;
  y: number;
}

export interface StageScroll {
  y: number;
  hero: number;
}

interface StageContextValue {
  target: RefObject<StageTarget>;
  pointer: RefObject<StagePointer>;
  scroll: RefObject<StageScroll>;
  setService: (service: Service | null) => void;
}

const DEFAULT_TARGET: StageTarget = {
  mode: "home",
  accent: "#CCFF00",
  accentAlt: "#3B82F6",
  energy: 0.8,
  noise: 0.52,
  twist: 0.36,
  boxiness: 0.2,
  speed: 0.8,
  scale: 1,
  offsetX: 1.25,
  offsetY: -0.12,
  opacity: 1,
  aberration: 1,
  phase: 0,
};

const MOODS: Record<Exclude<SceneMode, "case">, Omit<StageTarget, "mode" | "phase">> = {
  home: {
    accent: "#CCFF00",
    accentAlt: "#3B82F6",
    energy: 0.8,
    noise: 0.52,
    twist: 0.36,
    boxiness: 0.2,
    speed: 0.8,
    scale: 1,
    offsetX: 1.25,
    offsetY: -0.12,
    opacity: 1,
    aberration: 1,
  },
  work: {
    accent: "#CCFF00",
    accentAlt: "#3B82F6",
    energy: 0.68,
    noise: 0.44,
    twist: 0.5,
    boxiness: 0.34,
    speed: 0.68,
    scale: 0.9,
    offsetX: 1.72,
    offsetY: -0.28,
    opacity: 0.92,
    aberration: 0.85,
  },
  studio: {
    accent: "#CCFF00",
    accentAlt: "#3B82F6",
    energy: 0.72,
    noise: 0.42,
    twist: 0.3,
    boxiness: 0.62,
    speed: 0.6,
    scale: 1.02,
    offsetX: 1.55,
    offsetY: -0.18,
    opacity: 0.92,
    aberration: 0.92,
  },
};

const SERVICE_ALT: Record<string, string> = {
  "#CCFF00": "#3B82F6",
  "#3B82F6": "#CCFF00",
  "#FF6B2C": "#3B82F6",
  "#FFD84D": "#FF93A6",
};

const StageContext = createContext<StageContextValue | null>(null);

function moodForPath(pathname: string): Omit<StageTarget, "phase"> {
  if (pathname.startsWith("/work/")) {
    const slug = pathname.split("/")[2] ?? "";
    const project = getProject(slug);
    if (project) {
      return {
        mode: "case",
        accent: project.accent,
        accentAlt: project.accent2,
        energy: 0.86,
        noise: 0.58,
        twist: 0.58,
        boxiness: 0.18,
        speed: 0.86,
        scale: 0.82,
        offsetX: 1.56,
        offsetY: 0.36,
        opacity: 0.96,
        aberration: 1.15,
      };
    }
  }
  if (pathname === "/work") {
    return { mode: "work", ...MOODS.work };
  }
  if (pathname === "/studio") {
    return { mode: "studio", ...MOODS.studio };
  }
  return { mode: "home", ...MOODS.home };
}

export function StageProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const target = useRef<StageTarget>({ ...DEFAULT_TARGET });
  const pointer = useRef<StagePointer>({ x: 0, y: 0 });
  const scroll = useRef<StageScroll>({ y: 0, hero: 0 });
  const moodRef = useRef<Omit<StageTarget, "phase">>(moodForPath(pathname));

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = -((event.clientY / window.innerHeight) * 2 - 1);
      pointer.current.x = clamp(x, -1.2, 1.2);
      pointer.current.y = clamp(y, -1.2, 1.2);
    };

    const onPointerLeave = () => {
      pointer.current.x = 0;
      pointer.current.y = 0;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      scroll.current.y = y;
      scroll.current.hero = clamp(y / Math.max(window.innerHeight, 1));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const mood = moodForPath(pathname);
    moodRef.current = mood;
    target.current = {
      ...mood,
      phase: target.current.phase,
    };
  }, [pathname]);

  const setService = useCallback((service: Service | null) => {
    if (service) {
      const { params } = service;
      target.current = {
        ...target.current,
        accent: service.accent,
        accentAlt: SERVICE_ALT[service.accent] ?? target.current.accentAlt,
        energy: params.energy,
        noise: params.noise,
        twist: params.twist,
        boxiness: params.boxiness,
        speed: params.speed,
        scale: params.scale,
        offsetX: 1.3 + params.offsetX,
        offsetY: -0.18 + params.offsetY,
        opacity: 1,
        aberration: 0.85 + params.noise * 0.6,
        phase: target.current.phase,
      };
      return;
    }

    target.current = {
      ...moodRef.current,
      phase: target.current.phase,
    };
  }, []);

  const value = useMemo<StageContextValue>(
    () => ({ target, pointer, scroll, setService }),
    [setService],
  );

  return <StageContext.Provider value={value}>{children}</StageContext.Provider>;
}

export function useStage(): StageContextValue {
  const context = useContext(StageContext);
  if (!context) {
    throw new Error("useStage must be used inside StageProvider");
  }
  return context;
}
