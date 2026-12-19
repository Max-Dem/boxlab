import type { Project } from "@/data/projects";

export function LegacyBefore({ project }: { project: Project }) {
  const host = `old.${project.slug}.by`;
  return (
    <div className="legacy" aria-hidden="true">
      <div className="legacy__chrome">
        <span className="legacy__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="legacy__url">{host}/index.html</span>
        <span className="legacy__chrome-note">HTTP</span>
      </div>

      <div className="legacy__top">
        <div className="legacy__logo">
          <i>{(project.latinTitle || project.title).slice(0, 1)}</i>
          <span>{project.client}</span>
        </div>
        <div className="legacy__nav">
          <span>Главная</span>
          <span>О компании</span>
          <span>Продукция</span>
          <span>Контакты</span>
        </div>
        <div className="legacy__phone">
          <b>+375 (29) 000-00-00</b>
          <span>Заказать звонок</span>
        </div>
      </div>

      <div className="legacy__banner">
        <div className="legacy__banner-copy">
          <p className="legacy__crumb">Главная → О компании</p>
          <h4>{project.client}: надёжный партнёр с 2011 года</h4>
          <p>
            {project.descriptor}. Полный спектр решений под ключ, гибкие условия и индивидуальный подход к
            каждому клиенту. Оставьте заявку — мы перезвоним в течение 15 минут.
          </p>
          <div className="legacy__cta-row">
            <span className="legacy__btn">Оставить заявку</span>
            <span className="legacy__btn legacy__btn--ghost">Прайс-лист.pdf (14 МБ)</span>
          </div>
        </div>
        <div className="legacy__banner-art">
          <span className="legacy__placeholder">
            <i />
            Фото производства
            <br />
            1200 × 800, 2.4 МБ
          </span>
        </div>
      </div>

      <div className="legacy__cards">
        {["Качество", "Надёжность", "Сервис"].map((title, i) => (
          <div className="legacy__card" key={title}>
            <span className="legacy__card-img">
              <i />
            </span>
            <b>{title}</b>
            <span>
              {i === 0 && "Сертифицированная продукция и контроль на каждом этапе."}
              {i === 1 && "Более 10 лет успешной работы на рынке Беларуси."}
              {i === 2 && "Оперативная доставка и гарантийное обслуживание."}
            </span>
          </div>
        ))}
      </div>

      <div className="legacy__strip">
        <span>© 2014 {project.client}. Все права защищены.</span>
        <span>Сайт работает лучше в Internet Explorer 9</span>
      </div>
    </div>
  );
}
