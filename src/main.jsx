import { ArrowUpRight } from "lucide-react";
import React, { useState, useEffect } from "react";
import { ViteReactSSG } from "vite-react-ssg/single-page";
import "@fontsource-variable/manrope";
import "@fontsource/golos-text/400.css";
import "./style.css";
import "./sections.css";
import Header, { maps } from "./Header";
import Hero from "./Hero";
import { Trust, Catalog, Work } from "./Catalog";
import Projects from "./Projects";
import { Estimate, Call, Footer } from "./Contact";

function Benefits() {
  return (
    <section className="wrap section benefits">
      <h2>Кровля и сроки</h2>
      <div>
        <strong>4 материала</strong>
        <p>Поликарбонат, профлист, металлочерепица и мягкая кровля.</p>
      </div>
      <div>
        <strong>Около 3 недель</strong>
        <p>На производство и монтаж конструкции.</p>
      </div>
    </section>
  );
}
function Reviews() {
  return (
    <section className="wrap section" id="reviews">
      <h2>Отзывы заказчиков</h2>
      <div className="quotes">
        {[
          ["Анна Р.", "После ребят осталась чистота, весь мусор вывезли"],
          [
            "Елена А.",
            "Само изготовление и монтаж навеса прошло без проблем и задержек.",
          ],
        ].map(([name, text]) => (
          <figure key={name}>
            <blockquote>«{text}»</blockquote>
            <figcaption>
              {name} ·{" "}
              <a href={maps}>
                Яндекс Карты <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
function App() {
  const [type, choose] = useState("");
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: no-preference)");
    let clear,
      live = true;
    async function sync() {
      clear?.();
      if (query.matches) {
        const { reveal } = await import("./motion");
        if (live && query.matches) clear = reveal();
      }
    }
    sync();
    query.addEventListener("change", sync);
    return () => {
      live = false;
      clear?.();
      query.removeEventListener("change", sync);
    };
  }, []);
  return (
    <div id="top">
      <Header />
      <main>
        <Hero />
        <Trust />
        <Projects />
        <Catalog choose={choose} />
        <Work />
        <Benefits />
        <Reviews />
        <Estimate type={type} choose={choose} />
        <Call />
      </main>
      <Footer />
    </div>
  );
}
export const createRoot = ViteReactSSG(<App />);
