"use client";

import { useEffect, useMemo, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const PARAGRAPHS = [
  "BoxLab — лаборатория, где дизайн и код не спорят, а лепят одно и то же. Мы верим, что *форма рождается из смысла*: сначала вопрос «зачем», потом эскиз, сетка, шейдер и тайминг.",
  "Нам интересны проекты, которым тесно в готовых шаблонах: музыка, промышленность, архитектура, продукты с характером. Мы не украшаем готовое — мы собираем *систему, в которой каждый элемент работает на идею*.",
  "*Небольшая команда, короткая дистанция, честные сроки.* Мы показываем промежуточные результаты рано, спорим аргументами и оставляем клиенту не картинку, а инструмент, который живёт без нас.",
];

interface Word {
  text: string;
  accent: boolean;
  key: string;
}

function parseParagraph(paragraph: string, paragraphIndex: number): Word[] {
  const words: Word[] = [];
  const pattern = /\*([^*]+)\*|([^\s*]+)/g;
  let match: RegExpExecArray | null;
  let counter = 0;
  while ((match = pattern.exec(paragraph)) !== null) {
    const chunk = match[1] ?? match[2] ?? "";
    const accent = Boolean(match[1]);
    chunk.split(/\s+/).forEach((part) => {
      if (!part) return;
      words.push({ text: part, accent, key: `${paragraphIndex}-${counter}` });
      counter += 1;
    });
  }
  return words;
}

export function Manifesto() {
  const rootRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const paragraphs = useMemo(() => PARAGRAPHS.map((p, i) => parseParagraph(p, i)), []);

  useEffect(() => {
    const root = textRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>(".manifesto__word", root);
      gsap.fromTo(
        words,
        { opacity: 0.16 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.35,
          scrollTrigger: {
            trigger: root,
            start: "top 74%",
            end: "bottom 62%",
            scrub: 0.5,
          },
        },
      );
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section ref={rootRef} className="manifesto" id="manifesto" aria-labelledby="manifesto-title">
      <div className="container-x manifesto__grid">
        <div className="manifesto__side">
          <div className="case-label">
            <span className="font-mono">01 / Манифест</span>
            <span className="case-label__line" aria-hidden="true" />
          </div>
          <h2 id="manifesto-title" className="manifesto__title font-mono">
            Как мы думаем
          </h2>
          <p className="manifesto__coords font-mono">
            Минск, Беларусь
            <br />
            53.9006° N, 27.5590° E
            <br />
            Работаем удалённо
          </p>
          <div className="manifesto__stats font-mono">
            <div>
              <span>03</span>
              <p>дисциплины</p>
            </div>
            <div>
              <span>05</span>
              <p>кейсов в архиве</p>
            </div>
            <div>
              <span>01</span>
              <p>живая сцена</p>
            </div>
          </div>
        </div>

        <div ref={textRef} className="manifesto__text">
          {paragraphs.map((words, index) => (
            <p key={index} className="manifesto__p">
              {words.map((word) => (
                <span key={word.key}>
                  <span className={word.accent ? "manifesto__word manifesto__word--accent" : "manifesto__word"}>
                    {word.text}
                  </span>{" "}
                </span>
              ))}
            </p>
          ))}
          <p className="manifesto__sign font-mono">
            <span aria-hidden="true">✳</span> Команда BoxLab — концепт-студия дизайна и 3D
          </p>
        </div>
      </div>
    </section>
  );
}
