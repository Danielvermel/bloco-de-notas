// The mobile menu of the Editorial and Moderno templates. Each [data-menu-toggle] button
// names its panel with aria-controls; while open the panel has [data-open] and <html>
// [data-menu-open]. Escape and a click on a link close it; focus goes back to the button.
for (const toggle of document.querySelectorAll("[data-menu-toggle]")) {
  const panel = document.getElementById(toggle.getAttribute("aria-controls") ?? "");
  if (!panel) continue;
  const set = (open) => {
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    panel.toggleAttribute("data-open", open);
    document.documentElement.toggleAttribute("data-menu-open", open);
  };
  toggle.addEventListener("click", () => set(toggle.getAttribute("aria-expanded") !== "true"));
  panel.addEventListener("click", (e) => {
    if (e.target.closest("a")) set(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      set(false);
      toggle.focus();
    }
  });
  // Back on a wide screen the panel is gone: do not leave the page locked.
  matchMedia("(min-width: 1021px)").addEventListener("change", (m) => m.matches && set(false));
}
