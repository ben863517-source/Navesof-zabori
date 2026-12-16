import React from "react";
import { ViteReactSSG } from "vite-react-ssg/single-page";
import { ArrowDownRight, ArrowUpRight, Phone } from "lucide-react";
import "@fontsource-variable/manrope";
import { Button } from "./components/ui/button";
import "./style.css";

const phone = "tel:+74957497018";
const email = "info@navesof.ru";
const maps = "https://yandex.ru/maps/org/navesof/1267380687";
const projects = [
  {
    id: 18,
    name: "Двухскатный навес",
    place: "Голицыно",
    size: "7 × 5 м",
    alt: "Два ската кровли и стальные фермы над площадкой в Голицыно",
  },
  {
    id: 11,
    name: "Двухуровневый арочный навес",
    place: "Краснознаменск",
    size: "[размер]",
    alt: "Каркас навеса на двух уровнях у кирпичного дома в Краснознаменске",
  },
  {
    id: 14,
    name: "Навес для автомобиля",
    place: "Куртниково",
    size: "[размер]",
    alt: "Арочная кровля на стальных опорах перед домом в Куртникове",
  },
];
function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Навесоф — наверх">
      <span aria-hidden="true" className="brandmark" />
      Навесоф
    </a>
  );
}
function Header() {
  return (
    <header className="wrap mast">
      <Brand />
      <nav aria-label="Разделы сайта">
        <a href="#projects">Проекты</a>
        <a href="#work">Как работаем</a>
        <a href="#contacts">Контакты</a>
      </nav>
      <a className="phone" href={phone}>
        <Phone size={16} />
        +7 (495) 749-70-18
      </a>
    </header>
  );
}
function Photo({ project, hero = false }) {
  return (
    <img
      src={"/images/object-" + project.id + ".webp"}
      srcSet={
        "/images/object-" +
        project.id +
        "-480.webp 480w, /images/object-" +
        project.id +
        ".webp 800w"
      }
      sizes={
        hero
          ? "(min-width: 780px) 52vw, 100vw"
          : "(min-width: 780px) 45vw, 92vw"
      }
      width="800"
      height="600"
      alt={project.alt}
      loading={hero ? "eager" : "lazy"}
      fetchPriority={hero ? "high" : undefined}
    />
  );
}
function Hero() {
  return (
    <section className="hero">
      <div className="intro">
        <p className="overline">Московская область</p>
        <h1>
          Металлические навесы
          <br />
          под ключ<span>.</span>
        </h1>
        <p className="lead">
          От проекта до установки — около трёх недель. Рассчитаем стоимость по
          размерам площадки и выбранной кровле.
        </p>
        <Button asChild>
          <a href="#estimate">
            Рассчитать стоимость <ArrowUpRight size={19} />
          </a>
        </Button>
      </div>
      <figure className="cover">
        <Photo project={projects[0]} hero />
        <figcaption>
          <span>Голицыно</span>
          <span>Двухскатный · 7 × 5 м</span>
        </figcaption>
      </figure>
    </section>
  );
}
function Projects() {
  return (
    <section className="wrap section" id="projects">
      <div className="section-title">
        <h2>Построенные навесы</h2>
        <ArrowDownRight aria-hidden="true" />
      </div>
      <div className="projects">
        {projects.map((p) => (
          <article key={p.id}>
            <Photo project={p} />
            <p className="overline">{p.place}</p>
            <h3>{p.name}</h3>
            <dl>
              {[
                ["Размер", p.size],
                ["Монтаж", "[срок монтажа]"],
                ["Стоимость", "[цена]"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}
const steps = [
  [
    "Замер",
    "Уточняем размеры площадки и место для опор. Выезд — [районы выезда]. Стоимость замера — [условия замера].",
  ],
  [
    "Проект и смета",
    "Согласуем форму, покрытие и сечение каркаса. Толщина металла — [толщина металла]. Расчёт за [срок расчёта].",
  ],
  [
    "Производство",
    "Изготавливаем каркас по согласованному проекту. Порядок оплаты — [условия оплаты].",
  ],
  [
    "Монтаж",
    "Устанавливаем опоры, собираем каркас и крепим кровлю. Гарантия — 10 лет.",
  ],
];
function Work() {
  return (
    <section id="work" className="work">
      <div className="wrap split">
        <div>
          <p className="overline">От замера до установки</p>
          <h2>Как работаем</h2>
          <p>
            Для машины, веранды или зоны барбекю. Делаем арочные, односкатные,
            двухскатные, приставные и сборно-разборные конструкции.
          </p>
          <p>
            Более 17 лет изготавливаем навесы по индивидуальным проектам. Кровля
            — поликарбонат, профлист, металлочерепица или мягкая кровля.
          </p>
        </div>
        <ol>
          {steps.map(([title, text], i) => (
            <li key={title}>
              <span aria-hidden="true">0{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
function Estimate() {
  function compose(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = Array.from(f, ([k, v]) => k + ": " + v).join("\n");
    window.location.href =
      "mailto:" +
      email +
      "?subject=" +
      encodeURIComponent("Расчёт навеса") +
      "&body=" +
      encodeURIComponent(body);
  }
  return (
    <section className="wrap section split" id="estimate">
      <div>
        <p className="overline">Заявка на расчёт</p>
        <h2>
          Сколько стоит
          <br />
          ваш навес?
        </h2>
        <p>
          Укажите размеры, населённый пункт и назначение навеса. Если материал
          уже выбран, добавьте его в описание.
        </p>
      </div>
      <form
        action={"mailto:" + email}
        method="post"
        encType="text/plain"
        onSubmit={compose}
      >
        <label>
          Имя
          <input name="Имя" autoComplete="given-name" required />
        </label>
        <label>
          Телефон
          <input
            type="tel"
            name="Телефон"
            autoComplete="tel"
            minLength="7"
            maxLength="25"
            required
          />
        </label>
        <label>
          Что нужно
          <textarea
            name="Задача"
            rows="3"
            required
            placeholder="Например, навес для двух машин, 6 × 5 м"
          />
        </label>
        <Button type="submit">
          Подготовить письмо <ArrowUpRight size={18} />
        </Button>
        <small>
          Откроется ваша почта с заявкой для {email}. Отправьте письмо, чтобы
          запросить расчёт.
        </small>
      </form>
    </section>
  );
}
function Footer() {
  return (
    <>
      <footer id="contacts">
        <div className="wrap footer">
          <div>
            <Brand />
            <p>Дизайн сайта — @Ars_Novikovvv</p>
          </div>
          <address>
            Московская область, посёлок Северный,
            <br />
            Шоссейная ул., 18Б
            <br />
            <a href={maps}>Маршрут и отзывы ↗</a>
          </address>
          <div>
            <a href={phone}>+7 (495) 749-70-18</a>
            <a href={"mailto:" + email}>{email}</a>
          </div>
        </div>
      </footer>
      <aside className="dock" aria-label="Связаться с компанией">
        <Button asChild variant="outline">
          <a href={phone}>Позвонить</a>
        </Button>
        <Button asChild>
          <a href="#estimate">Рассчитать стоимость</a>
        </Button>
      </aside>
    </>
  );
}
function App() {
  return (
    <div id="top">
      <a className="skip" href="#main">
        К содержанию
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Projects />
        <Work />
        <section className="wrap review">
          <h2>После монтажа</h2>
          <blockquote>
            «После ребят осталась чистота, весь мусор вывезли»
          </blockquote>
          <a href={maps}>Анна Рубцова · отзыв на Яндекс Картах ↗</a>
        </section>
        <Estimate />
      </main>
      <Footer />
    </div>
  );
}
export const createRoot = ViteReactSSG(<App />);
