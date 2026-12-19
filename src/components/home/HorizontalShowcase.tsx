"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { PROJECTS } from "@/data/projects";
import { ProjectPoster } from "@/components/posters/ProjectPoster";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";

const CARD_WIDTHS = ["28vw", "56vw", "46vw", "54vw", "45vw", "50vw"];
const CARD_OFFSETS = ["0vh", "-1.4vh", "1.6vh", "-1vh", "1.8vh", "-1.2vh"];

export function HorizontalShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!section || !track || !viewport) return;

    let alive = true;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const pin = pinRef.current;
      if (!pin) return;

      const media = gsap.utils.toArray<HTMLElement>(".showcase-card__media", track);
      const quickSkew = gsap.quickTo(media, "skewX", { duration: 0.55, ease: "power3" });
      const setBar = barRef.current ? gsap.quickSetter(barRef.current, "scaleX") : null;

      const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
      const tween = gsap.to(track, { x: () => -distance(), ease: "none" });

      const st = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${distance()}`,
        pin,
        anticipatePin: 1,
        scrub: 0.7,
        invalidateOnRefresh: true,
        animation: tween,
        onUpdate: (self) => {
          setBar?.(self.progress);
        },
        onRefresh: (self) => {
          setBar?.(self.progress);
        },
      });

      const applySkew = () => {
        const velocity = st.getVelocity();
        quickSkew(gsap.utils.clamp(-7, 7, velocity / -320));
      };
      gsap.ticker.add(applySkew);

      ScrollTrigger.refresh();
      if (document.fonts?.ready) {
        document.fonts.ready.then(() => {
          if (alive) ScrollTrigger.refresh();
        });
      }

      return () => {
        gsap.ticker.remove(applySkew);
        st.kill();
        tween.kill();
        gsap.set(track, { clearProps: "transform" });
        gsap.set(media, { clearProps: "transform" });
        setBar?.(0);
      };
    });

    mm.add("(max-width: 1023px)", () => {
      const bar = barRef.current;
      if (!bar || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const onScroll = () => {
        const max = viewport.scrollWidth - viewport.clientWidth;
        const p = max > 0 ? Math.min(1, Math.max(0, viewport.scrollLeft / max)) : 0;
        bar.style.transform = `scaleX(${p})`;
      };
      viewport.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      return () => viewport.removeEventListener("scroll", onScroll);
    });

    return () => {
      alive = false;
      mm.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} id="showcase" className="showcase" aria-labelledby="showcase-title">
      <div ref={pinRef} className="showcase__pin">
        <div className="showcase__head container-x">
          <div>
            <p className="kicker">
              <span className="kicker__dot" aria-hidden="true" />
              02 / 04 — Шоукейс
            </p>
            <h2 id="showcase-title" className="showcase__title font-display">
              Пять кейсов. <span className="text-outline">Пять разных правил.</span>
            </h2>
          </div>
          <TransitionLink href="/work" className="link-more" data-cursor-label="В АРХИВ">
            <span className="font-mono">Весь архив</span>
            <ArrowUpRight width={18} height={18} />
          </TransitionLink>
        </div>

        <div ref={viewportRef} className="showcase__viewport">
          <div ref={trackRef} className="showcase__track">
            <article className="showcase-card showcase-card--intro" style={{ "--w": CARD_WIDTHS[0] } as CSSProperties}>
              <div className="showcase-intro">
                <p className="showcase-intro__kicker font-mono">2025 — 2026 / 05 КЕЙСОВ</p>
                <p className="showcase-intro__lead font-display">
                  Каждый кейс — отдельный мир{" "}
                  <span className="text-outline">со своими правилами.</span>
                </p>
                <ol className="showcase-intro__list">
                  {PROJECTS.map((project) => (
                    <li key={project.slug}>
                      <span className="font-mono">{project.index}</span>
                      <span className="showcase-intro__name font-latin">{project.title}</span>
                      <span className="font-mono">{project.year}</span>
                    </li>
                  ))}
                </ol>
                <p className="showcase-intro__hint font-mono">
                  <ArrowRight width={16} height={16} />
                  Скролл двигает ленту вбок
                </p>
              </div>
            </article>

            {PROJECTS.map((project, index) => (
              <article
                key={project.slug}
                className="showcase-card"
                style={
                  {
                    "--w": CARD_WIDTHS[index + 1],
                    "--dy": CARD_OFFSETS[index + 1],
                    "--pa": project.accent,
                  } as CSSProperties
                }
              >
                <TransitionLink
                  href={`/work/${project.slug}`}
                  className="showcase-card__hit"
                  data-cursor-label={`КЕЙС ${project.index}`}
                >
                  <div className="showcase-card__media">
                    <ProjectPoster project={project} variant="cover" />
                    <span className="showcase-card__index font-latin" aria-hidden="true">
                      {project.index}
                    </span>
                    <span className="showcase-card__open font-mono" aria-hidden="true">
                      Открыть кейс
                      <ArrowUpRight width={16} height={16} />
                    </span>
                  </div>
                  <div className="showcase-card__info">
                    <div className="showcase-card__heading">
                      <h3 className="showcase-card__name font-latin">{project.title}</h3>
                      <p className="showcase-card__desc">{project.descriptor}</p>
                    </div>
                    <ul className="showcase-card__tags font-mono" aria-label="Теги кейса">
                      {project.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                </TransitionLink>
              </article>
            ))}

            <article className="showcase-card showcase-card--outro" style={{ "--w": "28vw" } as CSSProperties}>
              <TransitionLink href="/work" className="showcase-outro" data-cursor-label="ВЕСЬ АРХИВ">
                <span className="showcase-outro__no font-mono">05 + 01</span>
                <span className="showcase-outro__title font-display">
                  Хотите
                  <br />
                  увидеть
                  <br />
                  всё?
                </span>
                <span className="showcase-outro__arrow" aria-hidden="true">
                  <ArrowUpRight width={30} height={30} />
                </span>
                <span className="showcase-outro__note font-mono">АРХИВ / ФИЛЬТРЫ / ПРОЦЕСС</span>
              </TransitionLink>
            </article>
          </div>
        </div>

        <div className="showcase__foot container-x">
          <span className="font-mono">Листайте вниз — лента едет влево</span>
          <span className="showcase__progress" aria-hidden="true">
            <span ref={barRef} />
          </span>
          <span className="font-mono">05 кейсов / 2025—2026</span>
        </div>
      </div>
    </section>
  );
}
