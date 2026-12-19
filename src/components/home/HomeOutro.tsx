"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { Marquee } from "@/components/ui/Marquee";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";

const PRINCIPLES = [
  {
    title: "Форма — это аргумент",
    text: "Красота не отделена от задачи. Каждый жест, шейдер и изгиб типографики объясняет, зачем существует продукт и почему он выглядит именно так.",
    tag: "Дизайн / арт-дирекшн",
  },
  {
    title: "Код — часть ремесла",
    text: "Не отдаём макет «в разработку». Сцена, сетка и тайминги растут из одного эскиза, а результат проверяется на живых устройствах, а не в презентации.",
    tag: "WebGL / фронтенд",
  },
  {
    title: "Движение — часть айдентики",
    text: "У каждого бренда свой ритм. Мы фиксируем его в кривых, задержках и правилах, чтобы он узнавался даже в коротком ролике или сторис.",
    tag: "Motion / системы",
  },
];

export function HomeOutro() {
  const rootRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".outro__reveal").forEach((el) => {
        gsap.from(el, {
          y: 48,
          autoAlpha: 0,
          duration: 0.95,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        });
      });
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section ref={rootRef} id="approach" className="outro" aria-labelledby="outro-title">
      <Marquee
        items={["Форма следует за смыслом", "Шейдеры вместо картинок", "Движение как язык бренда", "Сделано в Минске — работает везде"]}
        speed={26}
        separator="✳"
        className="outro__marquee"
      />

      <div className="container-x">
        <div className="outro__head">
          <div>
            <p className="kicker">
              <span className="kicker__dot" aria-hidden="true" />
              04 / 04 — Подход
            </p>
            <h2 id="outro-title" className="outro__title font-display">
              Сначала форма.
              <br />
              Потом <span className="text-outline">код.</span>
            </h2>
          </div>
          <p className="outro__lead">
            BoxLab — небольшая лаборатория на пересечении графического дизайна и графики реального
            времени. Мы берём идею, лепим из неё форму и только потом пишем шейдеры, чтобы форма
            двигалась так, как задумано.
          </p>
        </div>

        <div className="outro__principles">
          {PRINCIPLES.map((item, index) => (
            <article key={item.title} className="outro__row outro__reveal">
              <span className="outro__no font-mono">0{index + 1}</span>
              <h3 className="outro__row-title font-display">{item.title}</h3>
              <p className="outro__row-text">{item.text}</p>
              <span className="outro__row-tag font-mono">{item.tag}</span>
            </article>
          ))}
        </div>

        <div className="outro__cta outro__reveal">
          <div className="outro__cta-copy">
            <p className="font-mono">LAB / STUDIO</p>
            <h3 className="font-display">Хотите потрогать процесс?</h3>
            <p>
              В Playground на странице студии живёт тот же экспонат. Крутите ползунки, меняйте палитру и
              смотрите, как шейдер отвечает в реальном времени.
            </p>
          </div>
          <div className="outro__cta-actions">
            <TransitionLink href="/studio#lab" className="btn btn--ghost btn--lg" data-cursor-label="PLAYGROUND">
              Открыть Playground
              <ArrowUpRight width={18} height={18} />
            </TransitionLink>
            <TransitionLink href="/studio" className="btn btn--primary btn--lg" data-cursor-label="О СТУДИИ">
              О студии
              <ArrowRight width={18} height={18} />
            </TransitionLink>
          </div>
        </div>
      </div>
    </section>
  );
}
