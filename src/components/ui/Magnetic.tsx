"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  innerClassName?: string;
}

export function Magnetic({ children, className, strength = 0.28, innerClassName }: MagneticProps) {
  const outerRef = useRef<HTMLSpanElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const handleMove = (event: PointerEvent<HTMLSpanElement>) => {
    if (event.pointerType === "touch" || reducedMotion) return;
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const rect = outer.getBoundingClientRect();
    const x = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (event.clientY - (rect.top + rect.height / 2)) * strength;

    gsap.to(outer, { x: x * 0.45, y: y * 0.45, duration: 0.5, ease: "power3.out", overwrite: "auto" });
    gsap.to(inner, { x: x * 0.4, y: y * 0.4, duration: 0.6, ease: "power3.out", overwrite: "auto" });
  };

  const handleLeave = () => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    gsap.to(outer, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.4)", overwrite: "auto" });
    gsap.to(inner, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.35)", overwrite: "auto" });
  };

  return (
    <span
      ref={outerRef}
      className={cn("magnetic", className)}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <span ref={innerRef} className={cn("magnetic__inner", innerClassName)}>
        {children}
      </span>
    </span>
  );
}
