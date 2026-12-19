import { useId, type CSSProperties } from "react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import type { PosterVariant } from "./helpers";
import { VolnaArt } from "./volna-art";
import { RutaArt } from "./ruta-art";
import { SeverArt } from "./sever-art";
import { MeraArt } from "./mera-art";
import { TishArt } from "./tish-art";

const LIGHT_VARIANTS: Record<string, PosterVariant[]> = {
  ruta: ["c"],
  sever: ["c"],
  mera: ["a", "c"],
  tish: ["b"],
};

const ART: Record<string, typeof VolnaArt> = {
  volna: VolnaArt,
  ruta: RutaArt,
  sever: SeverArt,
  mera: MeraArt,
  tish: TishArt,
};

interface ProjectPosterProps {
  project: Project;
  variant?: PosterVariant;
  className?: string;
  wordmark?: boolean;
  meta?: boolean;
}

export function ProjectPoster({
  project,
  variant = "cover",
  className,
  wordmark = true,
  meta = true,
}: ProjectPosterProps) {
  const rawId = useId();
  const uid = `p${rawId.replace(/[^a-zA-Z0-9]/g, "")}${project.slug}${variant}`;
  const Art = ART[project.slug] ?? VolnaArt;
  const light = (LIGHT_VARIANTS[project.slug] ?? []).includes(variant);
  const cyrillic = /[А-Яа-яЁё]/.test(project.title);

  const style = {
    "--pa": project.accent,
    "--pa2": project.accent2,
    "--p-ink": project.ink,
    "--p-paper": project.paper,
  } as CSSProperties;

  return (
    <div
      className={cn("poster", light && "poster--light", className)}
      style={style}
      data-slug={project.slug}
      data-variant={variant}
      role="img"
      aria-label={`${project.title} — ${project.descriptor}. Постер проекта, вариант ${variant}.`}
    >
      <Art project={project} variant={variant} uid={uid} />
      <span className="poster__vignette" aria-hidden="true" />
      <span className="poster__grain" aria-hidden="true" />
      <span className="poster__scan" aria-hidden="true" />

      <div className="poster__overlay" aria-hidden="true">
        {meta && (
          <div className="poster__top font-mono">
            <span>{project.coverKicker}</span>
            <span>
              {project.year} / {variant === "cover" ? "COVER" : `FRAGMENT ${variant.toUpperCase()}`}
            </span>
          </div>
        )}
        {wordmark && (
          <div className="poster__bottom">
            <span className={cn("poster__word", cyrillic ? "poster__word--cyr font-display" : "font-latin")}>
              {project.title}
            </span>
            <span className="poster__sub font-mono">
              <i style={{ background: project.accent }} />
              {project.descriptor}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
