/* Teialoom site kit (G4, Dec 2026): the gallery lightbox, inlined once per live page by
   components/sections/LightboxLink.astro (imported with ?raw, so it reaches the page as
   written). No library; safe to run twice.

   Every gallery photo is a link to the photo itself (so without JavaScript it still opens,
   full size). This opens it in a <dialog> instead: the large photo (loaded only then, the
   next and previous ones after it), its description, "3 de 12", previous and next
   (buttons, arrow keys, swipe), Esc or the close button or a click beside the photo to
   close, and the focus back on the photo it ends on. The photos of one section (the nearest
   [data-lb-group], else the <section>) are one set. Never in preview builds: there a click
   on a photo is the visual editor's. The words follow <html lang> (pt, en, es, fr). */
(function () {
  function teiaWords() {
    var lang = (document.documentElement.getAttribute("lang") || "pt").slice(0, 2).toLowerCase();
    var W = {
      pt: { close: "Fechar", prev: "Fotografia anterior", next: "Fotografia seguinte", of: "de", photo: "Fotografia", open: "Ver fotografia", pause: "Parar", play: "Continuar", slides: "apresentação" },
      en: { close: "Close", prev: "Previous photo", next: "Next photo", of: "of", photo: "Photo", open: "View photo", pause: "Pause", play: "Play", slides: "slideshow" },
      es: { close: "Cerrar", prev: "Foto anterior", next: "Foto siguiente", of: "de", photo: "Foto", open: "Ver foto", pause: "Pausar", play: "Continuar", slides: "presentación" },
      fr: { close: "Fermer", prev: "Photo précédente", next: "Photo suivante", of: "sur", photo: "Photo", open: "Voir la photo", pause: "Pause", play: "Lecture", slides: "diaporama" },
    };
    return W[lang] || W.pt;
  }
  if (window.__teiaLb) return;
  window.__teiaLb = 1;
  var T = teiaWords();
  var reduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  var dlg = null, img, cap, count, prevB, nextB, links = [], index = 0, rootOverflow = "", sx = null, sy = 0;
  var ICON = {
    prev: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    next: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    close: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  };
  var button = function (cls, label, icon) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "teia-lb-btn " + cls;
    b.setAttribute("aria-label", label);
    b.innerHTML = icon;
    return b;
  };
  var visible = function (el) { return !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length); };
  var thumbOf = function (a) { return a.querySelector("img"); };
  var captionOf = function (a) {
    var c = a.getAttribute("data-lb-caption");
    if (c) return c;
    var t = thumbOf(a);
    return (t && t.getAttribute("alt")) || "";
  };
  var build = function () {
    dlg = document.createElement("dialog");
    dlg.className = "teia-lb";
    dlg.setAttribute("aria-label", T.photo);
    var stage = document.createElement("div");
    stage.className = "teia-lb-stage";
    img = document.createElement("img");
    img.className = "teia-lb-img";
    img.decoding = "async";
    img.alt = "";
    var spin = document.createElement("span");
    spin.className = "teia-lb-spin";
    spin.setAttribute("aria-hidden", "true");
    stage.appendChild(img);
    stage.appendChild(spin);
    var bar = document.createElement("div");
    bar.className = "teia-lb-bar";
    cap = document.createElement("p");
    cap.className = "teia-lb-cap";
    cap.setAttribute("aria-hidden", "true");
    count = document.createElement("p");
    count.className = "teia-lb-count";
    count.setAttribute("aria-live", "polite");
    bar.appendChild(cap);
    bar.appendChild(count);
    var closeB = button("teia-lb-close", T.close, ICON.close);
    closeB.autofocus = true;
    prevB = button("teia-lb-prev", T.prev, ICON.prev);
    nextB = button("teia-lb-next", T.next, ICON.next);
    dlg.appendChild(stage);
    dlg.appendChild(bar);
    dlg.appendChild(prevB);
    dlg.appendChild(nextB);
    dlg.appendChild(closeB);
    document.body.appendChild(dlg);

    closeB.addEventListener("click", function () { dlg.close(); });
    prevB.addEventListener("click", function () { show(index - 1); });
    nextB.addEventListener("click", function () { show(index + 1); });
    img.addEventListener("load", function () { dlg.classList.remove("is-loading"); preload(); });
    img.addEventListener("error", function () { dlg.classList.remove("is-loading"); });
    // A click beside the photo (on the dark backdrop, not on the photo or a button) closes.
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg || e.target === stage || e.target === bar) dlg.close();
    });
    dlg.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); show(index - 1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); show(index + 1); }
    });
    // Swipe: a mostly sideways move of 40 px or more. Up and down stay the browser's.
    stage.addEventListener("pointerdown", function (e) { if (e.isPrimary) { sx = e.clientX; sy = e.clientY; } });
    stage.addEventListener("pointercancel", function () { sx = null; });
    stage.addEventListener("pointerup", function (e) {
      if (sx === null) return;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      sx = null;
      if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.2) show(index + (dx < 0 ? 1 : -1));
    });
    dlg.addEventListener("close", function () {
      document.documentElement.style.overflow = rootOverflow;
      img.removeAttribute("src");
      var back = links[index];
      if (back && back.isConnected) back.focus();
    });
  };
  var preload = function () {
    if (links.length < 2) return;
    [index + 1, index - 1].forEach(function (i) {
      var a = links[(i + links.length) % links.length];
      if (a) new Image().src = a.href;
    });
  };
  var show = function (i) {
    var n = links.length;
    if (!n) return;
    index = ((i % n) + n) % n;
    var a = links[index];
    var alt = captionOf(a);
    var thumb = thumbOf(a);
    dlg.classList.add("is-loading");
    if (!reduce.matches) { dlg.classList.remove("is-in"); void dlg.offsetWidth; dlg.classList.add("is-in"); }
    img.removeAttribute("src");
    img.alt = (thumb && thumb.getAttribute("alt")) || alt;
    img.src = a.href;
    if (img.complete && img.naturalWidth) dlg.classList.remove("is-loading");
    cap.textContent = alt;
    cap.hidden = !alt;
    count.textContent = n > 1 ? (index + 1) + " " + T.of + " " + n : "";
    prevB.hidden = nextB.hidden = n < 2;
  };
  var open = function (a) {
    if (!dlg) build();
    var group = a.closest("[data-lb-group]") || a.closest("section") || document;
    links = Array.prototype.slice.call(group.querySelectorAll("a[data-lb]")).filter(visible);
    if (links.indexOf(a) < 0) links = [a];
    rootOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    show(links.indexOf(a));
    if (!dlg.open) dlg.showModal();
  };
  // Labels for a photo link with no description, and the dialog hint for every link.
  var label = function () {
    var all = document.querySelectorAll("a[data-lb]");
    for (var i = 0; i < all.length; i++) {
      all[i].setAttribute("aria-haspopup", "dialog");
      if (!captionOf(all[i]) && !all[i].hasAttribute("aria-label")) all[i].setAttribute("aria-label", T.open);
    }
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", label);
  else label();
  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target && e.target.closest ? e.target.closest("a[data-lb]") : null;
    if (!a || typeof HTMLDialogElement !== "function") return;
    e.preventDefault();
    open(a);
  });
})();
