"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { Flip, gsap, ScrollTrigger } from "@/lib/gsap";
import { PROJECTS, PROJECT_FILTERS, type Project, type ProjectFilter } from "@/data/projects";
import { ProjectPoster } from "@/components/posters/ProjectPoster";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { GridGuides } from "@/components/layout/GridGuides";
import { ArrowUpRight, GridIcon, ListIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";
import { WaveCanvas } from "./WaveCanvas";

type ViewMode = "grid" | "list";

const STORAGE_KEY = "boxlab:work-view";
const PREVIEW_W = 172;
const PREVIEW_H = 142;

function matchesFilter(project: Project, filter: ProjectFilter) {
  return filter === "All" || project.tags.includes(filter);
}

export function WorkArchive() {
  const [view, setView] = useState<ViewMode>("grid");
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");
  const [visibleFilter, setVisibleFilter] = useState<ProjectFilter>("All");
  const [hydrated, setHydrated] = useState(false);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [previewSlug, setPreviewSlug] = useState<string | null>(null);

  const gridRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const pendingFlipRef = useRef<ReturnType<typeof Flip.getState> | null>(null);
  const leaveTweenRef = useRef<gsap.core.Tween | null>(null);
  const flipCtxRef = useRef<ReturnType<typeof gsap.context> | null>(null);
  const busyRef = useRef(false);
  const previewInitRef = useRef(false);
  const xToRef = useRef<((value: number) => void) | null>(null);
  const yToRef = useRef<((value: number) => void) | null>(null);

  const visible = useMemo(
    () => PROJECTS.filter((project) => matchesFilter(project, visibleFilter)),
    [visibleFilter],
  );
  const previewProject = useMemo(
    () => PROJECTS.find((project) => project.slug === previewSlug) ?? null,
    [previewSlug],
  );

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { filter?: string; view?: string };
        if (parsed.view === "grid" || parsed.view === "list") setView(parsed.view);
        if (parsed.filter && (PROJECT_FILTERS as string[]).includes(parsed.filter)) {
          const next = parsed.filter as ProjectFilter;
          setActiveFilter(next);
          setVisibleFilter(next);
        }
      }
    } catch {
      /* storage is optional */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ filter: activeFilter, view }));
    } catch {
      /* storage is optional */
    }
  }, [hydrated, activeFilter, view]);

  useEffect(() => {
    const el = previewRef.current;
    if (!el) return;
    xToRef.current = gsap.quickTo(el, "x", { duration: 0.55, ease: "power3" });
    yToRef.current = gsap.quickTo(el, "y", { duration: 0.55, ease: "power3" });
  }, []);

  useEffect(() => {
    return () => {
      leaveTweenRef.current?.kill();
      flipCtxRef.current?.revert();
      busyRef.current = false;
    };
  }, []);

  const applyFilter = useCallback(
    (next: ProjectFilter) => {
      if (next === activeFilter || busyRef.current) return;
      setActiveFilter(next);
      setPreviewSlug(null);
      setHoveredSlug(null);

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced || view !== "grid" || !gridRef.current) {
        setVisibleFilter(next);
        return;
      }

      const grid = gridRef.current;
      const current = PROJECTS.filter((project) => matchesFilter(project, visibleFilter));
      const nextList = PROJECTS.filter((project) => matchesFilter(project, next));
      const staying = current.filter((project) => nextList.includes(project));
      const leaving = current.filter((project) => !nextList.includes(project));
      const staySlugs = new Set(staying.map((project) => project.slug));
      const leaveSlugs = new Set(leaving.map((project) => project.slug));
      const cards = Array.from(grid.querySelectorAll<HTMLElement>(".work-card"));
      const leavingEls = cards.filter((el) => leaveSlugs.has(el.dataset.slug ?? ""));

      busyRef.current = true;

      const commit = () => {
        const stayingEls = Array.from(grid.querySelectorAll<HTMLElement>(".work-card")).filter((el) =>
          staySlugs.has(el.dataset.slug ?? ""),
        );
        pendingFlipRef.current = stayingEls.length ? Flip.getState(stayingEls) : null;
        setVisibleFilter(next);
        window.setTimeout(() => {
          if (!pendingFlipRef.current) busyRef.current = false;
        }, 900);
      };

      if (leavingEls.length === 0) {
        commit();
        return;
      }

      leaveTweenRef.current = gsap.to(leavingEls, {
        autoAlpha: 0,
        scale: 0.94,
        y: 18,
        duration: 0.28,
        ease: "power2.in",
        stagger: 0.03,
        onComplete: commit,
      });
    },
    [activeFilter, view, visibleFilter],
  );

  useLayoutEffect(() => {
    const state = pendingFlipRef.current;
    if (!state) return;
    pendingFlipRef.current = null;

    const grid = gridRef.current;
    if (!grid) {
      busyRef.current = false;
      return;
    }

    flipCtxRef.current?.revert();
    const ctx = gsap.context(() => {
      Flip.from(state, {
        duration: 0.72,
        ease: "power3.inOut",
        absolute: true,
        nested: true,
        onEnter: (elements) =>
          gsap.fromTo(
            elements,
            { autoAlpha: 0, scale: 0.9, y: 34 },
            {
              autoAlpha: 1,
              scale: 1,
              y: 0,
              duration: 0.62,
              ease: "power3.out",
              stagger: 0.06,
            },
          ),
        onComplete: () => {
          busyRef.current = false;
          ScrollTrigger.refresh();
        },
      });
    }, grid);
    flipCtxRef.current = ctx;

    const safety = window.setTimeout(() => {
      busyRef.current = false;
    }, 1600);

    return () => {
      window.clearTimeout(safety);
    };
  }, [visibleFilter, view]);

  const switchView = (next: ViewMode) => {
    if (next === view || busyRef.current) return;
    setPreviewSlug(null);
    setHoveredSlug(null);
    setView(next);
  };

  const handleGridEnter = (event: ReactPointerEvent<HTMLAnchorElement>, slug: string) => {
    if (event.pointerType !== "touch") setHoveredSlug(slug);
  };

  const handleGridLeave = (slug: string) => {
    setHoveredSlug((current) => (current === slug ? null : current));
  };

  const handleListMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const el = previewRef.current;
    if (!el) return;
    const tx = event.clientX - PREVIEW_W;
    const ty = event.clientY - PREVIEW_H;
    if (!previewInitRef.current) {
      gsap.set(el, { x: tx, y: ty });
      previewInitRef.current = true;
    }
    xToRef.current?.(tx);
    yToRef.current?.(ty);
  };

  return (
    <>
      <section className="work-hero" aria-labelledby="work-title">
        <GridGuides />
        <div className="container-x work-hero__inner">
          <p className="kicker">
            <span className="kicker__dot" aria-hidden="true" />
            02 / Архив
          </p>
          <div className="work-hero__row">
            <h1 id="work-title" className="work-hero__title font-display">
              Архив
              <br />
              <span className="text-outline">форм.</span>
            </h1>
            <div className="work-hero__aside">
              <p>
                Пять концепт-кейсов, собранных с нуля: айдентика, WebGL-сцены и motion-системы. Все
                проекты, клиенты и метрики — демонстрационные, созданы как портфолио вымышленной
                студии.
              </p>
              <dl className="work-hero__stats font-mono">
                <div>
                  <dt>Кейсов</dt>
                  <dd>05</dd>
                </div>
                <div>
                  <dt>Дисциплины</dt>
                  <dd>03</dd>
                </div>
                <div>
                  <dt>Годы</dt>
                  <dd>2025—26</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <div className="work-controls">
        <div className="container-x work-controls__inner">
          <div className="work-filters" role="group" aria-label="Фильтр проектов по дисциплине">
            {PROJECT_FILTERS.map((filter) => {
              const count = PROJECTS.filter((project) => matchesFilter(project, filter)).length;
              return (
                <button
                  key={filter}
                  type="button"
                  className={cn("work-filter", activeFilter === filter && "is-active")}
                  aria-pressed={activeFilter === filter}
                  onClick={() => applyFilter(filter)}
                >
                  {filter === "All" ? "Все" : filter}
                  <span className="work-filter__count font-mono">{String(count).padStart(2, "0")}</span>
                </button>
              );
            })}
          </div>

          <div className="work-controls__right">
            <span className="work-controls__shown font-mono" aria-live="polite">
              Показано {String(visible.length).padStart(2, "0")} / {PROJECTS.length}
            </span>
            <div className="work-views" role="group" aria-label="Вид архива">
              <button
                type="button"
                className={cn("work-view-btn", view === "grid" && "is-active")}
                aria-pressed={view === "grid"}
                onClick={() => switchView("grid")}
              >
                <GridIcon width={16} height={16} />
                <span>Сетка</span>
              </button>
              <button
                type="button"
                className={cn("work-view-btn", view === "list" && "is-active")}
                aria-pressed={view === "list"}
                onClick={() => switchView("list")}
              >
                <ListIcon width={16} height={16} />
                <span>Список</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {view === "grid" ? (
        <section className="work-archive" aria-label="Проекты сеткой">
          <div key="grid" ref={gridRef} className="work-grid container-x work-view">
            {visible.map((project) => (
              <article
                key={project.slug}
                className="work-card"
                data-slug={project.slug}
                style={{ "--pa": project.accent, "--pa2": project.accent2 } as CSSProperties}
              >
                <TransitionLink
                  href={`/work/${project.slug}`}
                  className="work-card__hit"
                  data-cursor-label={`КЕЙС ${project.index}`}
                  onPointerEnter={(event) => handleGridEnter(event, project.slug)}
                  onPointerLeave={() => handleGridLeave(project.slug)}
                >
                  <div className="work-card__media">
                    <ProjectPoster project={project} variant="cover" />
                    {hoveredSlug === project.slug && <WaveCanvas accent={project.accent} className="work-card__wave" />}
                    <span className="work-card__kicker font-mono">{project.coverKicker}</span>
                    <span className="work-card__open font-mono" aria-hidden="true">
                      Открыть кейс
                      <ArrowUpRight width={16} height={16} />
                    </span>
                  </div>
                  <div className="work-card__meta">
                    <span className="work-card__no font-mono">{project.index}</span>
                    <div className="work-card__names">
                      <h2 className="work-card__title font-latin">{project.title}</h2>
                      <p className="work-card__desc">{project.descriptor}</p>
                    </div>
                    <ul className="work-card__tags font-mono" aria-label="Дисциплины">
                      {project.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                    <span className="work-card__arrow" aria-hidden="true">
                      <ArrowUpRight width={20} height={20} />
                    </span>
                  </div>
                </TransitionLink>
              </article>
            ))}
          </div>
        </section>
      ) : (
        <section className="work-archive work-archive--list" aria-label="Проекты списком">
          <div key="list" className="work-list-wrap work-view">
            <div className="work-list__head container-x font-mono" aria-hidden="true">
              <span>№</span>
              <span>Проект</span>
              <span>Дисциплины</span>
              <span>Год</span>
              <span />
            </div>
            <div className="work-list container-x" onPointerMove={handleListMove} onPointerLeave={() => setPreviewSlug(null)}>
              {visible.map((project) => (
                <TransitionLink
                  key={project.slug}
                  href={`/work/${project.slug}`}
                  className="work-row"
                  data-cursor-label="ОТКРЫТЬ"
                  style={{ "--pa": project.accent } as CSSProperties}
                  onPointerEnter={(event) => {
                    if (event.pointerType !== "touch") setPreviewSlug(project.slug);
                  }}
                  onPointerLeave={() => setPreviewSlug(null)}
                >
                  <span className="work-row__no font-mono">{project.index}</span>
                  <span className="work-row__name">
                    <span className="work-row__title font-latin">{project.title}</span>
                    <span className="work-row__desc">{project.descriptor}</span>
                  </span>
                  <span className="work-row__tags font-mono">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </span>
                  <span className="work-row__year font-mono">{project.year}</span>
                  <span className="work-row__arrow" aria-hidden="true">
                    <ArrowUpRight width={22} height={22} />
                  </span>
                </TransitionLink>
              ))}
            </div>
            <p className="work-list__foot container-x font-mono">
              Наведите на строку — появится превью. Клик открывает кейс.
            </p>
          </div>
        </section>
      )}

      <div
        ref={previewRef}
        className={cn("work-preview", previewProject && "is-visible")}
        aria-hidden="true"
      >
        {previewProject && (
          <>
            <ProjectPoster
              key={previewProject.slug}
              project={previewProject}
              variant="b"
              wordmark={false}
              meta={false}
            />
            <div className="work-preview__bar font-mono">
              <span>
                {previewProject.index} / {previewProject.latinTitle}
              </span>
              <span>ОТКРЫТЬ ↗</span>
            </div>
          </>
        )}
      </div>
    </>
  );
}
