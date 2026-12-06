/**
 * Teialoom site kit: scroll animations, one per section (SITE-CONTRACT 6d, "Animations").
 * Like "animate on scroll" elsewhere, kept small: no library, an IntersectionObserver and a
 * few CSS rules.
 *
 * What chooses it:
 *   a section's `animacao` in the page's list ("" or absent = the site's default, "nenhuma"
 *   = none, else an id of ANIMACOES), written by the CMS's Estrutura panel;
 *   the site's default, `forma.animacao` in src/content/aparencia.json (looks.config.js
 *   FORMA.animacao, the Style page's "Animação" choice): <html data-forma-animacao="subir">.
 *
 * How it is drawn (DesignPage.astro, Section.astro):
 *   - each section's root carries data-anim="<its own choice>" (data-anim="" for the
 *     default). Only on a page where something animates, or in a preview build, so a site
 *     that uses none of this builds byte for byte as before;
 *   - one inline <style> (animacoesCss) and <script> (animacoesScript) before the sections.
 *     The script adds `anim-on` to <html> unless the browser has no IntersectionObserver or
 *     the visitor asks for reduced motion; only then is anything hidden. Without JavaScript,
 *     or with reduced motion, every section simply shows;
 *   - the section's children are hidden until the section comes into view, then animate in
 *     once (`anim-visto`). Only opacity and transform move: no layout shift, and the
 *     section's own background stays put. "Deslizar" comes from the left, so nothing sticks
 *     out to the right and no sideways scrollbar appears on a phone;
 *   - preview builds also replay a section when its choice or the site's default changes
 *     (the CMS sets the attributes on the page), and watch sections added later.
 *
 * Plain JS with no imports: the CMS's tests import it.
 */

/** The animations a section may take, in the order the CMS lists them. */
export const ANIMACOES = [
  { id: "aparecer", nome: { pt: "Aparecer", en: "Fade in" }, from: "opacity:0" },
  { id: "subir", nome: { pt: "Subir", en: "Rise" }, from: "opacity:0;transform:translateY(28px)" },
  { id: "deslizar", nome: { pt: "Deslizar", en: "Slide in" }, from: "opacity:0;transform:translateX(-40px)" },
  { id: "ampliar", nome: { pt: "Ampliar", en: "Zoom in" }, from: "opacity:0;transform:scale(.94)" },
];

/** "No animation", for a section on a site whose default animates. */
export const NENHUMA = "nenhuma";
export const ANIMACAO_IDS = ANIMACOES.map((a) => a.id);

const str = (v) => (typeof v === "string" ? v : "");

/** A section's own choice, kept to what exists: "" (the default), "nenhuma" or an id. */
export const ownAnimation = (item) => {
  const v = str(item?.animacao);
  return v === NENHUMA || ANIMACAO_IDS.includes(v) ? v : "";
};

/** The site's default (aparencia.json forma.animacao): an id, or "" for none. */
export const defaultAnimation = (aparencia) => {
  const v = str(aparencia?.forma?.animacao);
  return ANIMACAO_IDS.includes(v) ? v : "";
};

/** What a section is drawn with: an id, or "" for none. */
export const animationOf = (item, aparencia) => {
  const own = ownAnimation(item);
  if (own === NENHUMA) return "";
  return own || defaultAnimation(aparencia);
};

/** Whether anything on a page animates (its drawn sections' items). */
export const pageAnimates = (items, aparencia) => (items || []).some((item) => animationOf(item, aparencia) !== "");

/** Spread on a section's root when the page draws animations: data-anim="<own choice>". */
export const animAttrs = (item, on) => (on ? { "data-anim": ownAnimation(item) } : {});

/** The problem with a section's `animacao`, or null (page.js sectionProblems). */
export const animationProblem = (item, where = "section") => {
  if (item?.animacao === undefined || item.animacao === "") return null;
  return ownAnimation(item) ? null : `${where}.animacao: "${item.animacao}" is not one of ${[NENHUMA, ...ANIMACAO_IDS].join(", ")}`;
};

/** The manifest's part (#cms-page-sections `animations`): what the CMS offers and the default. */
export const animationsManifest = (aparencia) => ({
  options: [{ id: NENHUMA, nome: { pt: "Nenhuma", en: "None" } }, ...ANIMACOES.map((a) => ({ id: a.id, nome: a.nome }))],
  default: defaultAnimation(aparencia),
});

/** The rules: hidden until seen, then the animation, once. */
export const animacoesCss = () => {
  const ease = "var(--ease-out,cubic-bezier(.23,1,.32,1))";
  let out = "";
  for (const a of ANIMACOES) {
    const sel = `:is([data-anim="${a.id}"],html[data-forma-animacao="${a.id}"] [data-anim=""])`;
    out += `html.anim-on ${sel}:not(.anim-visto)>*{opacity:0}`;
    out += `html.anim-on ${sel}.anim-visto>*{animation:teia-anim-${a.id} .8s ${ease} backwards}`;
    out += `@keyframes teia-anim-${a.id}{from{${a.from}}}`;
  }
  // Printing, and a visitor who turns reduced motion on after the page loaded.
  out += "@media print,(prefers-reduced-motion:reduce){html.anim-on [data-anim]>*{opacity:1!important;animation:none!important}}";
  return out;
};

/**
 * The inline script, before the page's sections. `preview`: also replay a section when its
 * data-anim or <html data-forma-animacao> changes, and watch sections added later.
 */
export const animacoesScript = ({ preview = false } = {}) =>
  `(function(){var d=document.documentElement,w=window;`
  + `if(!("IntersectionObserver" in w)||(w.matchMedia&&w.matchMedia("(prefers-reduced-motion: reduce)").matches))return;`
  + `d.classList.add("anim-on");`
  + `var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("anim-visto");io.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px"});`
  + `function watch(s){if(s.__anim)return;s.__anim=1;`
  // A root without a box of its own (display: contents) is never "seen": it just shows.
  + `if(getComputedStyle(s).display==="contents"){s.classList.add("anim-visto");return}io.observe(s)}`
  + `function scan(){var l=document.querySelectorAll("[data-anim]");for(var i=0;i<l.length;i++)watch(l[i])}`
  + (preview
    ? `function replay(s){s.classList.remove("anim-visto");s.__anim=0;watch(s)}`
      + `function go(){scan();new MutationObserver(function(ms){ms.forEach(function(m){`
      + `if(m.type==="attributes"){if(m.target===d){var l=document.querySelectorAll("[data-anim]");for(var i=0;i<l.length;i++)replay(l[i])}else replay(m.target)}`
      + `else scan()})}).observe(d,{subtree:true,childList:true,attributes:true,attributeFilter:["data-anim","data-forma-animacao"]})}`
    : `function go(){scan()}`)
  + `if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go()})();`;
