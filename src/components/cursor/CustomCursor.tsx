"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type CursorMode = "default" | "active" | "label" | "hidden";

export function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!root || !ring || !dot || !label) return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer || reducedMotion) {
      document.documentElement.classList.remove("has-cursor");
      return;
    }

    document.documentElement.classList.add("has-cursor");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let mode: CursorMode = "default";
    let raf = 0;

    const setMode = (next: CursorMode, text?: string) => {
      if (text !== undefined) label.textContent = text;
      if (next === mode) return;
      mode = next;
      root.dataset.mode = next;
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      mouseX = event.clientX;
      mouseY = event.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      root.classList.add("is-ready");
    };

    const onOver = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      if (target.closest("input, textarea, select")) {
        setMode("hidden");
        return;
      }

      const labelled = target.closest<HTMLElement>("[data-cursor-label]");
      if (labelled) {
        const text = labelled.dataset.cursorLabel ?? "";
        const nextMode = labelled.dataset.cursorMode === "drag" ? "label" : "label";
        setMode(nextMode, text);
        return;
      }

      if (target.closest("a, button, [role='button'], label, summary")) {
        setMode("active");
        return;
      }

      setMode("default");
    };

    const onLeaveWindow = () => {
      root.classList.remove("is-ready");
    };

    const onEnterWindow = () => {
      root.classList.add("is-ready");
    };

    const render = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      raf = window.requestAnimationFrame(render);
    };

    root.dataset.mode = "default";
    raf = window.requestAnimationFrame(render);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeaveWindow);
    document.documentElement.addEventListener("pointerenter", onEnterWindow);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeaveWindow);
      document.documentElement.removeEventListener("pointerenter", onEnterWindow);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [reducedMotion]);

  return (
    <div ref={rootRef} className="cursor" aria-hidden="true" data-mode="default">
      <div ref={ringRef} className="cursor__ring">
        <span ref={labelRef} className="cursor__label" />
      </div>
      <div ref={dotRef} className="cursor__dot" />
    </div>
  );
}
