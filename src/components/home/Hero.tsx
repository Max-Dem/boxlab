"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { Magnetic } from "@/components/ui/Magnetic";
import { GridGuides } from "@/components/layout/GridGuides";
import { ArrowDown, ArrowUpRight, Crosshair } from "@/components/ui/Icons";

const HEAD_LINES = [
  { text: "ФОРМА,", className: "" },
  { text: "КОТОРУЮ", className: "" },
  { text: "ХОЧЕТСЯ", className: "hero__line--outline" },
  { text: "ТРОГАТЬ", className: "hero__line--accent", dot: true },
];

const HUD_PARAMS = [
  { label: "ENERGY", value: 0.8 },
  { label: "NOISE", value: 0.52 },
  { label: "TWIST", value: 0.36 },
  { label: "SPECULAR", value: 0.91 },
];

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    let alive = true;
    let fallback = 0;

    const done = () => {
      if (alive) setReady(true);
    };

    const alreadyDone =
      window.sessionStorage.getItem("boxlab:preloader-done") === "1" ||
      document.documentElement.dataset.preloader === "done" ||
      reducedMotion;

    if (alreadyDone) {
      const raf = window.requestAnimationFrame(done);
      return () => {
        alive = false;
        window.cancelAnimationFrame(raf);
      };
    }

    window.addEventListener("boxlab:preloader-done", done, { once: true });
    fallback = window.setTimeout(done, 6500);

    return () => {
      alive = false;
      window.removeEventListener("boxlab:preloader-done", done);
      window.clearTimeout(fallback);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!ready) return;
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray<HTMLElement>("[data-hero-line]");
      const fades = gsap.utils.toArray<HTMLElement>("[data-hero-fade]");

      if (reducedMotion) {
        gsap.set(lines, { yPercent: 0, y: 0, rotate: 0 });
        gsap.set(fades, { autoAlpha: 1, y: 0 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "boxlab" } });
      tl.fromTo(
        lines,
        { yPercent: 116, y: 0, rotate: 2.5 },
        { yPercent: 0, y: 0, rotate: 0, duration: 1.18, stagger: 0.085 },
        0.06,
      ).to(
        fades,
        { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.075, ease: "power3.out" },
        0.52,
      );

      gsap.to(".hero__title", {
        yPercent: -12,
        opacity: 0.45,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero__hud", {
        y: -64,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });
    }, root);

    return () => ctx.revert();
  }, [ready, reducedMotion]);

  return (
    <section ref={rootRef} id="hero" className={cn("hero", ready && "is-ready")} aria-labelledby="hero-title">
      <GridGuides />
      <div className="hero__inner container-x">
        <div className="hero__meta" data-hero-fade>
          <p className="kicker">
            <span className="kicker__dot" aria-hidden="true" />
            01 / 04 — Дизайн-лаборатория
          </p>
          <p className="hero__coords font-mono">Минск · 53.9006° N, 27.5590° E</p>
        </div>

        <div className="hero__stage">
          <h1 className="hero__title font-display" id="hero-title">
            {HEAD_LINES.map((line) => (
              <span className="hero__line-mask" key={line.text}>
                <span className={cn("hero__line", line.className)} data-hero-line>
                  {line.text}
                  {line.dot && <span className="hero__accent">.</span>}
                </span>
              </span>
            ))}
          </h1>

          <aside className="hero__hud glass" data-hero-fade aria-label="Параметры 3D-экспоната">
            <div className="hero__hud-top font-mono">
              <span>SPECIMEN 001</span>
              <span className="hero__hud-live">
                <i aria-hidden="true" />
                LIQUID CHROME
              </span>
            </div>
            <div className="hero__hud-core">
              <Crosshair width={28} height={28} />
              <div>
                <p className="hero__hud-name font-latin">Realtime GLSL</p>
                <p className="hero__hud-note font-mono">MOVE POINTER → MUTATE FORM</p>
              </div>
            </div>
            <dl className="hero__hud-params font-mono">
              {HUD_PARAMS.map((param) => (
                <div key={param.label}>
                  <dt>{param.label}</dt>
                  <dd>
                    <span style={{ transform: `scaleX(${param.value})` }} />
                  </dd>
                  <span className="hero__hud-value">{param.value.toFixed(2)}</span>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        <div className="hero__bottom">
          <div className="hero__lead" data-hero-fade>
            <p className="hero__text">
              BoxLab — концепт-студия дизайна и 3D. Проектируем айдентику, WebGL-сцены и motion-системы,
              в которых форма живёт, дышит и отвечает на действие.
            </p>
            <div className="hero__actions">
              <Magnetic strength={0.26}>
                <TransitionLink href="/studio#brief" className="btn btn--primary btn--lg" data-cursor-label="К БРИФУ">
                  Принести бриф
                  <ArrowUpRight width={18} height={18} />
                </TransitionLink>
              </Magnetic>
              <TransitionLink href="/work" className="btn btn--ghost btn--lg" data-cursor-label="В АРХИВ">
                Смотреть работы
                <span className="btn__count font-mono">05</span>
              </TransitionLink>
            </div>
          </div>

          <div className="hero__cue font-mono" data-hero-fade aria-hidden="true">
            <span>ЛИСТАЙТЕ</span>
            <span className="hero__cue-line" />
            <ArrowDown width={16} height={16} />
          </div>
        </div>
      </div>
    </section>
  );
}
