/**
 * Teialoom site kit: two options every section of the page model has (SITE-CONTRACT 6d,
 * "Mostrar em" and "Fundo da secção"), written by the CMS's Estrutura panel into hidden
 * fields of the section's item, like `animacao` (./animacoes.js).
 *
 * MOSTRAR EM (`mostrar`): "" (or absent) = computer and phone; "computador" = only on screens
 * wider than PHONE_MAX; "telemovel" = only up to PHONE_MAX (the kit's breakpoint: the header
 * turns into the phone menu there). CSS only: the section is in the HTML for everyone and a
 * media query hides it. In a preview build the section is never hidden: where it would be,
 * it is dimmed and carries --cms-fora, and the CMS's editor labels it, so it can still be
 * edited.
 *
 * FUNDO DA SECÇÃO (`fundo`, an object; absent or tipo "" = the design's background):
 *   { "tipo": "cor", "cor": "escura" }
 *       one of the site's colour schemes (looks.config.js ESQUEMAS: the design's own
 *       tokens, contrast-checked for every look and palette when the site builds). Drawn as
 *       data-esquema on the section, exactly like a scheme chosen on the Style page, so
 *       every rule written for a dark section (cards, links, buttons) applies.
 *   { "tipo": "foto", "imagem": "/img/x.webp", "imagemFoco": "30% 40%", "escurecer": 70 }
 *       a photo of the library across the section, behind a black veil of `escurecer` %
 *       (ESCURECER: at least 60, so white text keeps 4.5:1 even over a white photo), its
 *       focal point respected (the photo library's `<key>Foco`). The text turns light: the
 *       section takes the dark scheme and the overrides in fundosCss.
 *   { "tipo": "video", "video": "/video/x.mp4", "imagem": "/img/poster.webp", ... }
 *       the hero only (VIDEO_KINDS): a short muted loop. `imagem` is the poster and is
 *       required. The video is not in the HTML: a small script (fundoScript) adds a muted,
 *       looping, inline <video> unless the visitor asks for reduced motion or saves data
 *       (Save-Data, 2G), so they, printing and pages without JavaScript get the poster.
 *       Files over VIDEO_MAX_BYTES, or not in public/, are not drawn (./fundos-site.js).
 *
 * Plain JS (only looks.config.js, itself plain): the CMS's tests import it.
 */
import { ESQUEMAS } from "./looks.config.js";

const str = (v) => (typeof v === "string" ? v : "");
const isObj = (v) => Boolean(v) && typeof v === "object" && !Array.isArray(v);

// ---- Mostrar em --------------------------------------------------------------------------

/** The kit's phone breakpoint (Header.astro switches to the phone menu at max-width 900px). */
export const PHONE_MAX = 900;

export const MOSTRAR = [
  { id: "", nome: { pt: "Computador e telemóvel", en: "Computer and phone" } },
  { id: "computador", nome: { pt: "Só no computador", en: "Computer only" } },
  { id: "telemovel", nome: { pt: "Só no telemóvel", en: "Phone only" } },
];
export const MOSTRAR_IDS = ["computador", "telemovel"];

/** A section's own choice: "" (everywhere), "computador" or "telemovel". */
export const ownMostrar = (item) => (MOSTRAR_IDS.includes(str(item?.mostrar)) ? item.mostrar : "");

/** Spread on a section's root: data-mostrar when it is not shown everywhere. */
export const mostrarAttrs = (item) => {
  const v = ownMostrar(item);
  return v ? { "data-mostrar": v } : {};
};

export const mostrarProblem = (item, where = "section") => {
  if (item?.mostrar === undefined || item.mostrar === "") return null;
  return ownMostrar(item) ? null : `${where}.mostrar: "${item.mostrar}" is not one of ${MOSTRAR_IDS.join(", ")}`;
};

/**
 * The rules. Live: hidden by a media query. Preview: dimmed instead, with --cms-fora naming
 * the choice, which the CMS's editor reads to label the section.
 */
export const mostrarCss = ({ preview = false } = {}) => {
  const phone = `(max-width:${PHONE_MAX}px)`;
  const computer = `(min-width:${PHONE_MAX + 1}px)`;
  if (!preview) {
    return `@media ${phone}{[data-mostrar="computador"]{display:none!important}}@media ${computer}{[data-mostrar="telemovel"]{display:none!important}}`;
  }
  const dim = "opacity:.42;filter:saturate(.35);outline:2px dashed rgba(120,120,120,.7);outline-offset:-4px";
  return `@media ${phone}{[data-mostrar="computador"]{--cms-fora:computador;${dim}}}@media ${computer}{[data-mostrar="telemovel"]{--cms-fora:telemovel;${dim}}}`;
};

// ---- Fundo da secção ---------------------------------------------------------------------

export const FUNDO_TIPOS = ["cor", "foto", "video"];
/** The veil over a photo or video, in %: at least 60, so white text stays at 4.5:1 or more. */
export const ESCURECER = [60, 70, 80, 90];
export const ESCURECER_DEFAULT = 70;
export const ESCURECER_NOMES = {
  60: { pt: "Suave", en: "Light" },
  70: { pt: "Média", en: "Medium" },
  80: { pt: "Forte", en: "Strong" },
  90: { pt: "Muito forte", en: "Very strong" },
};
/** The kinds a short video may go behind. */
export const VIDEO_KINDS = ["hero"];
/** A background video's largest size (the file in public/). */
export const VIDEO_MAX_BYTES = 8 * 1024 * 1024;
export const VIDEO_EXT = /\.(mp4|webm)$/i;
/** The scheme a photo or video section takes, so its text turns light (when the site has it). */
export const PHOTO_SCHEME = "escura";

/**
 * The colour schemes that cannot be a section's background in a design (by design id) or in
 * a layout ("<kind>:<layout>", in any design): there the scheme's text would fall under AA,
 * because the design is dark or the layout draws its text over a photo or a dark panel of its
 * own. Found with the stress harness (`node scripts/stress-sections.mjs --fundo <scheme>`,
 * every design on the "todos" page, and one light design on every page for the layouts).
 * The CMS does not offer them there, and a section that has one is drawn on the design's
 * background instead.
 */
export const SCHEMES_NOT_FOR = {
  // Dark designs: a light section keeps their light text.
  pixel: ["clara", "destaque"],
  ribalta: ["clara", "destaque"],
  // The accent (prices, roles, links) falls under 4.5:1 on their soft accent colour.
  bairro: ["destaque"],
  colheita: ["destaque"],
  recreio: ["destaque"],
  tasca: ["destaque"],
  // Heroes drawn dark by the layout itself, with white text.
  "hero:sinal": ["clara", "destaque"],
  "hero:matricula": ["clara", "destaque"],
  "hero:diagonal": ["clara", "destaque"],
  "hero:letreiro": ["clara", "destaque"], "contactos:conversa": ["clara", "destaque"],
};

/** The schemes a section may take as its background, in a design and a layout ("" = any). */
export const schemesFor = (design, esquemas = ESQUEMAS, layoutKey = "") => {
  const not = [...((design && SCHEMES_NOT_FOR[design]) || []), ...((layoutKey && SCHEMES_NOT_FOR[layoutKey]) || [])];
  return Object.keys(esquemas).filter((id) => !not.includes(id));
};
/** The layouts' own exclusions, for the CMS (the manifest's `fundos.notFor`). */
export const layoutExclusions = () => Object.fromEntries(Object.entries(SCHEMES_NOT_FOR).filter(([k]) => k.includes(":")));

/** A site address ("/img/x.webp"), safe inside url('…'): no quotes, brackets or backslashes. */
export const okUrl = (v) => typeof v === "string" && v.length <= 300 && /^\/(?!\/)[^'"()\\<>\u0000-\u001f]+$/.test(v);
const cssUrl = (v) => `url('${v.replace(/ /g, "%20")}')`;

/** A focal point "x% y%" (whole numbers 0-100), else null (the centre). */
export const focusOf = (value) => {
  const m = str(value).trim().match(/^(\d{1,3})% (\d{1,3})%$/);
  if (!m || Number(m[1]) > 100 || Number(m[2]) > 100) return null;
  return `${Number(m[1])}% ${Number(m[2])}%`;
};

const veilOf = (v) => {
  const n = typeof v === "number" ? v : Number(v);
  if (!Number.isFinite(n)) return ESCURECER_DEFAULT;
  return Math.max(ESCURECER[0], Math.min(ESCURECER[ESCURECER.length - 1], Math.round(n)));
};

/**
 * What a section is drawn on, or null for the design's background:
 *   { tipo: "cor", cor } | { tipo: "foto", imagem, foco, escurecer } | { tipo: "video", video, imagem, foco, escurecer }.
 * `videoOk(url)`: whether a video file may be drawn (./fundos-site.js checks it is in public/
 * and small enough); a video that may not, or behind a kind that takes none, is drawn as its
 * poster.
 */
export const fundoOf = (item, { esquemas = ESQUEMAS, videoOk = () => true, design = "", layout = "" } = {}) => {
  const f = item?.fundo;
  if (!isObj(f)) return null;
  if (f.tipo === "cor") {
    const fits = schemesFor(design, esquemas, layout ? `${str(item.tipo)}:${layout}` : "");
    return esquemas[str(f.cor)] && fits.includes(f.cor) ? { tipo: "cor", cor: f.cor } : null;
  }
  if (f.tipo !== "foto" && f.tipo !== "video") return null;
  if (!okUrl(f.imagem)) return null;
  const base = { imagem: f.imagem, foco: focusOf(f.imagemFoco), escurecer: veilOf(f.escurecer) };
  if (f.tipo === "video" && VIDEO_KINDS.includes(item.tipo) && okUrl(f.video) && VIDEO_EXT.test(f.video) && videoOk(f.video)) {
    return { tipo: "video", video: f.video, ...base };
  }
  return { tipo: "foto", ...base };
};

/** Spread on a section's root (after sectionAttrs: a section's own background wins). */
export const fundoAttrs = (item, options = {}) => {
  const esquemas = options.esquemas ?? ESQUEMAS;
  const f = fundoOf(item, options);
  if (!f) return {};
  if (f.tipo === "cor") return { "data-fundo": "cor", "data-esquema": f.cor };
  const style = [
    `--fundo-img:${cssUrl(f.imagem)}`,
    `--fundo-veu:${(f.escurecer / 100).toFixed(2)}`,
    ...(f.foco ? [`--fundo-pos:${f.foco}`] : []),
    ...(f.tipo === "video" ? [`--fundo-video:${cssUrl(f.video)}`] : []),
  ].join(";");
  return { "data-fundo": f.tipo, ...(esquemas[PHOTO_SCHEME] ? { "data-esquema": PHOTO_SCHEME } : {}), style };
};

/** Whether anything on a page has its own background (its drawn sections' items). */
export const pageHasFundo = (items, options = {}) => (items || []).some((item) => fundoOf(item, options) !== null);
/** The colour schemes a page's sections take for their background (to emit their rules). */
export const fundoSchemes = (items, options = {}) => {
  const out = new Set();
  for (const item of items || []) {
    const f = fundoOf(item, options);
    if (f?.tipo === "cor") out.add(f.cor);
    else if (f && (options.esquemas ?? ESQUEMAS)[PHOTO_SCHEME]) out.add(PHOTO_SCHEME);
  }
  return [...out];
};

/** The problems with a section's `fundo` (page.js sectionProblems). */
export const fundoProblems = (item, where = "section", { esquemas = ESQUEMAS } = {}) => {
  const f = item?.fundo;
  if (f === undefined || f === null) return [];
  if (!isObj(f)) return [`${where}.fundo: must be an object`];
  const at = `${where}.fundo`;
  if (f.tipo === undefined || f.tipo === "") return [];
  if (!FUNDO_TIPOS.includes(f.tipo)) return [`${at}.tipo: "${f.tipo}" is not one of ${FUNDO_TIPOS.join(", ")}`];
  const out = [];
  if (f.tipo === "cor") {
    if (!esquemas[str(f.cor)]) out.push(`${at}.cor: "${f.cor}" is not a colour scheme of this site (${Object.keys(esquemas).join(", ")})`);
    return out;
  }
  if (!okUrl(f.imagem)) out.push(`${at}.imagem: ${f.tipo === "video" ? "a poster photo is required" : "a photo is required"} (a site address such as /img/x.webp)`);
  if (f.imagemFoco !== undefined && f.imagemFoco !== "" && !focusOf(f.imagemFoco)) out.push(`${at}.imagemFoco: "${f.imagemFoco}" is not "x% y%"`);
  if (f.escurecer !== undefined && f.escurecer !== "" && !ESCURECER.includes(Number(f.escurecer))) out.push(`${at}.escurecer: ${JSON.stringify(f.escurecer)} is not one of ${ESCURECER.join(", ")}`);
  if (f.tipo === "video") {
    if (!VIDEO_KINDS.includes(item.tipo)) out.push(`${at}: a video background is only for ${VIDEO_KINDS.join(", ")} (drawn as its poster)`);
    if (!okUrl(f.video) || !VIDEO_EXT.test(f.video)) out.push(`${at}.video: an .mp4 or .webm site address is required`);
  }
  return out;
};

/**
 * The rules for sections with a background of their own. A photo or video is drawn as the
 * section's background-image under a black veil (no extra element, so it works on every
 * section's markup and without JavaScript), and the text inside is forced light: headings and
 * text white, the accent (links, eyebrows, the buttons' fill) white with dark button text.
 */
export const fundosCss = () => {
  const media = `:is([data-fundo="foto"],[data-fundo="video"])`;
  return (
    `:where(${media}){position:relative;isolation:isolate}`
    + `${media}[data-fundo]{background-color:#161616!important;background-image:linear-gradient(rgba(0,0,0,var(--fundo-veu,.7)),rgba(0,0,0,var(--fundo-veu,.7))),var(--fundo-img)!important;`
    + `background-size:cover!important;background-position:var(--fundo-pos,50% 50%)!important;background-repeat:no-repeat!important;`
    + `--paper:#161616;--mint:#161616;--ink:#FFFFFF;--body:#F5F5F5;--teal:#FFFFFF;--teal-dark:#E6E6E6;--on-teal:#141414;--eyebrow-c:#FFFFFF;--hl-c:#FFFFFF;color:#F5F5F5}`
    + `${media}[data-fundo] :where(a:not([class])){color:#FFFFFF;text-decoration:underline}`
    + `${media}[data-fundo] :where(h1,h2,h3,.lede){text-shadow:0 1px 2px rgba(0,0,0,.25)}`
    + `.teia-fundo-media{position:absolute;inset:0;z-index:-1;overflow:hidden;pointer-events:none}`
    + `.teia-fundo-media video{display:block;width:100%;height:100%;object-fit:cover;object-position:var(--fundo-pos,50% 50%)}`
    + `.teia-fundo-media::after{content:"";position:absolute;inset:0;background:rgba(0,0,0,var(--fundo-veu,.7))}`
    // A scroll animation hides a section's children until it is seen: never its video.
    + `html.anim-on [data-anim]>.teia-fundo-media{opacity:1!important;animation:none!important}`
    + `@media print,(prefers-reduced-motion:reduce){.teia-fundo-media{display:none}}`
  );
};

/**
 * The inline script for background videos. It reads the address from the section's
 * --fundo-video (so the CMS's preview, which rewrites url()s, serves it too) and adds the
 * <video> behind the content. Nothing is loaded with reduced motion or a data saver.
 */
export const fundoScript = () =>
  `(function(){var w=window,n=navigator,c=n.connection||n.mozConnection||n.webkitConnection;`
  + `if(w.matchMedia&&w.matchMedia("(prefers-reduced-motion: reduce)").matches)return;`
  + `if(c&&(c.saveData||/(^|-)2g$/.test(c.effectiveType||"")))return;`
  + `function add(s){if(s.__fv)return;s.__fv=1;`
  + `var m=/url\\((['"]?)(.*?)\\1\\)/.exec(getComputedStyle(s).getPropertyValue("--fundo-video"));if(!m||!m[2])return;`
  + `var d=document.createElement("div");d.className="teia-fundo-media";d.setAttribute("aria-hidden","true");`
  + `var v=document.createElement("video");v.muted=true;v.defaultMuted=true;v.loop=true;v.playsInline=true;v.autoplay=true;`
  + `v.setAttribute("muted","");v.setAttribute("playsinline","");v.setAttribute("disablepictureinpicture","");v.setAttribute("tabindex","-1");`
  + `v.preload="auto";v.src=m[2];d.appendChild(v);s.appendChild(d);var p=v.play();if(p&&p.catch)p.catch(function(){})}`
  + `function go(){var l=document.querySelectorAll('[data-fundo="video"]');for(var i=0;i<l.length;i++)add(l[i])}`
  + `if(w.matchMedia){var q=w.matchMedia("(prefers-reduced-motion: reduce)");var f=function(){if(q.matches){var v=document.querySelectorAll(".teia-fundo-media video");for(var i=0;i<v.length;i++)v[i].pause()}};if(q.addEventListener)q.addEventListener("change",f)}`
  + `if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go()})();`;

/**
 * The manifest's parts (#cms-page-sections): what the CMS offers.
 *   mostrar: { options: [{ id, nome }], breakpoint }
 *   fundos:  { cores: [{ id, nome }], notFor: { "<kind>:<layout>": [scheme ids] },
 *              escurecer: [{ valor, nome }], default,
 *              video: { kinds, maxBytes, files: [{ url, nome, bytes }] } }
 * `cores` are the schemes the site's design (`design`, aparencia.json `template`) can take;
 * `notFor` the layouts that cannot take some of them. `videos`: the background videos this
 * build may draw (./fundos-site.js).
 */
export const mostrarManifest = () => ({ options: MOSTRAR.map((o) => ({ id: o.id, nome: o.nome })), breakpoint: PHONE_MAX });
export const fundosManifest = ({ esquemas = ESQUEMAS, videos = [], design = "" } = {}) => ({
  cores: schemesFor(design, esquemas).map((id) => ({ id, nome: esquemas[id]?.nome ?? id })),
  notFor: layoutExclusions(),
  escurecer: ESCURECER.map((valor) => ({ valor, nome: ESCURECER_NOMES[valor] })),
  default: ESCURECER_DEFAULT,
  video: { kinds: VIDEO_KINDS, maxBytes: VIDEO_MAX_BYTES, files: videos },
});
