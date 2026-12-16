import React from "react";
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
export default function Projects() {
  return (
    <section className="wrap section" id="projects">
      <h2>Наши проекты</h2>
      <div className="gallery">
        {projects.map((p) => (
          <article key={p.id}>
            <div className="frame">
              <img
                src={"/images/object-" + p.id + ".webp"}
                srcSet={
                  "/images/object-" +
                  p.id +
                  "-480.webp 480w, /images/object-" +
                  p.id +
                  ".webp 800w"
                }
                sizes="(max-width:760px) 90vw, 48vw"
                width="800"
                height="600"
                alt={p.alt}
                loading="lazy"
              />
            </div>
            <h3>{p.name}</h3>
            <p>
              {p.place} · {p.size} · [срок монтажа]
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
