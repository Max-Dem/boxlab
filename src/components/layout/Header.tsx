"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { usePathname } from "next/navigation";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { useLenis } from "@/components/providers/SmoothScrollProvider";
import { ArrowUpRight, BrandMark, CloseIcon, MenuIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/work", label: "Работы", no: "02" },
  { href: "/studio", label: "Студия", no: "03" },
];

const MENU_LINKS = [
  { href: "/", label: "Главная", no: "01", note: "Экспонат и шоукейс" },
  { href: "/work", label: "Работы", no: "02", note: "Пять кейсов в архиве" },
  { href: "/studio", label: "Студия", no: "03", note: "Манифест и Playground" },
  { href: "/studio#brief", label: "Бриф", no: "04", note: "Рассказать о задаче" },
];

export function Header() {
  const pathname = usePathname();
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  lenisRef.current = lenis;

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
      setScrolled(window.scrollY > 28);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const root = document.documentElement;
    root.classList.add("menu-open");
    lenisRef.current?.stop();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      root.classList.remove("menu-open");
      if (!root.classList.contains("is-transitioning")) {
        lenisRef.current?.start();
      }
    };
  }, [menuOpen]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className={cn("site-header", scrolled && "is-scrolled", menuOpen && "is-menu-open")}>
        <div className="site-header__inner">
          <TransitionLink
            href="/"
            className="brand"
            aria-label="BoxLab — на главную"
            data-cursor-label="НА ГЛАВНУЮ"
            onNavigate={closeMenu}
          >
            <BrandMark className="brand__mark" />
            <span className="brand__word font-latin">BOXLAB</span>
            <span className="brand__sub font-mono">design × 3D lab</span>
          </TransitionLink>

          <nav className="site-nav" aria-label="Основная навигация">
            <TransitionLink
              href="/"
              className={cn("site-nav__link", isActive("/") && "is-active")}
              aria-current={isActive("/") ? "page" : undefined}
            >
              <span className="site-nav__no">01</span>
              Главная
            </TransitionLink>
            {NAV_LINKS.map((link) => (
              <TransitionLink
                key={link.href}
                href={link.href}
                className={cn("site-nav__link", isActive(link.href) && "is-active")}
                aria-current={isActive(link.href) ? "page" : undefined}
              >
                <span className="site-nav__no">{link.no}</span>
                {link.label}
              </TransitionLink>
            ))}
          </nav>

          <div className="site-header__actions">
            <TransitionLink
              href="/studio#brief"
              className="header-cta"
              data-cursor-label="К БРИФУ"
              onNavigate={closeMenu}
            >
              <span className="header-cta__dot" aria-hidden="true" />
              Обсудить проект
              <ArrowUpRight width={15} height={15} />
            </TransitionLink>

            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <CloseIcon width={20} height={20} /> : <MenuIcon width={20} height={20} />}
              <span className="font-mono">{menuOpen ? "ЗАКРЫТЬ" : "МЕНЮ"}</span>
            </button>
          </div>
        </div>
        <div className="site-header__progress" aria-hidden="true">
          <span ref={progressRef} />
        </div>
      </header>

      <div
        id="mobile-menu"
        className={cn("mobile-menu", menuOpen && "is-open")}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="mobile-menu__grid" aria-hidden="true" />
        <div className="mobile-menu__inner">
          <p className="mobile-menu__kicker font-mono">INDEX / 2026 — NAVIGATION</p>
          <nav className="mobile-menu__nav" aria-label="Мобильная навигация">
            {MENU_LINKS.map((link, index) => (
              <TransitionLink
                key={link.href}
                href={link.href}
                className={cn("mobile-menu__link", isActive(link.href) && link.href !== "/studio#brief" && "is-active")}
                onNavigate={closeMenu}
                style={{ "--i": index } as CSSProperties}
              >
                <span className="mobile-menu__no font-mono">{link.no}</span>
                <span className="mobile-menu__label font-display">{link.label}</span>
                <span className="mobile-menu__note font-mono">{link.note}</span>
                <ArrowUpRight width={22} height={22} />
              </TransitionLink>
            ))}
          </nav>

          <div className="mobile-menu__footer">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/45">Почта</p>
              <a href="mailto:hello@boxlab.studio" className="mobile-menu__contact">
                hello@boxlab.studio
              </a>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/45">Статус</p>
              <p className="mobile-menu__status">
                <span aria-hidden="true" /> Открыты к брифам на 2027
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
