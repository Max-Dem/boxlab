"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import type { Project } from "@/data/projects";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { ProjectPoster } from "@/components/posters/ProjectPoster";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { GridGuides } from "@/components/layout/GridGuides";
import { BeforeAfter } from "./BeforeAfter";
import { ArrowLeft, ArrowUpRight } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

interface CaseStudyProps {
  project: Project;
  nextProject: Project;
}

export function CaseStudy({ project, nextProject }: CaseStudyProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const cyrillic = /[А-Яа-яЁё]/.test(project.title);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let alive = true;
    let raf = 0;

    const ctx = gsap.context(() => {
      if (!reducedMotion) {
        const title = root.querySelector<HTMLElement>("[data-case-title]");
        const fades = gsap.utils.toArray<HTMLElement>("[data-case-fade]", root);

        const tl = gsap.timeline({ delay: 0.28 });
        if (title) {
          tl.fromTo(title, { yPercent: 116 }, { yPercent: 0, duration: 1.12, ease: "boxlab" }, 0);
        }
        tl.fromTo(
          fades,
          { y: 28, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.82, stagger: 0.065, ease: "power3.out" },
          0.16,
        );

        gsap.fromTo(
          ".case-cover__parallax",
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: ".case-cover",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );

        gsap.utils.toArray<HTMLElement>(".case-reveal", root).forEach((el) => {
          gsap.from(el, {
            y: 54,
            autoAlpha: 0,
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 86%", once: true },
          });
        });
      }

      raf = window.requestAnimationFrame(() => ScrollTrigger.refresh());
      document.fonts?.ready.then(() => {
        if (alive) ScrollTrigger.refresh();
      });
    }, root);

    return () => {
      alive = false;
      window.cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, [project.slug, reducedMotion]);

  const sectionStyle = {
    "--pa": project.accent,
    "--pa2": project.accent2,
    "--p-ink": project.ink,
    "--p-paper": project.paper,
  } as CSSProperties;

  return (
    <div ref={rootRef} className="case" style={sectionStyle}>
      <article className="case-hero" aria-labelledby="case-title">
        <GridGuides />
        <div className="container-x">
          <nav className="case-crumbs font-mono" aria-label="Хлебные крошки">
            <TransitionLink href="/work" className="case-crumbs__back" data-cursor-label="АРХИВ">
              <ArrowLeft width={15} height={15} />
              Архив
            </TransitionLink>
            <span aria-hidden="true">/</span>
            <span>
              {project.index} — {project.client}
            </span>
          </nav>

          <header className="case-hero__head">
            <p className="case-hero__kicker font-mono" data-case-fade>
              {project.index} / {project.coverKicker}
            </p>
            <h1 id="case-title" className={cn("case-hero__title", cyrillic ? "font-display" : "font-latin")}>
              <span className="case-hero__title-mask">
                <span className="case-hero__title-inner" data-case-title>
                  {project.title}
                </span>
              </span>
            </h1>
            <div className="case-hero__sub">
              <p className="case-hero__descriptor font-display" data-case-fade>
                {project.descriptor}
              </p>
              <dl className="case-hero__meta font-mono" data-case-fade>
                <div>
                  <dt>Клиент</dt>
                  <dd>{project.client}</dd>
                </div>
                <div>
                  <dt>Год</dt>
                  <dd>{project.year}</dd>
                </div>
                <div>
                  <dt>Срок</dt>
                  <dd>{project.duration}</dd>
                </div>
                <div>
                  <dt>Роль</dt>
                  <dd>{project.tags.join(" / ")}</dd>
                </div>
              </dl>
            </div>
          </header>

          <figure className="case-cover" data-case-fade>
            <div className="case-cover__frame">
              <div className="case-cover__parallax">
                <ProjectPoster project={project} variant="cover" />
              </div>
            </div>
            <figcaption className="case-cover__caption font-mono">
              <span>FIG. 01 — {project.latinTitle} / KEY VISUAL</span>
              <span>{project.year}</span>
            </figcaption>
          </figure>
        </div>
      </article>

      <section className="case-section case-context" aria-label="Контекст проекта">
        <div className="container-x case-grid">
          <div className="case-label">
            <span className="font-mono">01 / Контекст</span>
            <span className="case-label__line" aria-hidden="true" />
          </div>
          <div className="case-context__body case-reveal">
            <p className="case-lead font-display">{project.summary}</p>
            <div className="case-context__cols">
              <p className="case-context__text">{project.intro}</p>
              <ul className="case-scope font-mono" aria-label="Состав работ">
                {project.scope.map((item, index) => (
                  <li key={item}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="case-section case-story" aria-label="Задача и решение">
        <div className="container-x">
          <article className="case-chapter case-reveal">
            <div className="case-chapter__intro">
              <span className="case-label-text font-mono">02 / Задача</span>
              <h2 className="case-chapter__title font-display">{project.challengeTitle}</h2>
            </div>
            <div className="case-chapter__body">
              <p className="case-chapter__text">{project.challengeText}</p>
              <ul className="case-points">
                {project.challengePoints.map((point, index) => (
                  <li key={point}>
                    <span className="font-mono">{String(index + 1).padStart(2, "0")}</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <article className="case-chapter case-chapter--solution case-reveal">
            <div className="case-chapter__intro">
              <span className="case-label-text font-mono">03 / Решение</span>
              <h2 className="case-chapter__title font-display">{project.solutionTitle}</h2>
            </div>
            <div className="case-chapter__body">
              <p className="case-chapter__text">{project.solutionText}</p>
              <ul className="case-points case-points--solution">
                {project.solutionPoints.map((point, index) => (
                  <li key={point}>
                    <span className="font-mono">{String(index + 1).padStart(2, "0")}</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section className="case-section case-metrics" aria-label="Ключевые цифры концепта">
        <div className="container-x">
          <div className="case-label">
            <span className="font-mono">04 / Цифры</span>
            <span className="case-label__line" aria-hidden="true" />
            <span className="case-label__note font-mono">целевые ориентиры концепта</span>
          </div>
          <div className="case-metrics__grid">
            {project.metrics.map((metric, index) => (
              <div key={metric.label} className="case-metric case-reveal" style={{ "--i": index } as CSSProperties}>
                <span className="case-metric__value font-display">{metric.value}</span>
                <span className="case-metric__label">{metric.label}</span>
                <span className="case-metric__note font-mono">{metric.note}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="case-section case-ba" aria-label="Сравнение до и после">
        <div className="container-x">
          <div className="case-section__head case-reveal">
            <span className="case-label-text font-mono">05 / До и после</span>
            <h2 className="case-section__title font-display">
              Что изменилось <span className="text-outline">на самом деле</span>
            </h2>
          </div>
          <div className="case-reveal">
            <BeforeAfter project={project} />
          </div>
        </div>
      </section>

      <section className="case-section case-gallery" aria-label="Галерея фрагментов">
        <div className="container-x">
          <div className="case-section__head case-reveal">
            <span className="case-label-text font-mono">06 / Галерея</span>
            <h2 className="case-section__title font-display">
              Фрагменты <span className="text-outline">системы</span>
            </h2>
          </div>
          <div className="case-gallery__grid">
            {project.gallery.map((item) => (
              <figure
                key={item.no}
                className={cn("case-gallery__item case-reveal", item.wide && "is-wide")}
              >
                <div className="case-gallery__media">
                  <ProjectPoster project={project} variant={item.variant} meta={false} />
                </div>
                <figcaption className="case-gallery__cap">
                  <span className="case-gallery__no font-mono">{item.no}</span>
                  <div>
                    <h3 className="case-gallery__title font-display">{item.title}</h3>
                    <p className="case-gallery__text">{item.caption}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="case-closing" aria-label="Итог кейса">
        <div className="container-x">
          <p className="case-closing__text font-display case-reveal">{project.closing}</p>
          <p className="case-footnote font-mono">
            Кейс — концепт вымышленной студии BoxLab. Клиент, сценарий и метрики придуманы для
            демонстрации подхода; цифры отмечены как целевые ориентиры, а не реальные результаты.
          </p>
        </div>
      </section>

      <TransitionLink
        href={`/work/${nextProject.slug}`}
        className="case-next"
        style={{ "--na": nextProject.accent } as CSSProperties}
        data-cursor-label="СЛЕДУЮЩИЙ"
      >
        <div className="case-next__poster" aria-hidden="true">
          <ProjectPoster project={nextProject} variant="cover" meta={false} />
        </div>
        <div className="container-x case-next__inner">
          <div className="case-next__top font-mono">
            <span>07 / Следующий кейс</span>
            <span>
              {nextProject.index} — {nextProject.year}
            </span>
          </div>
          <div className="case-next__main">
            <div>
              <p className="case-next__desc">{nextProject.descriptor}</p>
              <h2 className={cn("case-next__title", /[А-Яа-яЁё]/.test(nextProject.title) ? "font-display" : "font-latin")}>
                {nextProject.title}
              </h2>
            </div>
            <span className="case-next__circle" aria-hidden="true">
              <ArrowUpRight width={38} height={38} />
            </span>
          </div>
          <div className="case-next__foot font-mono">
            <span>Смотреть кейс</span>
            <span>Переход без перезагрузки — сцена продолжает жить</span>
          </div>
        </div>
      </TransitionLink>
    </div>
  );
}
