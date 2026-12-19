"use client";

import { useState, type CSSProperties } from "react";
import type { Project } from "@/data/projects";
import { ProjectPoster } from "@/components/posters/ProjectPoster";
import { LegacyBefore } from "@/components/posters/LegacyBefore";
import { ArrowLeft, ArrowRight } from "@/components/ui/Icons";

export function BeforeAfter({ project }: { project: Project }) {
  const [pos, setPos] = useState(52);

  return (
    <div
      className="ba-wrap"
      style={{ "--pa": project.accent, "--pa2": project.accent2 } as CSSProperties}
    >
      <div className="ba">
        <div className="ba__layer ba__layer--before">
          <LegacyBefore project={project} />
        </div>
        <div className="ba__layer ba__layer--after" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
          <ProjectPoster project={project} variant="cover" meta={false} />
        </div>

        <span className="ba__badge ba__badge--before glass font-mono" aria-hidden="true">
          До
        </span>
        <span className="ba__badge ba__badge--after glass font-mono" aria-hidden="true">
          После
        </span>

        <div className="ba__divider" style={{ left: `${pos}%` }} aria-hidden="true">
          <span className="ba__handle">
            <ArrowLeft width={16} height={16} />
            <ArrowRight width={16} height={16} />
          </span>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={pos}
          onChange={(event) => setPos(Number(event.target.value))}
          className="ba__range"
          aria-label={`Сравнение «до и после» для кейса ${project.title}`}
          aria-valuetext={`${pos}%: слева старый сайт, справа новый концепт`}
          data-cursor-label="ТЯНУТЬ"
          data-cursor-mode="drag"
        />
      </div>

      <div className="ba__captions">
        <div className="ba__caption">
          <p className="ba__caption-label font-mono">{project.beforeAfter.beforeLabel}</p>
          <p>{project.beforeAfter.beforeCaption}</p>
        </div>
        <div className="ba__caption ba__caption--after">
          <p className="ba__caption-label font-mono">{project.beforeAfter.afterLabel}</p>
          <p>{project.beforeAfter.afterCaption}</p>
        </div>
      </div>

      <p className="ba__hint font-mono">
        Потяните разделитель или используйте стрелки ← → на клавиатуре
      </p>
    </div>
  );
}
