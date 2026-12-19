"use client";

import { useEffect, useState } from "react";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { Magnetic } from "@/components/ui/Magnetic";
import { Marquee } from "@/components/ui/Marquee";
import { ArrowUp, ArrowUpRight } from "@/components/ui/Icons";
import { useLenis } from "@/components/providers/SmoothScrollProvider";
import { formatMinskTime } from "@/lib/utils";

const FOOTER_NAV = [
  { href: "/", label: "Главная" },
  { href: "/work", label: "Работы" },
  { href: "/studio", label: "Студия" },
  { href: "/studio#brief", label: "Бриф" },
];

const FOOTER_SERVICES = [
  "Creative Direction",
  "WebGL & 3D",
  "Motion Systems",
  "Brand Identity",
];

export function Footer() {
  const lenis = useLenis();
  const [time, setTime] = useState("--:--:--");

  useEffect(() => {
    const update = () => setTime(formatMinskTime(new Date()));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  const toTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.2 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="site-footer" id="footer">
      <Marquee
        items={[
          "Открыты к брифам на 2027",
          "Айдентика",
          "WebGL & 3D",
          "Motion-системы",
          "Минск → удалённо",
        ]}
        speed={32}
        separator="✳"
        className="site-footer__marquee"
      />

      <div className="container-x">
        <div className="site-footer__cta">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/45">
            05 / Следующий шаг
          </p>
          <h2 className="site-footer__title font-display">
            Есть форма,
            <br />
            которой <span className="site-footer__title-accent">нужен объём?</span>
          </h2>
          <div className="site-footer__cta-row">
            <Magnetic strength={0.32}>
              <TransitionLink
                href="/studio#brief"
                className="btn btn--primary btn--lg"
                data-cursor-label="К БРИФУ"
              >
                Принести бриф
                <ArrowUpRight width={18} height={18} />
              </TransitionLink>
            </Magnetic>
            <p className="site-footer__cta-note">
              Ответим в течение двух рабочих дней. Расскажите о задаче, сроках и бюджете —
              вернёмся с планом и вопросами.
            </p>
          </div>
        </div>

        <div className="site-footer__grid">
          <div className="site-footer__col">
            <p className="site-footer__label font-mono">Связь</p>
            <a className="site-footer__link" href="mailto:hello@boxlab.studio">
              hello@boxlab.studio
            </a>
            <a className="site-footer__link" href="https://t.me/boxlab_studio" target="_blank" rel="noreferrer">
              Telegram / @boxlab_studio
            </a>
          </div>

          <div className="site-footer__col">
            <p className="site-footer__label font-mono">Навигация</p>
            {FOOTER_NAV.map((item) => (
              <TransitionLink key={item.href} href={item.href} className="site-footer__link">
                {item.label}
              </TransitionLink>
            ))}
          </div>

          <div className="site-footer__col">
            <p className="site-footer__label font-mono">Практика</p>
            {FOOTER_SERVICES.map((item) => (
              <span key={item} className="site-footer__muted">
                {item}
              </span>
            ))}
          </div>

          <div className="site-footer__col">
            <p className="site-footer__label font-mono">Лаборатория</p>
            <span className="site-footer__muted">Минск, Беларусь</span>
            <span className="site-footer__muted">Работаем удалённо</span>
            <span className="site-footer__clock font-mono" aria-label={`Время в Минске: ${time}`}>
              {time} <small>UTC+3</small>
            </span>
          </div>
        </div>

        <div className="site-footer__word" aria-hidden="true">
          <span className="font-latin">BOXLAB</span>
        </div>

        <div className="site-footer__bottom">
          <span>© 2026 BoxLab. Концепт-студия, демонстрационный сайт.</span>
          <span className="site-footer__stack">Next.js · R3F · GLSL · GSAP</span>
          <button type="button" className="site-footer__top" onClick={toTop} data-cursor-label="НАВЕРХ">
            Наверх
            <ArrowUp width={16} height={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
