import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  motion,
  MotionConfig,
  useInView,
  useReducedMotion,
  animate,
} from "framer-motion";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Phone,
  Menu,
  X,
  ShieldCheck,
  Ruler,
  Layers3,
  Timer,
  MapPin,
} from "lucide-react";
import "@fontsource-variable/manrope";
import "@fontsource/golos-text/400.css";
import { MetalLight } from "./MetalLight";
import "./style.css";

const maps = "https://yandex.ru/maps/org/navesof/1267380687";
const phone = "tel:+74957497018";
const navigation = [
  ["types", "Конструкции"],
  ["process", "Этапы"],
  ["projects", "Проекты"],
  ["reviews", "Отзывы"],
  ["contacts", "Контакты"],
];
const img = (id) => "./images/" + id + ".webp";
function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Навесоф — наверх">
      <svg viewBox="0 0 42 36" aria-hidden="true">
        <path
          d="M2 32V16L21 5l19 11v16M9 29V20l12-7 12 7v9M16 26v-3l5-3 5 3v3"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        />
      </svg>
      Навесоф<span>.</span>
    </a>
  );
}
function Header() {
  const [open, set] = useState(false);
  const [active, select] = useState("");
  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) select(e.target.id);
        }),
      { rootMargin: "-10% 0px -55%" },
    );
    document
      .querySelectorAll("main section,footer")
      .forEach((el) => obs.observe(el));
    const esc = (e) => {
      if (e.key === "Escape") set(false);
    };
    window.addEventListener("keydown", esc);
    return () => {
      obs.disconnect();
      window.removeEventListener("keydown", esc);
    };
  }, []);
  return (
    <header>
      <div className="wrap head">
        <Brand />
        <nav className={open ? "open" : ""} aria-label="Основное меню">
          {navigation.map(([id, n]) => (
            <a
              key={id}
              className={active === id ? "active" : ""}
              href={"#" + id}
              onClick={() => set(false)}
            >
              {n}
            </a>
          ))}
        </nav>
        <a className="tel" href={phone}>
          <Phone size={15} /> +7 (495) 749-70-18
        </a>
        <button
          className="menu"
          aria-label="Меню"
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
function Gold({ children, href = "#estimate" }) {
  return (
    <a className="gold" href={href}>
      {children}
      <ArrowUpRight size={18} />
    </a>
  );
}
function Reveal({ children, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.65 }}
    >
      {children}
    </motion.div>
  );
}
function Hero() {
  return (
    <section className="hero" id="top">
      <div className="heroPhoto" />
      <div className="sheen" />
      <MetalLight />
      <div className="wrap heroInner">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <small className="kicker">
            <i /> Металлоконструкции на заказ
          </small>
          <h1>
            Навес как часть
            <br />
            <em>архитектуры</em>
            <br />
            вашего дома
          </h1>
          <p>
            Проектируем, изготавливаем и устанавливаем
            <br className="desktop" /> металлические навесы в Московской
            области.
          </p>
          <div className="actions">
            <Gold>Рассчитать навес</Gold>
            <a className="ghost" href="#projects">
              Смотреть проекты <ArrowDown size={16} />
            </a>
          </div>
        </motion.div>
        <a className="down" href="#types" aria-label="К конструкциям">
          <ArrowDown size={18} />
        </a>
      </div>
    </section>
  );
}
const stats = [
  [Layers3, "17+", "лет опыта"],
  [ShieldCheck, "10 лет", "гарантии"],
  [Timer, "3 недели", "производство и монтаж"],
  [Ruler, "8 конструкций", "проект в Немчиновке"],
];
const types = [
  ["Автомобильные", "Арочные, односкатные и двухскатные", 6],
  ["Приставные", "Навесы у дома и веранды", 9],
  ["С прямой кровлей", "Лаконичная геометрия", 3],
  ["Для барбекю", "Открытые зоны отдыха", null],
  ["Сборно-разборные", "Металлические конструкции", null],
];
function Title({ label, children }) {
  return (
    <>
      <small className="kicker">
        <i />
        {label}
      </small>
      <h2>{children}</h2>
    </>
  );
}
const steps = [
  ["Замер", "Уточняем размеры участка и место установки навеса."],
  ["Проект", "Подбираем форму конструкции и материал кровли."],
  ["Производство", "Изготавливаем элементы металлического каркаса по проекту."],
  ["Монтаж", "Собираем каркас и устанавливаем кровлю на участке."],
];
function Process() {
  const [step, set] = useState(0);
  return (
    <section id="process" className="wrap section">
      <Reveal>
        <Title label="Процесс">От замера до монтажа</Title>
      </Reveal>
      <div className="process">
        <div className="orbit">
          <div className="ring" />
          <div className="core">
            <Layers3 size={32} />
          </div>
          {steps.map(([n], i) => (
            <button
              key={n}
              className={"node n" + i + (i === step ? " chosen" : "")}
              aria-pressed={i === step}
              onClick={() => set(i)}
            >
              {n}
            </button>
          ))}
        </div>
        <div className="step">
          <small>Этап 0{step + 1} / 04</small>
          <h3>{steps[step][0]}</h3>
          <p>{steps[step][1]}</p>
          <button className="ghost" onClick={() => set((step + 1) % 4)}>
            Следующий этап <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}
const projects = [
  [11, "Двухуровневый арочный навес", "Краснознаменск"],
  [18, "Двухскатный навес 7 × 5 м", "Голицыно"],
  [14, "Арочный автомобильный навес", "Куртниково"],
];
function Projects() {
  const [index, set] = useState(0);
  const start = useRef(null);
  const [id, name, place] = projects[index];
  function move(n) {
    set((i) => (i + n + projects.length) % projects.length);
  }
  return (
    <section className="section wrap" id="projects">
      <Title label="Портфолио">Выполненные проекты</Title>
      <div
        className="gallery"
        tabIndex="0"
        aria-label="Галерея проектов"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
        onTouchStart={(e) => (start.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const d = e.changedTouches[0].clientX - start.current;
          if (Math.abs(d) > 45) move(d < 0 ? 1 : -1);
        }}
      >
        <motion.img
          key={id}
          initial={{ opacity: 0.45, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          src={img("object-" + id)}
          alt={name}
        />
        <div className="galleryBar">
          <div aria-live="polite">
            <small>{place}</small>
            <h3>{name}</h3>
          </div>
          <div className="controls">
            <button aria-label="Предыдущий проект" onClick={() => move(-1)}>
              <ArrowLeft />
            </button>
            <button aria-label="Следующий проект" onClick={() => move(1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
function Ticker({ value }) {
  const ref = useRef(null),
    visible = useInView(ref, { once: true }),
    reduce = useReducedMotion();
  useEffect(() => {
    if (!visible || reduce) return;
    const ctrl = animate(0, value, {
      duration: 0.9,
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = Math.round(v);
      },
    });
    return () => ctrl.stop();
  }, [visible, reduce, value]);
  return <span ref={ref}>{value}</span>;
}
function Estimate({ type, setType }) {
  function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = Array.from(f, ([k, v]) => k + ": " + v).join("\n");
    window.location.href =
      "mailto:info@navesof.ru?subject=" +
      encodeURIComponent("Расчёт навеса") +
      "&body=" +
      encodeURIComponent(body);
  }
  return (
    <section className="wrap section" id="estimate">
      <div className="estimate">
        <div>
          <Title label="Индивидуальный расчёт">
            Каким будет
            <br />
            ваш навес?
          </Title>
          <p>Укажите параметры — они войдут в письмо для расчёта стоимости.</p>
        </div>
        <form onSubmit={submit}>
          <label>
            Тип конструкции
            <select
              name="Конструкция"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              {[
                "Пока не знаю",
                ...types.map((t) => t[0]),
                "Веранда для ДОУ",
              ].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label>
            Примерные размеры
            <input name="Размеры" placeholder="Например, 6 × 4 м" />
          </label>
          <label>
            Материал кровли
            <select name="Кровля">
              {[
                "Пока не знаю",
                "Поликарбонат",
                "Металлочерепица",
                "Профлист",
                "Мягкая кровля",
              ].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label>
            Ваш телефон
            <input
              type="tel"
              name="Телефон"
              required
              minLength={7}
              maxLength={22}
              autoComplete="tel"
              placeholder="+7 (___) ___-__-__"
            />
          </label>
          <button className="gold">
            Подготовить письмо <ArrowUpRight size={18} />
          </button>
          <p className="hint">
            Откроется ваша почта. Адрес получателя — info@navesof.ru.
          </p>
        </form>
      </div>
    </section>
  );
}
function App() {
  const [type, setType] = useState("Пока не знаю");
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero />
        <div className="trust">
          <div className="wrap stats">
            {stats.map(([Icon, num, label]) => (
              <div key={label}>
                <Icon />
                <span>
                  <b>{num}</b>
                  <small>{label}</small>
                </span>
              </div>
            ))}
          </div>
        </div>
        <section id="types" className="wrap section">
          <Title label="Каталог конструкций">Типы навесов</Title>
          <div className="bento">
            {types.map(([name, desc, id]) => (
              <a
                href="#estimate"
                onClick={() => setType(name)}
                key={name}
                className={"tile " + (id === null ? "compact" : "")}
                style={
                  id !== null
                    ? {
                        backgroundImage:
                          "linear-gradient(0deg,#101312ed,transparent 90%),url(" +
                          img("design-" + id) +
                          ")",
                      }
                    : {}
                }
              >
                <div>
                  <small>{desc}</small>
                  <h3>{name}</h3>
                </div>
                <ArrowUpRight />
              </a>
            ))}
          </div>
        </section>
        <Process />
        <Projects />
        <section className="wrap section">
          <Title label="Возможности производства">В деталях и цифрах</Title>
          <Reveal className="numbers">
            {[
              [4, "", "варианта кровли"],
              [7, " × 24 м", "размер навеса к дому"],
              [3, " недели", "ориентир производства и монтажа"],
            ].map(([n, s, t]) => (
              <div key={t}>
                <strong>
                  <Ticker value={n} />
                  {s}
                </strong>
                <p>{t}</p>
              </div>
            ))}
          </Reveal>
        </section>
        <section id="reviews" className="wrap section">
          <Title label="Отзывы">Слово заказчикам</Title>
          <a className="rating" href={maps}>
            ★ 5,0 на Яндекс Картах · 98 оценок <ArrowUpRight size={16} />
          </a>
          <div className="quotes">
            {[
              [
                "Анна Рубцова",
                "После ребят осталась чистота, весь мусор вывезли",
              ],
              [
                "Елена Албатова",
                "Само изготовление и монтаж навеса прошло без проблем и задержек.",
              ],
            ].map(([n, q]) => (
              <Reveal key={n}>
                <blockquote>«{q}»</blockquote>
                <small>{n}</small>
              </Reveal>
            ))}
          </div>
        </section>
        <Estimate type={type} setType={setType} />
        <section className="wrap cta">
          <h2>
            Обсудим навес
            <br />
            для вашего участка?
          </h2>
          <Gold href={phone}>Позвонить в Навесоф</Gold>
        </section>
      </main>
      <footer id="contacts">
        <div className="wrap foot">
          <Brand />
          <address>
            <MapPin size={17} />
            Московская область, посёлок Северный,
            <br />
            Шоссейная ул., 18Б<a href={maps}>Построить маршрут ↗</a>
          </address>
          <div>
            <a href={phone}>+7 (495) 749-70-18</a>
            <a href="mailto:info@navesof.ru">info@navesof.ru</a>
            <a href="https://www.navesof.ru/">Сайт компании ↗</a>
          </div>
        </div>
      </footer>
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")).render(<App />);
