import { animate, inView } from "framer-motion";
export function reveal() {
  const cleanup = [];
  const items = document.querySelectorAll(
    ".section h2,.tile,.gallery article,.quotes figure,.foot,.benefits div",
  );
  for (const item of items) {
    if (item.getBoundingClientRect().top < innerHeight) continue;
    cleanup.push(
      inView(item, () => {
        const animation = animate(
          item,
          { opacity: [0.2, 1], y: [22, 0] },
          {
            duration: 0.52,
            ease: "easeOut",
            delay: item.matches(".tile")
              ? (Array.from(item.parentNode.children).indexOf(item) % 3) * 0.055
              : 0,
          },
        );
        cleanup.push(() => {
          animation.stop();
          item.style.removeProperty("transform");
          item.style.removeProperty("opacity");
        });
      }),
    );
  }
  for (const el of document.querySelectorAll("[data-count]")) {
    const target = Number(el.textContent);
    cleanup.push(
      inView(el, () => {
        const counter = animate(0, target, {
          type: "spring",
          stiffness: 55,
          damping: 13,
          onUpdate: (n) => (el.textContent = Math.round(n)),
        });
        cleanup.push(() => {
          counter.stop();
          el.textContent = target;
        });
      }),
    );
  }
  return () => cleanup.forEach((fn) => fn());
}
