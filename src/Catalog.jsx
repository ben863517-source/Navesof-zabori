import React, { useState } from "react";
import {
  ArrowUpRight,
  ShieldCheck,
  Factory,
  Layers3,
  Ruler,
  PencilRuler,
  Hammer,
  HardHat,
} from "lucide-react";
const stats = [
  [Factory, "17+ лет", "на рынке"],
  [ShieldCheck, "10 лет", "гарантии"],
  [Layers3, "[число объектов]", "выполнено"],
];
export function Trust() {
  return (
    <section className="trust" aria-label="Опыт и гарантия">
      <div className="wrap facts">
        {stats.map(([Icon, value, label]) => (
          <div key={label}>
            <Icon size={34} strokeWidth={1.4} />
            <div>
              <strong>{value}</strong>
              <p>{label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
const covers = [
  [0, 1024, 656, "Навес для машины с боковым экраном"],
  [1, 1536, 864, "Стальная арка над площадкой"],
  [9, 1200, 900, "Кровля вдоль стены дома"],
];
export const types = [
  "Автомобильный",
  "Арочный",
  "Приставной",
  "Односкатный",
  "Двухскатный",
  "Для барбекю",
  "Веранда",
  "Промышленный",
  "Сборно-разборный",
];
export function Catalog({ choose }) {
  return (
    <section id="types" className="wrap section">
      <h2>Виды навесов</h2>
      <div className="catalog">
        {types.map((name, i) => {
          const photo = covers[i];
          return (
            <a
              key={name}
              href="#estimate"
              onClick={() => choose(name)}
              className={photo ? "tile photo" : "tile"}
            >
              {photo && (
                <img
                  src={"/images/roof-" + photo[0] + ".webp"}
                  loading="lazy"
                  width={photo[1]}
                  height={photo[2]}
                  alt={photo[3]}
                />
              )}
              <span>
                {name}
                <ArrowUpRight size={21} />
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
const steps = [
  ["Замер", "Определяем размеры площадки и места установки опор.", Ruler],
  [
    "Проект",
    "Согласуем форму навеса, материал кровли и расположение опор.",
    PencilRuler,
  ],
  [
    "Производство",
    "Изготавливаем элементы стального каркаса по проекту.",
    Hammer,
  ],
  ["Монтаж", "Устанавливаем опоры, собираем каркас и крепим кровлю.", HardHat],
];
export function Work() {
  const [active, set] = useState(0);
  const Icon = steps[active][2];
  return (
    <section id="work" className="wrap section">
      <h2>Этапы работы</h2>
      <div className="process">
        <div className="orbit">
          <div
            className="rotor"
            style={{ transform: "rotate(" + active * 90 + "deg)" }}
          >
            <b />
          </div>
          <Icon size={62} strokeWidth={1} aria-hidden="true" />
          {steps.map(([name], i) => (
            <button
              key={name}
              aria-label={name}
              aria-pressed={i === active}
              onClick={() => set(i)}
            >
              0{i + 1}
            </button>
          ))}
        </div>
        <ol>
          {steps.map(([name, body], i) => (
            <li key={name}>
              <h3>
                <button aria-pressed={i === active} onClick={() => set(i)}>
                  <span>0{i + 1}</span>
                  {name}
                </button>
              </h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
