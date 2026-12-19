import { GridGuides } from "@/components/layout/GridGuides";
import { Crosshair } from "@/components/ui/Icons";
import { Manifesto } from "./Manifesto";
import { LabPlayground } from "./LabPlayground";
import { BriefForm } from "./BriefForm";

const SECTIONS = [
  { href: "#manifesto", no: "01", label: "Манифест" },
  { href: "#lab", no: "02", label: "Playground" },
  { href: "#brief", no: "03", label: "Бриф" },
];

export function StudioPage() {
  return (
    <>
      <section className="studio-hero" aria-labelledby="studio-title">
        <GridGuides />
        <div className="container-x studio-hero__inner">
          <p className="kicker">
            <span className="kicker__dot" aria-hidden="true" />
            Студия / BoxLab / 2026
          </p>

          <div className="studio-hero__row">
            <h1 id="studio-title" className="studio-hero__title font-display">
              Студия,
              <br />
              <span className="text-outline">собранная</span>
              <br />
              вокруг формы<span className="studio-hero__dot">.</span>
            </h1>

            <aside className="studio-hero__aside">
              <p className="studio-hero__lead">
                BoxLab — независимая концепт-студия дизайна и 3D. Мы соединяем арт-дирекшн, шейдеры и
                motion в один организм, чтобы у бренда появлялся характер, который видно с первого
                кадра.
              </p>

              <dl className="studio-hero__facts font-mono">
                <div>
                  <dt>Основана</dt>
                  <dd>2025 / Минск</dd>
                </div>
                <div>
                  <dt>Команда</dt>
                  <dd>3 человека + сеть подрядчиков</dd>
                </div>
                <div>
                  <dt>Фокус</dt>
                  <dd>WebGL, айдентика, motion</dd>
                </div>
                <div>
                  <dt>Статус</dt>
                  <dd>Концепт-портфолио / демо</dd>
                </div>
              </dl>

              <div className="studio-hero__actions">
                <a href="#lab" className="btn btn--primary btn--lg" data-cursor-label="К ЛАБОРАТОРИИ">
                  Открыть лабораторию
                  <Crosshair width={18} height={18} />
                </a>
                <a href="#brief" className="btn btn--ghost btn--lg">
                  Собрать бриф
                </a>
              </div>
            </aside>
          </div>

          <nav className="studio-hero__index font-mono" aria-label="Разделы страницы студии">
            {SECTIONS.map((item) => (
              <a key={item.href} href={item.href} className="studio-hero__index-link">
                <span>{item.no}</span>
                {item.label}
              </a>
            ))}
            <span className="studio-hero__index-note">Листайте — сцена продолжает жить за текстом</span>
          </nav>
        </div>
      </section>

      <Manifesto />
      <LabPlayground />
      <BriefForm />
    </>
  );
}
