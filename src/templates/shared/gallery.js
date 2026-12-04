// The gallery of the Editorial and Moderno templates (./Gallery.astro): "Ver mais fotos"
// reveals the collapsed photos, and a click on a photo opens it in a <dialog>. Every
// [data-gallery-root] works on its own (a CMS preview build carries all templates).
for (const root of document.querySelectorAll("[data-gallery-root]")) {
  const gallery = root.querySelector("[data-gallery]");
  const more = root.querySelector("[data-gallery-more]");
  const box = root.querySelector("dialog[data-lightbox]");
  const img = box?.querySelector("[data-lightbox-img]");
  const close = box?.querySelector("[data-lightbox-close]");

  if (gallery && more) {
    more.addEventListener("click", () => {
      gallery.classList.remove("is-collapsed");
      more.setAttribute("aria-expanded", "true");
      more.hidden = true;
    });
  }

  if (gallery && box && img && close && typeof box.showModal === "function") {
    gallery.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-src]");
      if (!btn) return;
      img.src = btn.getAttribute("data-src") ?? "";
      img.alt = btn.getAttribute("data-alt") ?? "";
      box.showModal();
    });
    close.addEventListener("click", () => box.close());
    // closedby="any" closes on a backdrop click; this covers browsers without it.
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      box.addEventListener("click", (e) => {
        if (e.target === box) box.close();
      });
    }
  }
}
