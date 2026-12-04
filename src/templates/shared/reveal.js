// Scroll reveal for a template's own blocks, with the same rules and the same
// [data-reveal] CSS (global.css) as src/scripts/reveal.js: blocks already on screen are
// left alone, siblings stagger, reduced motion turns it off.
export function reveal(selectors) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.dataset.reveal = "shown";
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  const fold = window.innerHeight;
  for (const el of document.querySelectorAll(selectors.join(","))) {
    if (el.dataset.reveal || el.getBoundingClientRect().top < fold) continue;
    const step = Math.min([...el.parentElement.children].indexOf(el), 5);
    el.style.setProperty("--reveal-delay", `${step * 0.06}s`);
    el.dataset.reveal = "hidden";
    observer.observe(el);
  }
}
