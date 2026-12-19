"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type FocusEvent } from "react";
import { SERVICES, type Service } from "@/data/services";
import { useStage } from "@/components/providers/StageProvider";
import { cn } from "@/lib/utils";
import { GridGuides } from "@/components/layout/GridGuides";
import { ServiceGlyph } from "./ServiceGlyph";
import { ArrowUpRight, Crosshair } from "@/components/ui/Icons";

const PARAM_ROWS: { key: keyof Service["params"]; label: string; max: number }[] = [
  { key: "energy", label: "ЭНЕРГИЯ", max: 1 },
  { key: "noise", label: "ШУМ", max: 1 },
  { key: "twist", label: "СКРУТКА", max: 1.2 },
  { key: "speed", label: "СКОРОСТЬ", max: 1.8 },
];

export function ServicesList() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const { setService } = useStage();

  const activate = useCallback(
    (service: Service | null) => {
      setActiveId(service ? service.id : null);
      setService(service);
    },
    [setService],
  );

  useEffect(() => {
    return () => setService(null);
  }, [setService]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          setActiveId(null);
          setService(null);
        }
      },
      { threshold: 0.06 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [setService]);

  const active = SERVICES.find((service) => service.id === activeId) ?? null;
  const shown = active ?? SERVICES[0];

  const handleListLeave = () => {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      activate(null);
    }
  };

  const handleListBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      if (!listRef.current?.matches(":hover")) activate(null);
    }
  };

  return (
    <section ref={sectionRef} id="services" className="services" aria-labelledby="services-title">
      <GridGuides />
      <div className="container-x services__inner">
        <div className="services__head">
          <div>
            <p className="kicker">
              <span className="kicker__dot" aria-hidden="true" />
              03 / 04 — Практики
            </p>
            <h2 id="services-title" className="services__title font-display">
              Четыре практики.
              <br />
              <span className="text-outline">Один организм.</span>
            </h2>
          </div>
          <p className="services__note">
            <Crosshair width={22} height={22} />
            Наведите курсор или коснитесь практики — сцена справа изменит форму, плотность и скорость
            экспоната.
          </p>
        </div>

        <div className="services__layout">
          <div
            ref={listRef}
            className="services__list"
            onMouseLeave={handleListLeave}
            onBlur={handleListBlur}
          >
            {SERVICES.map((service) => {
              const isActive = activeId === service.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  className={cn("service-row", isActive && "is-active")}
                  style={{ "--sa": service.accent } as CSSProperties}
                  aria-pressed={isActive}
                  aria-label={`${service.no} ${service.title} — ${service.summary}`}
                  onMouseEnter={() => activate(service)}
                  onFocus={() => activate(service)}
                  onClick={() => activate(isActive ? null : service)}
                  data-cursor-label={service.no}
                >
                  <span className="service-row__no font-mono">{service.no}</span>
                  <span className="service-row__main">
                    <span className="service-row__title font-latin">{service.title}</span>
                    <span className="service-row__summary">{service.summary}</span>
                    <span className="service-row__more">
                      <span className="service-row__more-inner">
                        {service.deliverables.map((item) => (
                          <span key={item} className="service-row__chip font-mono">
                            {item}
                          </span>
                        ))}
                      </span>
                    </span>
                  </span>
                  <span className="service-row__arrow" aria-hidden="true">
                    <ArrowUpRight width={22} height={22} />
                  </span>
                </button>
              );
            })}
          </div>

          <aside
            className={cn("service-panel glass", active ? "is-live" : "is-idle")}
            aria-live="polite"
            aria-label="Превью практики и параметры сцены"
          >
            <div key={shown.id} className="service-panel__inner">
              <div className="service-panel__head font-mono">
                <span>
                  PREVIEW / {shown.no} — {shown.title.toUpperCase()}
                </span>
                <span className={cn("service-panel__live", active && "is-on")}>
                  <i aria-hidden="true" />
                  {active ? "К СЦЕНЕ" : "ОЖИДАНИЕ"}
                </span>
              </div>
              <div className="service-panel__glyph">
                <ServiceGlyph preview={shown.preview} accent={shown.accent} accentAlt={SERVICES[(SERVICES.indexOf(shown) + 1) % SERVICES.length].accent} />
              </div>
              <div className="service-panel__body">
                <p className="service-panel__latin font-mono">{shown.latin}</p>
                <p className="service-panel__smoke">{shown.description}</p>
                <ul className="service-panel__deliverables">
                  {shown.deliverables.map((item) => (
                    <li key={item}>
                      <span className="font-mono">+</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <dl className="service-panel__params font-mono">
                  {PARAM_ROWS.map((row) => {
                    const value = shown.params[row.key];
                    return (
                      <div key={row.key}>
                        <dt>{row.label}</dt>
                        <dd>
                          <span style={{ width: `${Math.min(100, (value / row.max) * 100)}%`, background: shown.accent }} />
                        </dd>
                        <span className="service-panel__val">{value.toFixed(2)}</span>
                      </div>
                    );
                  })}
                </dl>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
