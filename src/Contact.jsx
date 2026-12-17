import React, { useState, useEffect } from "react";
import { ArrowUpRight, Phone } from "lucide-react";
import { Button } from "./components/ui/button";
import { Brand, email, maps, phone } from "./Header";
import { choices } from "../shared/types.js";
import { roofing, estimate, formatNumber } from "./estimate";
export function Estimate({ type, choose }) {
  const [draft, setDraft] = useState("");
  const [number, setNumber] = useState("");
  const [length, setLength] = useState("");
  const [width, setWidth] = useState("");
  const [material, setMaterial] = useState("");
  const calculation = estimate(length, width, material);
  useEffect(() => setDraft(""), [type]);
  function mask(value) {
    if (!number && /^[78]$/.test(value)) return "+7 ";
    const digits = value.replace(/\D/g, "").replace(/^[78](?=\d{10}$)/, "");
    const local = (
      value.startsWith("+7") ? value.slice(2).replace(/\D/g, "") : digits
    ).slice(0, 10);
    if (!local) return "";
    return (
      "+7 (" +
      local.slice(0, 3) +
      (local.length > 3 ? ") " + local.slice(3, 6) : "") +
      (local.length > 6 ? "-" + local.slice(6, 8) : "") +
      (local.length > 8 ? "-" + local.slice(8) : "")
    );
  }
  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (data.get("website") || !calculation || !roofing.includes(material))
      return;
    const message = [
      "Здравствуйте! Хочу рассчитать навес.",
      "Имя: " + data.get("name").trim(),
      "Телефон: " + number,
      "Тип навеса: " + type,
      "Размеры: " + length + " × " + width + " м",
      "Площадь по габаритам: " + formatNumber(calculation.area) + " м²",
      "Кровля: " + material,
      calculation.total === null
        ? "Прошу рассчитать стоимость."
        : "Предварительная стоимость: " +
          formatNumber(calculation.total) +
          " ₽",
      ...(calculation.total === null
        ? []
        : [
            "Ставка: " + formatNumber(calculation.rate) + " ₽/м²",
            "Включено: " + calculation.includes,
            "Итоговая стоимость уточняется после согласования проекта.",
          ]),
    ].join("\n");
    const url = "https://t.me/Navesof?text=" + encodeURIComponent(message);
    setDraft(url);
    window.open(url, "_blank", "noopener,noreferrer");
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
          Заполните форму — откроется чат @Navesof в Telegram с текстом заявки.
          Нажмите «Отправить» в чате, чтобы передать её компании.
        </p>
      </div>
      <form
        onSubmit={submit}
        onChange={() => {
          setDraft("");
        }}
      >
        <label className="trap" aria-hidden="true">
          Сайт
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
        <label>
          Имя
          <input
            name="name"
            autoComplete="given-name"
            maxLength={80}
            placeholder="Ваше имя"
            required
          />
        </label>
        <label>
          Телефон
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            value={number}
            placeholder="+7 (999) 123-45-67"
            pattern={String.raw`\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}`}
            onChange={(e) => setNumber(mask(e.target.value))}
            required
          />
        </label>
        <label>
          Тип навеса
          <select
            name="type"
            value={type}
            onChange={(e) => choose(e.target.value)}
            required
          >
            <option value="" disabled>
              Выберите конструкцию
            </option>
            {choices.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <fieldset className="dimensions">
          <legend>Размеры навеса</legend>
          <label>
            Длина, м
            <input
              name="length"
              type="number"
              inputMode="decimal"
              min="0.5"
              max="100"
              step="0.1"
              value={length}
              onChange={(e) => setLength(e.target.value)}
              placeholder="Например, 6"
              required
            />
          </label>
          <label>
            Ширина, м
            <input
              name="width"
              type="number"
              inputMode="decimal"
              min="0.5"
              max="100"
              step="0.1"
              value={width}
              onChange={(e) => setWidth(e.target.value)}
              placeholder="Например, 4"
              required
            />
          </label>
        </fieldset>
        <label>
          Материал кровли
          <select
            name="roofing"
            value={material}
            onChange={(e) => setMaterial(e.target.value)}
            required
          >
            <option value="" disabled>
              Выберите кровлю
            </option>
            {roofing.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <div className="estimate-result" aria-live="polite">
          <h3>Предварительный расчёт</h3>
          {!calculation ? (
            <p>Введите длину и ширину — от 0,5 до 100 м.</p>
          ) : (
            <>
              <p>
                Площадь по габаритам:{" "}
                <strong>{formatNumber(calculation.area)} м²</strong>
              </p>
              {calculation.total === null ? (
                <p>
                  Стоимость рассчитает компания по выбранным размерам и кровле.
                </p>
              ) : (
                <>
                  <p>
                    {formatNumber(calculation.area)} м² ×{" "}
                    {formatNumber(calculation.rate)} ₽/м²
                  </p>
                  <p className="estimate-price">
                    Ориентировочно {formatNumber(calculation.total)} ₽
                  </p>
                  <p>Включено: {calculation.includes}</p>
                  <small>
                    Итоговая стоимость уточняется после согласования проекта.
                  </small>
                </>
              )}
            </>
          )}
        </div>
        <label className="consent">
          <input name="consent" type="checkbox" required />
          <span>
            Я соглашаюсь на обработку персональных данных в соответствии с{" "}
            <a href="/privacy.html" target="_blank" rel="noopener">
              политикой обработки данных
            </a>
            .
          </span>
        </label>
        <Button type="submit">
          Открыть Telegram <ArrowUpRight size={18} />
        </Button>
        <small role="status">
          {draft ? (
            <>
              Текст заявки подготовлен. Отправьте его в чате Telegram. Если чат
              не открылся,{" "}
              <a href={draft} target="_blank" rel="noopener noreferrer">
                откройте его по ссылке
              </a>
              .
            </>
          ) : (
            "Заявка будет отправлена после вашего подтверждения в Telegram."
          )}
        </small>
        <noscript>
          <a href="https://t.me/Navesof">Написать @Navesof в Telegram</a>
        </noscript>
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
          Шоссейная ул., 18Б
          <a href={maps}>
            Построить маршрут <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </address>
        <div>
          <a href={phone}>+7 (495) 749-70-18</a>
          <a
            href="https://t.me/Navesof"
            target="_blank"
            rel="noopener noreferrer"
          >
            Telegram @Navesof <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a href={"mailto:" + email}>{email}</a>
          <a href="https://www.navesof.ru/">
            www.navesof.ru <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
