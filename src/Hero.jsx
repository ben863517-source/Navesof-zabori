import React, { useState, useRef, useEffect } from "react";
import {
  MapPin,
  ArrowUpRight,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { Button } from "./components/ui/button";
const photos = [
  [6, 1536, 672, "Арочный навес с освещением над автомобилями"],
  [9, 1200, 900, "Приставной навес вдоль кирпичного дома"],
  [1, 1536, 864, "Арочный навес за оградой дома"],
];
export default function Hero() {
  const [index, set] = useState(0);
  const canvas = useRef(null);
  useEffect(() => {
    const el = canvas.current;
    const query = matchMedia(
      "(min-width: 960px) and (prefers-reduced-motion: no-preference)",
    );
    let dispose,
      alive = true;
    async function sync() {
      dispose?.();
      if (query.matches) {
        const { illuminate } = await import("./metal");
        if (alive && query.matches) dispose = illuminate(el);
      }
    }
    sync();
    query.addEventListener("change", sync);
    return () => {
      alive = false;
      dispose?.();
      query.removeEventListener("change", sync);
    };
  }, []);
  const [id, w, h, alt] = photos[index];
  return (
    <section className="hero">
      <picture>
        {id === 6 && (
          <source
            media="(max-width: 760px)"
            srcSet="/images/roof-mobile.webp"
          />
        )}
        <img
          key={id}
          className="scene"
          src={"/images/roof-" + id + ".webp"}
          width={w}
          height={h}
          alt={alt}
          fetchPriority="high"
        />
      </picture>
      <canvas ref={canvas} aria-hidden="true" width="540" height="248" />
      <div className="wrap stage">
        <div className="intro">
          <p className="location">
            <MapPin size={16} />
            Московская область
          </p>
          <h1>
            Металлические
            <br />
            навесы <span>под ключ</span>
          </h1>
          <p className="lead">
            Производство и монтаж — около 3 недель.
            <br />
            Гарантия на навес — 10 лет.
          </p>
          <div className="actions">
            <Button asChild>
              <a href="#estimate">
                Рассчитать стоимость <ArrowUpRight size={19} />
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href="#projects">
                Смотреть проекты <ArrowDown size={17} />
              </a>
            </Button>
          </div>
        </div>
        <div className="slides">
          <span aria-live="polite">
            0{index + 1}
            <span className="sr-only">{alt}</span>
          </span>
          <i>
            <b style={{ transform: "translateX(" + index * 100 + "%)" }} />
          </i>
          03
          <button
            aria-label="Предыдущий снимок"
            onClick={() => set((index + 2) % 3)}
          >
            <ArrowLeft size={19} />
          </button>
          <button
            aria-label="Следующий снимок"
            onClick={() => set((index + 1) % 3)}
          >
            <ArrowRight size={19} />
          </button>
        </div>
      </div>
    </section>
  );
}
