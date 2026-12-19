"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { gsap } from "@/lib/gsap";
import { useLenis } from "@/components/providers/SmoothScrollProvider";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { padNumber } from "@/lib/utils";
import { BrandMark } from "@/components/ui/Icons";

const STORAGE_KEY = "boxlab:preloader-done";

const BOOT_LOG = [
  "Инициализация шейдеров",
  "Сборка процедурной геометрии",
  "Калибровка хроматической аберрации",
  "Синхронизация курсора и сцены",
  "Экспонат готов к показу",
];

export function Preloader() {
  const [status, setStatus] = useState<"checking" | "show" | "hidden">("checking");
  const [progress, setProgress] = useState(0);
  const [turbo, setTurbo] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const turboRef = useRef(false);
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  lenisRef.current = lenis;
  const reducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const alreadyDone = window.sessionStorage.getItem(STORAGE_KEY) === "1";
    if (alreadyDone || reducedMotion) {
      setStatus("hidden");
      document.documentElement.dataset.preloader = "done";
      window.dispatchEvent(new Event("boxlab:preloader-done"));
      return;
    }
    setStatus("show");
  }, [reducedMotion]);

  const setTurboState = useCallback((next: boolean) => {
    turboRef.current = next;
    setTurbo(next);
  }, []);

  useEffect(() => {
    if (status !== "show") return;

    const root = rootRef.current;
    if (!root) return;

    const html = document.documentElement;
    html.classList.add("preloading");
    lenisRef.current?.stop();

    let raf = 0;
    let last = performance.now();
    let value = 0;
    let exiting = false;
    let timeline: gsap.core.Timeline | null = null;
    const duration = 2700;
    const rate = 100 / duration;

    const finish = () => {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
      html.dataset.preloader = "done";
      html.classList.remove("preloading");
      window.dispatchEvent(new Event("boxlab:preloader-done"));
      lenisRef.current?.start();
      setStatus("hidden");
    };

    const exit = () => {
      const panels = root.querySelectorAll<HTMLElement>("[data-preloader-panel]");
      const ui = root.querySelector<HTMLElement>("[data-preloader-ui]");
      const seam = root.querySelector<HTMLElement>("[data-preloader-seam]");
      if (!ui) {
        finish();
        return;
      }

      setProgress(100);
      timeline = gsap.timeline({ onComplete: finish });
      timeline
        .to(ui, { autoAlpha: 0, y: -22, duration: 0.34, ease: "power2.in" }, 0)
        .to(seam, { scaleX: 0, duration: 0.5, ease: "power2.inOut" }, 0)
        .to(panels[1], { xPercent: -101, duration: 1.08, ease: "boxlab" }, 0.16)
        .to(panels[2], { xPercent: 101, duration: 1.08, ease: "boxlab" }, 0.16)
        .to(panels[0], { xPercent: -101, duration: 1.08, ease: "boxlab" }, 0.25)
        .to(panels[3], { xPercent: 101, duration: 1.08, ease: "boxlab" }, 0.25)
        .to(root, { autoAlpha: 0, duration: 0.14, ease: "none" }, 1.1);
    };

    const tick = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;

      if (!exiting) {
        const brake = value > 90 ? 0.55 : 1;
        value = Math.min(value + dt * rate * (turboRef.current ? 3.7 : 1) * brake, 99.6);
        const shown = Math.floor(value);
        setProgress(shown);
        if (value >= 99.4) {
          exiting = true;
          exit();
          return;
        }
      }
      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      timeline?.kill();
      html.classList.remove("preloading");
      if (!html.classList.contains("is-transitioning")) {
        lenisRef.current?.start();
      }
    };
  }, [status]);

  const pressTurbo = (event: ReactPointerEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    setTurboState(true);
  };

  const releaseTurbo = () => {
    setTurboState(false);
  };

  if (status === "hidden") return null;

  const clamped = Math.min(100, Math.max(0, progress));
  const logIndex = Math.min(BOOT_LOG.length - 1, Math.floor((clamped / 100) * BOOT_LOG.length));

  return (
    <div
      ref={rootRef}
      className="preloader"
      data-preloader
      role="dialog"
      aria-modal="true"
      aria-label="Загрузка сайта BoxLab"
      style={status === "checking" ? { visibility: "hidden" } : undefined}
    >
      <div className="preloader__curtains" aria-hidden="true">
        <span className="preloader__panel" data-preloader-panel>
          <i />
        </span>
        <span className="preloader__panel" data-preloader-panel>
          <i />
        </span>
        <span className="preloader__panel preloader__panel--accent" data-preloader-panel>
          <i />
        </span>
        <span className="preloader__panel" data-preloader-panel>
          <i />
        </span>
        <span className="preloader__seam" data-preloader-seam />
      </div>

      <div className="preloader__ui" data-preloader-ui>
        <div className="preloader__top">
          <div className="preloader__brand">
            <BrandMark className="brand__mark" />
            <span className="font-latin text-[1.25rem] font-extrabold tracking-[-0.05em] md:text-[1.6rem]">
              BOXLAB
            </span>
          </div>
          <div className="preloader__meta font-mono">
            <span>BOOT SEQUENCE / 2026</span>
            <span>SPECIMEN 001 — LIQUID CHROME</span>
          </div>
        </div>

        <div className="preloader__center">
          <div className="preloader__counter" aria-live="polite" aria-label={`Загружено ${clamped} процентов`}>
            <span className="preloader__digits font-latin">{padNumber(clamped, 3)}</span>
            <span className="preloader__percent font-mono">%</span>
          </div>
          <div className="preloader__caption">
            <span className="preloader__caption-line" aria-hidden="true" />
            <p className="font-display">Калибруем форму</p>
            <p className="preloader__log font-mono" key={logIndex}>
              {BOOT_LOG[logIndex]}
            </p>
          </div>
        </div>

        <div className="preloader__bottom">
          <div className="preloader__meter" aria-hidden="true">
            <span style={{ transform: `scaleX(${clamped / 100})` }} />
          </div>
          <div className="preloader__controls">
            <p className="preloader__hint font-mono">
              {turbo ? "ТУРБО ×3.7 — ОТПУСТИТЕ, ЧТОБЫ ЗАМЕДЛИТЬСЯ" : "ЗАЖМИТЕ КНОПКУ, ЧТОБЫ УСКОРИТЬ ЗАГРУЗКУ"}
            </p>
            <button
              type="button"
              className={`preloader__turbo font-mono ${turbo ? "is-active" : ""}`}
              onPointerDown={pressTurbo}
              onPointerUp={releaseTurbo}
              onPointerCancel={releaseTurbo}
              onLostPointerCapture={releaseTurbo}
              onKeyDown={(event) => {
                if (event.key === " " || event.key === "Enter") {
                  event.preventDefault();
                  setTurboState(true);
                }
              }}
              onKeyUp={(event) => {
                if (event.key === " " || event.key === "Enter") setTurboState(false);
              }}
              data-cursor-label="УСКОРИТЬ ×3"
            >
              <span className="preloader__turbo-dot" aria-hidden="true" />
              {turbo ? "ТУРБО АКТИВНО" : "УДЕРЖИВАЙТЕ ДЛЯ ТУРБО"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
