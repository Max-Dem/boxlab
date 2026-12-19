"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { getProject } from "@/data/projects";
import { useLenis } from "./SmoothScrollProvider";

interface TransitionContextValue {
  navigate: (href: string) => void;
}

const TransitionContext = createContext<TransitionContextValue | null>(null);

const DESTINATIONS: Array<{ test: RegExp; no: string; label: string; note: string }> = [
  { test: /^\/work\/[^/]+$/, no: "03", label: "Кейс", note: "Открываем материалы проекта" },
  { test: /^\/work\/?$/, no: "02", label: "Архив", note: "Собираем сетку проектов" },
  { test: /^\/studio\/?$/, no: "04", label: "Студия", note: "Входим в лабораторию" },
  { test: /^\/$/, no: "01", label: "Главная", note: "Возвращаемся к экспонату" },
];

function describeDestination(href: string) {
  const path = href.split("#")[0] || "/";
  const destination = DESTINATIONS.find((item) => item.test.test(path)) ?? DESTINATIONS[3];
  if (path.startsWith("/work/")) {
    const slug = path.split("/")[2] ?? "";
    const project = getProject(slug);
    if (project) {
      return {
        no: project.index,
        label: project.latinTitle,
        note: project.descriptor,
      };
    }
  }
  if (path === "/studio" && href.includes("#brief")) {
    return { no: "04", label: "Бриф", note: "Открываем форму для проекта" };
  }
  return { no: destination.no, label: destination.label, note: destination.note };
}

function scrollToHash(hash: string, lenis: ReturnType<typeof useLenis>) {
  const id = hash.replace("#", "");
  const element = document.getElementById(id);
  if (!element) return;
  const offset = -84;
  if (lenis) {
    lenis.scrollTo(element, { offset, duration: 1.1 });
  } else {
    const top = element.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: "smooth" });
  }
}

export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();
  const reducedMotion = usePrefersReducedMotion();

  const overlayRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const noRef = useRef<HTMLSpanElement>(null);
  const noteRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const phaseRef = useRef<"idle" | "covering" | "covered" | "revealing">("idle");
  const pendingRef = useRef<{ hash: string; path: string } | null>(null);
  const safetyRef = useRef<number | null>(null);
  const [transitioning, setTransitioning] = useState(false);

  const finishReveal = useCallback(() => {
    const overlay = overlayRef.current;
    const panels = panelsRef.current?.querySelectorAll<HTMLElement>("[data-panel]");
    const content = contentRef.current;
    if (!overlay || !panels || !content || phaseRef.current === "revealing") return;

    phaseRef.current = "revealing";
    if (safetyRef.current) {
      window.clearTimeout(safetyRef.current);
      safetyRef.current = null;
    }

    const pending = pendingRef.current;
    if (pending?.hash) {
      window.setTimeout(() => scrollToHash(pending.hash, lenis), 120);
    } else {
      if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
      else window.scrollTo(0, 0);
    }

    ScrollTrigger.refresh();

    const tl = gsap.timeline({
      onComplete: () => {
        phaseRef.current = "idle";
        pendingRef.current = null;
        timelineRef.current = null;
        setTransitioning(false);
        gsap.set(overlay, { autoAlpha: 0, pointerEvents: "none" });
        gsap.set(panels, { yPercent: 100 });
        lenis?.start();
        document.documentElement.classList.remove("is-transitioning");
      },
    });
    timelineRef.current = tl;

    tl.to(content, { autoAlpha: 0, y: -18, duration: 0.3, ease: "power2.in" }, 0)
      .to(
        panels,
        {
          yPercent: -100,
          duration: 0.82,
          ease: "boxlab",
          stagger: 0.055,
        },
        0.05,
      )
      .to(barRef.current, { scaleX: 1, duration: 0.4, ease: "power2.out" }, 0);
  }, [lenis]);

  const navigate = useCallback(
    (href: string) => {
      if (phaseRef.current !== "idle") return;

      const [rawPath, hashPart] = href.split("#");
      const path = rawPath || pathname;
      const hash = hashPart ? `#${hashPart}` : "";

      if (path === pathname) {
        if (hash) {
          scrollToHash(hash, lenis);
        } else {
          if (lenis) lenis.scrollTo(0, { duration: 1 });
          else window.scrollTo({ top: 0, behavior: "smooth" });
        }
        return;
      }

      if (reducedMotion) {
        router.push(href);
        return;
      }

      const overlay = overlayRef.current;
      const panels = panelsRef.current?.querySelectorAll<HTMLElement>("[data-panel]");
      const content = contentRef.current;
      if (!overlay || !panels || !content) {
        router.push(href);
        return;
      }

      const info = describeDestination(href);
      if (labelRef.current) labelRef.current.textContent = info.label;
      if (noteRef.current) noteRef.current.textContent = info.note;
      if (noRef.current) noRef.current.textContent = info.no;

      pendingRef.current = { hash, path };
      phaseRef.current = "covering";
      setTransitioning(true);
      lenis?.stop();
      document.documentElement.classList.add("is-transitioning");

      timelineRef.current?.kill();
      gsap.set(overlay, { pointerEvents: "auto", autoAlpha: 1 });
      gsap.set(panels, { yPercent: 100 });
      gsap.set(content, { autoAlpha: 0, y: 24 });
      gsap.set(barRef.current, { scaleX: 0.05, transformOrigin: "left center" });

      const tl = gsap.timeline();
      timelineRef.current = tl;

      tl.to(
        panels,
        {
          yPercent: 0,
          duration: 0.72,
          ease: "boxlab",
          stagger: 0.055,
        },
        0,
      )
        .to(content, { autoAlpha: 1, y: 0, duration: 0.42, ease: "power3.out" }, 0.26)
        .to(barRef.current, { scaleX: 0.82, duration: 0.5, ease: "power2.inOut" }, 0.2)
        .add(() => {
          phaseRef.current = "covered";
          router.push(href);
          if (safetyRef.current) window.clearTimeout(safetyRef.current);
          safetyRef.current = window.setTimeout(() => {
            if (phaseRef.current === "covered") finishReveal();
          }, 1600);
        }, 0.68);
    },
    [finishReveal, lenis, pathname, reducedMotion, router],
  );

  useEffect(() => {
    if (phaseRef.current === "covered" && pendingRef.current) {
      const pending = pendingRef.current;
      const isTarget = pathname === pending.path;
      if (isTarget) {
        finishReveal();
      }
    }
  }, [finishReveal, pathname]);

  useEffect(() => {
    return () => {
      timelineRef.current?.kill();
      if (safetyRef.current) window.clearTimeout(safetyRef.current);
      document.documentElement.classList.remove("is-transitioning");
    };
  }, []);

  const value = useMemo<TransitionContextValue>(() => ({ navigate }), [navigate]);

  return (
    <TransitionContext.Provider value={value}>
      {children}
      <div
        ref={overlayRef}
        className="transition-overlay"
        aria-hidden={!transitioning}
        data-transition-overlay
      >
        <div ref={panelsRef} className="transition-overlay__panels" aria-hidden="true">
          <span className="transition-overlay__panel" data-panel />
          <span className="transition-overlay__panel" data-panel />
          <span className="transition-overlay__panel transition-overlay__panel--tint" data-panel />
          <span className="transition-overlay__panel" data-panel />
          <span className="transition-overlay__seam" />
        </div>
        <div ref={contentRef} className="transition-overlay__content" aria-live="polite">
          <div className="transition-overlay__top">
            <span className="font-latin text-[clamp(1.2rem,2.2vw,2rem)] font-extrabold tracking-[-0.05em] text-ink">
              BOXLAB
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink/50">
              Page transit / 2026
            </span>
          </div>
          <div className="transition-overlay__center">
            <span ref={noRef} className="transition-overlay__no">
              01
            </span>
            <div className="min-w-0">
              <div ref={labelRef} className="transition-overlay__label">
                Главная
              </div>
              <div ref={noteRef} className="transition-overlay__note">
                Возвращаемся к экспонату
              </div>
            </div>
          </div>
          <div className="transition-overlay__bottom">
            <span ref={barRef} className="transition-overlay__bar" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/45">
              Specimen holds state / WebGL context alive
            </span>
          </div>
        </div>
      </div>
    </TransitionContext.Provider>
  );
}

export function useTransition(): TransitionContextValue {
  const context = useContext(TransitionContext);
  if (!context) {
    throw new Error("useTransition must be used inside TransitionProvider");
  }
  return context;
}
