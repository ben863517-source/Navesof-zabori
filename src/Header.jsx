import React, { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "./components/ui/button";
export const phone = "tel:+74957497018";
export const maps = "https://yandex.ru/maps/org/navesof/1267380687";
export const email = "info@navesof.ru";
const links = [
  ["projects", "Проекты"],
  ["types", "Типы навесов"],
  ["work", "Как мы работаем"],
  ["reviews", "Отзывы"],
  ["contacts", "Контакты"],
];
export function Brand() {
  return (
    <a href="#top" className="brand">
      <svg
        aria-hidden="true"
        width="46"
        height="38"
        viewBox="0 0 46 38"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.3"
      >
        <path d="M2 32V16L26 4l18 9v17M10 35V20l16-8 10 5v17M18 31v-7l8-4 3 1.5V29" />
      </svg>
      Навесоф
    </a>
  );
}
export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  useEffect(() => {
    const targets = links.map(([id]) => document.getElementById(id));
    function track() {
      const bottom =
        window.scrollY + innerHeight >=
        document.documentElement.scrollHeight - 4;
      setActive(
        bottom
          ? targets.length - 1
          : targets.findLastIndex(
              (el) => el.getBoundingClientRect().top < innerHeight * 0.38,
            ),
      );
    }
    function escape(e) {
      if (e.key === "Escape") setOpen(false);
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <>
      <header>
        <div className="wrap mast">
          <div onClick={() => setOpen(false)}>
            <Brand />
          </div>
          <nav
            id="navigation"
            className={open ? "open" : ""}
            aria-label="Разделы"
          >
            <i
              style={{
                transform: "translateX(" + Math.max(0, active) * 100 + "%)",
                opacity: active < 0 ? 0 : 1,
              }}
            />
            {links.map(([id, title], i) => (
              <a
                key={id}
                href={"#" + id}
                aria-current={active === i ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                {title}
              </a>
            ))}
          </nav>
          <a className="phone" href={phone}>
            <Phone size={17} />
            +7 (495) 749-70-18
          </a>
          <button
            className="menu"
            aria-label="Меню"
            aria-expanded={open}
            aria-controls="navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <aside className="dock">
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
