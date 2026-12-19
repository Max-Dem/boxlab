import type { Metadata } from "next";
import { GridGuides } from "@/components/layout/GridGuides";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { ArrowLeft, ArrowUpRight } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Страница не найдена",
};

export default function NotFound() {
  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <GridGuides />
      <div className="container-x not-found__inner">
        <p className="kicker">
          <span className="kicker__dot" aria-hidden="true" />
          Ошибка 404 / Форма потерялась
        </p>
        <div className="not-found__stage">
          <span className="not-found__code font-latin" aria-hidden="true">
            404
          </span>
          <div className="not-found__copy">
            <h1 id="not-found-title" className="not-found__title font-display">
              Такой страницы нет в лаборатории.
            </h1>
            <p className="not-found__text">
              Возможно, ссылка устарела или кейс ещё не собран. Зато экспонат на фоне жив — он
              остаётся на месте, куда бы вы ни перешли.
            </p>
            <div className="not-found__actions">
              <TransitionLink href="/" className="btn btn--primary btn--lg" data-cursor-label="НА ГЛАВНУЮ">
                <ArrowLeft width={18} height={18} />
                На главную
              </TransitionLink>
              <TransitionLink href="/work" className="btn btn--ghost btn--lg">
                Открыть архив
                <ArrowUpRight width={18} height={18} />
              </TransitionLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
