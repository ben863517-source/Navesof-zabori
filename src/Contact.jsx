import React from "react";
import { ArrowUpRight, Phone } from "lucide-react";
import { Button } from "./components/ui/button";
import { Brand, email, maps, phone } from "./Header";
import { types } from "./Catalog";
export function Estimate({ type, choose }) {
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
          Выберите тип навеса. В письме можно добавить размеры площадки и
          фотографию участка.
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
            pattern={String.raw`(?=(?:[^0-9]*[0-9]){7,})[0-9+\(\) .\-]+`}
            maxLength="25"
            required
          />
        </label>
        <label>
          Тип навеса
          <select
            name="Тип навеса"
            value={type}
            onChange={(e) => choose(e.target.value)}
            required
          >
            <option value="" disabled>
              Выберите конструкцию
            </option>
            {[...types, "Нужна консультация"].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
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
export function Call() {
  return (
    <section className="call wrap">
      <h2>Обсудим ваш участок?</h2>
      <Button asChild>
        <a href={phone}>
          <Phone size={18} />
          +7 (495) 749-70-18
        </a>
      </Button>
    </section>
  );
}
export function Footer() {
  return (
    <footer id="contacts">
      <div className="wrap foot">
        <div>
          <Brand />
          <small>Дизайн сайта — @Ars_Novikovvv</small>
        </div>
        <address>
          Московская область, посёлок Северный,
          <br />
          Шоссейная ул., 18Б<a href={maps}>Построить маршрут ↗</a>
        </address>
        <div>
          <a href={phone}>+7 (495) 749-70-18</a>
          <a href={"mailto:" + email}>{email}</a>
          <a href="https://www.navesof.ru/">www.navesof.ru ↗</a>
        </div>
      </div>
    </footer>
  );
}
