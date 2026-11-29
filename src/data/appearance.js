/**
 * Aparência: the site-wide design settings a client can change in the CMS
 * (src/content/aparencia.json): five brand colours, the heading and body fonts,
 * and a three-step size for body text and for headings. Nothing per element.
 *
 * Every other shade the design uses is DERIVED from those five colours, keeping
 * today's relationship in OKLCH: each derived shade stores how far it sits from its
 * base in lightness, chroma (as a ratio) and hue. With today's colours the
 * derivation returns today's literals exactly; with a new colour the darker
 * buttons, the footer's text tints and the soft highlight move with it.
 *
 * Also: per-element styles a client sets in the visual editor's floating toolbar
 * (src/content/aparencia-elementos.json), limited to this design system: four size
 * steps that multiply the element's own responsive size, the two Aparência fonts, the
 * five Aparência colours, bold, italic, alignment.
 *
 * BaseLayout and 404 render it, and the CMS's visual editor reads the same spec from
 * the preview manifest so a change applies live.
 */
import { createHash } from "node:crypto";
import elementos from "../content/aparencia-elementos.json";

// Today's brand, which the derivation is anchored to. Do not edit these to restyle
// the site: edit src/content/aparencia.json. They only define the relationships.
const ANCHOR = {
  principal: "#0E5F55",
  titulos: "#15322D",
  destaque: "#F6C544",
  fundo: "#FAF6EC",
  texto: "#3E4A46",
};

// The CSS variable each client colour sets. global.css and the components read
// these names; they predate the CMS and are kept so no rule had to change.
export const COLOR_VARS = {
  principal: "--teal",
  titulos: "--ink",
  destaque: "--yellow",
  fundo: "--paper",
  texto: "--body",
};

// Optional client colours that, when set, replace a derived shade (and when absent leave
// the derivation alone): "Fundo alternativo" is the soft background of the green
// sections, derived from principal unless the client picks one.
export const OPTIONAL_COLOR_VARS = { fundoAlternativo: "--mint" };

// Derived shades: variable, base colour, today's value, output format.
// "hex" -> #rrggbb, "rgb" -> "r,g,b" for use inside rgba(var(--x),alpha).
const DERIVED_TARGETS = [
  { name: "--teal-dark", from: "principal", anchor: "#0A3F39", format: "hex" },
  { name: "--teal-900", from: "principal", anchor: "#062B27", format: "hex" },
  { name: "--mint", from: "principal", anchor: "#E7F0EC", format: "hex" },
  { name: "--footer-text", from: "principal", anchor: "#BFD6D0", format: "hex" },
  { name: "--footer-soft", from: "principal", anchor: "#9FBCB5", format: "hex" },
  { name: "--footer-muted", from: "principal", anchor: "#7FA39C", format: "hex" },
  { name: "--yellow-soft", from: "destaque", anchor: "#FBE7A0", format: "hex" },
  // Translucent hairlines and shadows: rgba(var(--shade-rgb), .12) and so on.
  { name: "--shade-rgb", from: "principal", anchor: "#0A3C37", format: "rgb" },
  { name: "--footer-muted-rgb", from: "principal", anchor: "#7FA39C", format: "rgb" },
  { name: "--teal-900-rgb", from: "principal", anchor: "#062B27", format: "rgb" },
  // Plain copies of a base, as r,g,b, for translucent fills.
  { name: "--teal-rgb", from: "principal", anchor: "#0E5F55", format: "rgb" },
  { name: "--paper-rgb", from: "fundo", anchor: "#FAF6EC", format: "rgb" },
];

// ---------------------------------------------------------------------------
// Colour maths: sRGB <-> OKLab <-> OKLCH (Björn Ottosson's matrices).

const HEX = /^#([0-9a-f]{6})$/i;

export const parseHex = (hex) => {
  const m = HEX.exec(String(hex).trim());
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

const toHex = (rgb) =>
  "#" + rgb.map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase();

const lin = (c) => {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};
const gam = (v) => {
  const c = v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
  return Math.max(0, Math.min(255, Math.round(c * 255)));
};

export const rgbToOklch = ([r, g, b]) => {
  const R = lin(r), G = lin(g), B = lin(b);
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [L, Math.hypot(a, bb), (Math.atan2(bb, a) * 180) / Math.PI];
};

export const oklchToRgb = ([L, C, H]) => {
  const a = C * Math.cos((H * Math.PI) / 180);
  const b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    gam(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    gam(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    gam(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  ];
};

// How a derived shade relates to its base, in OKLCH.
const relation = (base, target) => {
  const [L1, C1, H1] = rgbToOklch(parseHex(base));
  const [L2, C2, H2] = rgbToOklch(parseHex(target));
  return { dL: L2 - L1, cRatio: C1 > 1e-6 ? C2 / C1 : 0, c: C2, dH: H2 - H1 };
};

// The spec the CMS also receives: everything needed to recompute a shade.
export const DERIVED = DERIVED_TARGETS.map((t) => ({
  name: t.name,
  from: t.from,
  format: t.format,
  ...relation(ANCHOR[t.from], t.anchor),
}));

export const applyRelation = (baseHex, rel) => {
  const rgb = parseHex(baseHex);
  if (!rgb) return null;
  const [L, C, H] = rgbToOklch(rgb);
  // A grey base has no hue to keep a ratio of; fall back to today's chroma.
  const nextC = C > 1e-6 ? C * rel.cRatio : rel.c;
  const nextL = Math.max(0, Math.min(1, L + rel.dL));
  return oklchToRgb([nextL, Math.max(0, nextC), H + rel.dH]);
};

/** Every colour variable, from the five client colours. */
export function colorVars(cores = {}) {
  const base = {};
  for (const key of Object.keys(COLOR_VARS)) {
    base[key] = parseHex(cores[key]) ? String(cores[key]).toUpperCase() : ANCHOR[key];
  }
  const vars = {};
  for (const [key, name] of Object.entries(COLOR_VARS)) vars[name] = base[key];
  for (const d of DERIVED) {
    const rgb = applyRelation(base[d.from], d);
    vars[d.name] = d.format === "rgb" ? rgb.join(",") : toHex(rgb);
  }
  for (const [key, name] of Object.entries(OPTIONAL_COLOR_VARS)) {
    if (parseHex(cores[key])) vars[name] = String(cores[key]).toUpperCase();
  }
  return vars;
}

// ---------------------------------------------------------------------------
// Fonts: a short list, all self-hosted variable woff2 (latin subset), all SIL Open
// Font License 1.1 (licences in docs/fonts/). Only the chosen ones are declared
// and preloaded, so the others cost nothing.

export const FONTS = {
  bricolage: { family: "Bricolage Grotesque", file: "/fonts/BricolageGrotesque-var.woff2", weight: "200 800", fallback: 'system-ui,-apple-system,"Segoe UI",sans-serif' },
  hanken: { family: "Hanken Grotesk", file: "/fonts/HankenGrotesk-var.woff2", weight: "100 900", fallback: 'system-ui,-apple-system,"Segoe UI",sans-serif' },
  inter: { family: "Inter", file: "/fonts/Inter-var.woff2", weight: "100 900", fallback: 'system-ui,-apple-system,"Segoe UI",sans-serif' },
  nunito: { family: "Nunito", file: "/fonts/Nunito-var.woff2", weight: "200 1000", fallback: 'system-ui,-apple-system,"Segoe UI",sans-serif' },
  lora: { family: "Lora", file: "/fonts/Lora-var.woff2", weight: "400 700", fallback: 'Georgia,"Times New Roman",serif' },
};

const DEFAULT_FONTS = { titulos: "bricolage", corpo: "hanken" };

// Three steps, multiplying today's clamp() sizes so the responsive behaviour stays.
// The smallest body step keeps the smallest body text at 15px or more on a phone
// (the base is clamp(15.5px, ...): 15.5 x 0.97 = 15.04).
export const SIZES = {
  corpo: { pequeno: 0.97, normal: 1, grande: 1.08 },
  titulos: { pequeno: 0.92, normal: 1, grande: 1.08 },
};
export const MIN_BODY_PX = 15;
const BODY_BASE_MIN_PX = 15.5;

const fontStack = (id) => `"${FONTS[id].family}",${FONTS[id].fallback}`;
const fontFace = (id) =>
  `@font-face{font-family:"${FONTS[id].family}";src:url("${FONTS[id].file}") format("woff2");font-weight:${FONTS[id].weight};font-style:normal;font-display:swap}`;

export function resolveAppearance(aparencia = {}) {
  const texto = aparencia.texto || {};
  const titulos = FONTS[texto.titulos] ? texto.titulos : DEFAULT_FONTS.titulos;
  const corpo = FONTS[texto.corpo] ? texto.corpo : DEFAULT_FONTS.corpo;
  const fsBody = SIZES.corpo[texto.tamanhoCorpo] ?? 1;
  const fsHead = SIZES.titulos[texto.tamanhoTitulos] ?? 1;
  if (BODY_BASE_MIN_PX * fsBody < MIN_BODY_PX) {
    throw new Error(`Aparência: body text would be ${BODY_BASE_MIN_PX * fsBody}px on a phone, under ${MIN_BODY_PX}px.`);
  }
  return { colors: colorVars(aparencia.cores), titulos, corpo, fsBody, fsHead };
}

// Text that sits on a DERIVED shade, which the colour fields' own contrast rules cannot
// see: the CMS recomputes the shades from a new principal or fundo and refuses the change
// if any of these pairs drops below its minimum. Today all pass (5.5:1 to 11.8:1).
export const CONTRAST_CHECKS = [
  { fg: "--footer-text", bg: "--teal-900", min: 4.5, fgLabel: "O texto do rodapé", bgLabel: "o fundo do rodapé" },
  { fg: "--footer-soft", bg: "--teal-900", min: 4.5, fgLabel: "Os links do rodapé", bgLabel: "o fundo do rodapé" },
  { fg: "--footer-muted", bg: "--teal-900", min: 4.5, fgLabel: "As linhas pequenas do rodapé", bgLabel: "o fundo do rodapé" },
  { fg: "#FFFFFF", bg: "--teal-dark", min: 4.5, fgLabel: "O texto branco dos botões", bgLabel: "a cor do botão ao passar o rato" },
  { fg: "--teal", bg: "--mint", min: 4.5, fgLabel: "A cor principal", bgLabel: "o fundo das secções verdes" },
  { fg: "--body", bg: "--mint", min: 4.5, fgLabel: "O texto", bgLabel: "o fundo das secções verdes" },
  { fg: "--ink", bg: "--mint", min: 4.5, fgLabel: "Os títulos", bgLabel: "o fundo das secções verdes" },
  { fg: "--ink", bg: "--yellow-soft", min: 4.5, fgLabel: "Os títulos", bgLabel: "o amarelo claro dos ícones" },
];

// ---------------------------------------------------------------------------
// Per-element styles. Keys are the elements' CMS keys ("<file>#<path>").

export const ELEMENT_FILE = "src/content/aparencia-elementos.json";
export const ELEMENT_SIZES = { "mais-pequeno": 0.85, normal: 1, maior: 1.2, "muito-maior": 1.45 };
export const ELEMENT_FONTS = { titulos: "--font-head", texto: "--font-body" };
export const ELEMENT_ALIGN = { esquerda: "left", centro: "center", direita: "right" };
export const ELEMENT_SPACING = { apertado: "-0.02em", normal: null, largo: "0.06em" };
export const ELEMENT_LINE_HEIGHT = { compacta: "1.2", normal: null, ampla: "1.8" };
export const ELEMENT_TRANSFORM = { maiusculas: "uppercase", minusculas: "lowercase", normal: "none" };
// Every font offered provides 400, 600 and 700 (Lora is 400-700), so no mapping is needed.
export const ELEMENT_WEIGHT = { normal: "400", semi: "600", negrito: "700" };
const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;
// A colour is a palette name ("destaque") or any #rrggbb the client picked.
const colorValue = (v) => (COLOR_VARS[v] ? `var(${COLOR_VARS[v]})` : HEX_COLOR.test(String(v || "")) ? String(v).toLowerCase() : null);

const hookOf = (key) => createHash("sha1").update(key).digest("hex").slice(0, 8);
const styled = (key) => {
  const s = elementos && typeof elementos === "object" ? elementos[key] : null;
  return s && typeof s === "object" && Object.keys(s).length ? s : null;
};

/** `{ "data-s": "1a2b3c4d" }` for an element with a style, `{}` otherwise. */
export const elementHook = (key) => (styled(key) ? { "data-s": hookOf(key) } : {});

// One rule per styled element. Size multiplies the element's own size: its font-size
// rules read --fs-body / --fs-head, so the element gets those scaled; an element that
// inherits its size (a span inside a heading) gets 1em x the step instead.
export function elementCss(map, a) {
  const rules = [];
  for (const [key, s] of Object.entries(map || {})) {
    if (!s || typeof s !== "object" || !Object.keys(s).length) continue;
    const d = [];
    const step = ELEMENT_SIZES[s.tamanho];
    if (step && step !== 1) d.push(`--fs-body:${+(a.fsBody * step).toFixed(4)}`, `--fs-head:${+(a.fsHead * step).toFixed(4)}`, `--fs-el:${step}`);
    if (ELEMENT_FONTS[s.letra]) d.push(`font-family:var(${ELEMENT_FONTS[s.letra]})!important`);
    const color = colorValue(s.cor);
    if (color) d.push(`color:${color}!important`);
    const background = colorValue(s.fundo);
    if (background) d.push(`background-color:${background}!important`, "padding:0 .15em", "border-radius:.15em", "-webkit-box-decoration-break:clone", "box-decoration-break:clone");
    if (ELEMENT_WEIGHT[s.peso]) d.push(`font-weight:${ELEMENT_WEIGHT[s.peso]}!important`);
    else if (s.negrito === true) d.push("font-weight:700!important");
    else if (s.negrito === false) d.push("font-weight:400!important");
    if (s.italico === true) d.push("font-style:italic!important");
    if (s.italico === false) d.push("font-style:normal!important");
    const lines = [s.sublinhado === true && "underline", s.riscado === true && "line-through"].filter(Boolean);
    if (lines.length) d.push(`text-decoration-line:${lines.join(" ")}!important`);
    if (ELEMENT_TRANSFORM[s.transformacao]) d.push(`text-transform:${ELEMENT_TRANSFORM[s.transformacao]}!important`);
    if (ELEMENT_SPACING[s.espacamento]) d.push(`letter-spacing:${ELEMENT_SPACING[s.espacamento]}!important`);
    if (ELEMENT_LINE_HEIGHT[s.alturaLinha]) d.push(`line-height:${ELEMENT_LINE_HEIGHT[s.alturaLinha]}!important`);
    if (ELEMENT_ALIGN[s.alinhamento]) d.push(`text-align:${ELEMENT_ALIGN[s.alinhamento]}!important`);
    if (d.length) rules.push(`[data-s="${hookOf(key)}"]{${d.join(";")}}`);
  }
  return rules.length ? `:where([data-s]){font-size:calc(1em * var(--fs-el,1))}${rules.join("")}` : "";
}

/** The <style> the layout puts in <head>: the chosen fonts, every :root variable, element styles. */
export function appearanceCss(aparencia) {
  const a = resolveAppearance(aparencia);
  const faces = [...new Set([a.titulos, a.corpo])].map(fontFace).join("");
  const vars = Object.entries(a.colors).map(([k, v]) => `${k}:${v}`);
  vars.push(`--font-head:${fontStack(a.titulos)}`, `--font-body:${fontStack(a.corpo)}`);
  vars.push(`--fs-body:${a.fsBody}`, `--fs-head:${a.fsHead}`);
  return `${faces}:root{${vars.join(";")}}${elementCss(elementos, a)}`;
}

/** Font files to preload: only the chosen ones, heading first. */
export function fontPreloads(aparencia) {
  const a = resolveAppearance(aparencia);
  return [...new Set([a.titulos, a.corpo])].map((id) => FONTS[id].file);
}

/**
 * Preview builds only (CMS_PREVIEW=1): what the CMS needs to change the appearance
 * live in its editor. The file and key paths it edits, the variable each one sets,
 * the derivation spec, the fonts and the size steps.
 */
export function previewManifest(aparencia = {}, file = "src/content/aparencia.json") {
  return {
    file,
    // The original design, for the CMS's "Repor original".
    defaults: {
      ...Object.fromEntries(Object.entries(ANCHOR).map(([k, v]) => [`cores.${k}`, v])),
      ...Object.fromEntries(Object.keys(OPTIONAL_COLOR_VARS).map((k) => [`cores.${k}`, ""])),
      "texto.titulos": DEFAULT_FONTS.titulos,
      "texto.corpo": DEFAULT_FONTS.corpo,
      "texto.tamanhoCorpo": "normal",
      "texto.tamanhoTitulos": "normal",
    },
    // The values this build was made with, by key path.
    values: {
      ...Object.fromEntries(Object.keys(COLOR_VARS).map((k) => [`cores.${k}`, aparencia.cores?.[k] ?? ANCHOR[k]])),
      ...Object.fromEntries(Object.keys(OPTIONAL_COLOR_VARS).map((k) => [`cores.${k}`, aparencia.cores?.[k] ?? ""])),
      ...Object.fromEntries(["titulos", "corpo", "tamanhoCorpo", "tamanhoTitulos"].map((k) => [`texto.${k}`, aparencia.texto?.[k] ?? ""])),
    },
    colors: Object.fromEntries(Object.entries(COLOR_VARS).map(([k, v]) => [`cores.${k}`, v])),
    // Set only when the client picked one; otherwise the derived shade stands.
    optionalColors: Object.fromEntries(Object.entries(OPTIONAL_COLOR_VARS).map(([k, v]) => [`cores.${k}`, v])),
    checks: CONTRAST_CHECKS,
    derived: DERIVED.map(({ name, from, format, dL, cRatio, c, dH }) => ({ name, from: `cores.${from}`, format, dL, cRatio, c, dH })),
    fonts: {
      "texto.titulos": "--font-head",
      "texto.corpo": "--font-body",
      options: Object.fromEntries(Object.entries(FONTS).map(([id, f]) => [id, { family: f.family, file: f.file, weight: f.weight, stack: fontStack(id) }])),
    },
    // The floating toolbar's options, and the styles this build was made with.
    elements: {
      file: ELEMENT_FILE,
      values: elementos && typeof elementos === "object" ? elementos : {},
      sizes: ELEMENT_SIZES,
      fonts: ELEMENT_FONTS,
      colors: Object.fromEntries(Object.entries(COLOR_VARS).map(([k, v]) => [k, v])),
      align: ELEMENT_ALIGN,
      spacing: ELEMENT_SPACING,
      lineHeight: ELEMENT_LINE_HEIGHT,
      transform: ELEMENT_TRANSFORM,
      weight: ELEMENT_WEIGHT,
      background: "cores.fundo",
    },
    sizes: {
      // The CMS refuses a step that puts the smallest body text under minPx on a phone.
      "texto.tamanhoCorpo": { var: "--fs-body", steps: SIZES.corpo, baseMinPx: BODY_BASE_MIN_PX, minPx: MIN_BODY_PX },
      "texto.tamanhoTitulos": { var: "--fs-head", steps: SIZES.titulos },
    },
  };
}
