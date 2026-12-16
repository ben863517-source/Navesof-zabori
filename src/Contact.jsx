import React, { useState, useRef } from "react";
import { ArrowUpRight, Phone } from "lucide-react";
import { Button } from "./components/ui/button";
import { Brand, email, maps, phone } from "./Header";
import { choices } from "../shared/types.js";
export function Estimate({ type, choose }) {
  const [status, setStatus] = useState("idle");
  const pending = useRef(false);
  const [number, setNumber] = useState("");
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
  async function submit(e) {
    e.preventDefault();
    if (pending.current) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    pending.current = true;
    setStatus("sending");
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          phone: "+" + number.replace(/\D/g, ""),
          type,
          consent: data.has("consent"),
          website: data.get("website"),
        }),
      });
      if (!response.ok || !(await response.json()).ok) throw new Error();
      form.reset();
      setNumber("");
      choose("");
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      pending.current = false;
    }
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
        <p>Оставьте телефон и выберите конструкцию для расчёта.</p>
      </div>
      <form
        method="post"
        action="/api/lead"
        onSubmit={submit}
        onChange={() => {
          if (status !== "sending") setStatus("idle");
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
        <Button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Отправляется…" : "Отправить заявку"}{" "}
          <ArrowUpRight size={18} />
        </Button>
        <small role="status">
          {status === "sent"
            ? "Заявка отправлена."
            : status === "error"
              ? "Не удалось отправить заявку. Повторите попытку или позвоните нам."
              : ""}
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
          Шоссейная ул., 18Б
          <a href={maps}>
            Построить маршрут <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </address>
        <div>
          <a href={phone}>+7 (495) 749-70-18</a>
          <a href={"mailto:" + email}>{email}</a>
          <a href="https://www.navesof.ru/">
            www.navesof.ru <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
