/* Teialoom site kit (G4, Dec 2026): the gallery's slideshow and carousel controls, inlined
   once per page by GaleriaApresentacao.astro, GaleriaCarrossel.astro and blocks/Historia.astro (imported with
   ?raw). No library; safe to run twice.

   A [data-gs] root holds a sideways scroll-snap strip that works without this (swipe,
   trackpad, keyboard). This shows its controls: previous and next, and for the slideshow
   (data-gs="slides") a dot per photo ("3 / 12" on a phone, by CSS); the carousel
   (data-gs="strip") moves a page at a time and greys its buttons at either end. With
   data-gs-auto (live builds only) the slideshow moves every 5 seconds, pauses while pointed
   at or focused or off screen, has a pause button, stops when the visitor takes over, and
   never moves for a visitor who asked for reduced motion. Runs in preview builds too (the
   buttons are not the editor's); there data-gs-auto is never set. */
(function () {
  function teiaWords() {
    var lang = (document.documentElement.getAttribute("lang") || "pt").slice(0, 2).toLowerCase();
    var W = {
      pt: { close: "Fechar", prev: "Fotografia anterior", next: "Fotografia seguinte", of: "de", photo: "Fotografia", open: "Ver fotografia", pause: "Parar", play: "Continuar", slides: "apresentação", prevStep: "Marco anterior", nextStep: "Marco seguinte" },
      en: { close: "Close", prev: "Previous photo", next: "Next photo", of: "of", photo: "Photo", open: "View photo", pause: "Pause", play: "Play", slides: "slideshow", prevStep: "Previous milestone", nextStep: "Next milestone" },
      es: { close: "Cerrar", prev: "Foto anterior", next: "Foto siguiente", of: "de", photo: "Foto", open: "Ver foto", pause: "Pausar", play: "Continuar", slides: "presentación", prevStep: "Hito anterior", nextStep: "Hito siguiente" },
      fr: { close: "Fermer", prev: "Photo précédente", next: "Photo suivante", of: "sur", photo: "Photo", open: "Voir la photo", pause: "Pause", play: "Lecture", slides: "diaporama", prevStep: "Étape précédente", nextStep: "Étape suivante" },
    };
    return W[lang] || W.pt;
  }
  if (window.__teiaGs) return;
  window.__teiaGs = 1;
  var T = teiaWords();
  var reduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false, addEventListener: function () {} };
  var DELAY = 5000;
  var init = function (root) {
    if (root.__gs) return;
    root.__gs = 1;
    var strip = root.getAttribute("data-gs") === "strip";
    var track = root.querySelector(".k-gs-track");
    var list = root.querySelector(".k-gs-list");
    var controls = root.querySelector(".k-gs-controls");
    if (!track || !list || !controls) return;
    var prev = controls.querySelector(".k-gs-prev");
    var next = controls.querySelector(".k-gs-next");
    var dots = controls.querySelector(".k-gs-dots");
    var count = controls.querySelector(".k-gs-count");
    var pauseB = controls.querySelector(".k-gs-pause");
    // data-gs-what="marco": a timeline (blocks/Historia.astro), whose buttons move by milestone.
    var steps = root.getAttribute("data-gs-what") === "marco";
    if (prev) prev.setAttribute("aria-label", steps ? T.prevStep : T.prev);
    if (next) next.setAttribute("aria-label", steps ? T.nextStep : T.next);
    if (!strip) track.setAttribute("aria-roledescription", T.slides);
    var slides = function () { return Array.prototype.slice.call(list.children).filter(function (el) { return !el.hidden; }); };
    var behavior = function () { return reduce.matches ? "auto" : "smooth"; };
    var current = function () {
      var s = slides(), x = track.scrollLeft, best = 0, d = Infinity;
      for (var i = 0; i < s.length; i++) {
        var dd = Math.abs(s[i].offsetLeft - x);
        if (dd < d) { d = dd; best = i; }
      }
      return best;
    };
    var go = function (i) {
      var s = slides();
      if (!s.length) return;
      i = ((i % s.length) + s.length) % s.length;
      track.scrollTo({ left: s[i].offsetLeft, behavior: behavior() });
    };
    var page = function (dir) {
      var max = track.scrollWidth - track.clientWidth;
      var x = track.scrollLeft;
      if (dir > 0 && x >= max - 2) return;
      if (dir < 0 && x <= 2) return;
      // The next card that is not yet wholly in view, so a page never skips one.
      var s = slides(), target = dir > 0 ? max : 0;
      if (dir > 0) {
        for (var i = 0; i < s.length; i++) if (s[i].offsetLeft + s[i].offsetWidth > x + track.clientWidth + 2) { target = s[i].offsetLeft; break; }
      } else {
        for (var j = s.length - 1; j >= 0; j--) if (s[j].offsetLeft < x - 2) { target = Math.max(0, s[j].offsetLeft + s[j].offsetWidth - track.clientWidth); break; }
      }
      track.scrollTo({ left: target, behavior: behavior() });
    };
    var drawn = -1;
    var drawDots = function (n) {
      if (!dots || drawn === n) return;
      drawn = n;
      dots.innerHTML = "";
      for (var i = 0; i < n; i++) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "k-gs-dot";
        b.setAttribute("aria-label", T.photo + " " + (i + 1) + " " + T.of + " " + n);
        b.addEventListener("click", (function (k) { return function () { takeOver(); go(k); }; })(i));
        dots.appendChild(b);
      }
    };
    var update = function () {
      var s = slides(), n = s.length, i = current();
      controls.classList.toggle("is-single", n < 2);
      if (strip) {
        var max = track.scrollWidth - track.clientWidth;
        if (prev) prev.disabled = track.scrollLeft <= 2;
        if (next) next.disabled = track.scrollLeft >= max - 2;
        controls.classList.toggle("is-single", max <= 2);
      } else {
        drawDots(n);
        if (dots) for (var k = 0; k < dots.children.length; k++) {
          if (k === i) dots.children[k].setAttribute("aria-current", "true");
          else dots.children[k].removeAttribute("aria-current");
        }
        if (count) count.textContent = n > 1 ? (i + 1) + " / " + n : "";
      }
    };
    var ticking = false;
    track.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { ticking = false; update(); });
    }, { passive: true });
    if (window.ResizeObserver) new ResizeObserver(update).observe(track);
    else window.addEventListener("resize", update);

    // Autoplay (slideshow only, live builds only, never with reduced motion).
    var auto = !strip && root.hasAttribute("data-gs-auto");
    var paused = false, hover = false, focused = false, seen = true, timer = null;
    var drawPause = function () {
      if (!pauseB) return;
      pauseB.hidden = !auto || reduce.matches;
      pauseB.setAttribute("aria-label", paused ? T.play : T.pause);
      pauseB.classList.toggle("is-paused", paused);
    };
    var takeOver = function () {
      if (!auto || paused) return;
      paused = true;
      drawPause();
    };
    if (prev) prev.addEventListener("click", function () { takeOver(); if (strip) page(-1); else go(current() - 1); });
    if (next) next.addEventListener("click", function () { takeOver(); if (strip) page(1); else go(current() + 1); });
    if (auto) {
      root.addEventListener("mouseenter", function () { hover = true; });
      root.addEventListener("mouseleave", function () { hover = false; });
      root.addEventListener("focusin", function () { focused = true; });
      root.addEventListener("focusout", function (e) { if (!root.contains(e.relatedTarget)) focused = false; });
      track.addEventListener("pointerdown", takeOver);
      track.addEventListener("keydown", takeOver);
      track.addEventListener("wheel", function (e) { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) takeOver(); }, { passive: true });
      if (pauseB) pauseB.addEventListener("click", function () { paused = !paused; drawPause(); });
      if (window.IntersectionObserver) new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; }, { threshold: 0.5 }).observe(track);
      timer = setInterval(function () {
        if (reduce.matches || paused || hover || focused || !seen || document.hidden) return;
        go(current() + 1);
      }, DELAY);
      if (reduce.addEventListener) reduce.addEventListener("change", drawPause);
    }
    drawPause();
    void timer;
    root.classList.add("is-js");
    controls.hidden = false;
    update();
  };
  var all = function () {
    var roots = document.querySelectorAll("[data-gs]");
    for (var i = 0; i < roots.length; i++) init(roots[i]);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", all);
  else all();
})();
