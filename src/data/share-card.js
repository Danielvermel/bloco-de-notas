/**
 * Teialoom site kit: the automatic share image (gap check G10, "Imagem de partilha"). When
 * a page has no share image of its own, the build draws a 1200 × 630 card for it in the
 * site's design: the logo, the page's title in the heading font and colour, and a band in
 * the main colour with the business's name and address (src/share-cards.js draws it with
 * sharp; this file is the layout and the rules, plain JS, so the CMS's share preview
 * draws the same card: lib/share-card.ts).
 *
 *   ┌──────────────────────────────────────────────┐
 *   │ [logo]                                       │  y 64..152 (only with a logo)
 *   │ ▬▬ (accent)                                  │  y 176
 *   │ Page title, in the heading font,             │  y 204..484, up to 3 lines
 *   │ up to three lines                            │
 *   ├──────────────────────────────────────────────┤  y 510
 *   │ Business name                  exemplo.pt    │  the band, main colour
 *   └──────────────────────────────────────────────┘
 */
import { ANCHOR, DEFAULT_FONTS, FONTS } from "./appearance.config.js";

export const SHARE_CARD = {
  width: 1200,
  height: 630,
  /** Where the built cards are served: /_partilha/<hash>.png */
  dir: "_partilha",
  pad: 72,
  logo: { top: 64, maxWidth: 360, maxHeight: 88 },
  accent: { top: 176, width: 96, height: 8 },
  title: { top: 204, maxHeight: 280, lineHeight: 1.12 },
  band: { top: 510, height: 120, nameSize: 34, hostSize: 26 },
  /** Bump when the drawing changes, so cached cards are drawn again. */
  version: 1,
};

const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;
const full = (hex) => (hex.length === 4 ? `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}` : hex).toUpperCase();
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(full(hex).slice(i, i + 2), 16));

/** WCAG relative luminance of a #rgb / #rrggbb colour. */
export const luminance = (hex) => {
  const [r, g, b] = rgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** WCAG contrast ratio of two colours (1 to 21). */
export const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const pick = (cores, key) => (typeof cores?.[key] === "string" && HEX.test(cores[key].trim()) ? full(cores[key].trim()) : ANCHOR[key]);
const readable = (on) => (contrast(on, "#FFFFFF") >= contrast(on, "#111111") ? "#FFFFFF" : "#111111");

/**
 * The card's colours from aparencia.json `cores` (missing ones: the kit's anchors). The
 * title takes the heading colour when it reads on the background (contrast 3 or more,
 * large text), else black or white; the band's words take white or black, whichever reads
 * better on the main colour.
 */
export const cardColors = (cores = {}) => {
  const fundo = pick(cores, "fundo");
  const principal = pick(cores, "principal");
  const titulos0 = pick(cores, "titulos");
  const texto0 = pick(cores, "texto");
  return {
    fundo,
    principal,
    destaque: pick(cores, "destaque"),
    titulos: contrast(titulos0, fundo) >= 3 ? titulos0 : readable(fundo),
    texto: contrast(texto0, fundo) >= 3 ? texto0 : readable(fundo),
    sobrePrincipal: readable(principal),
  };
};

/** The heading font's family name (aparencia.json texto.titulos), for the title. */
export const cardFont = (aparencia = {}) => {
  const id = aparencia?.texto?.titulos;
  return (FONTS[id] ?? FONTS[DEFAULT_FONTS.titulos]).family;
};

const clean = (v) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim() : "");
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * The words on the card from the page's <title>: "Serviços · Água Certa" -> "Serviços"
 * (the name is on the band already). The name alone, or nothing, gives "".
 */
export const cardTitleOf = (title, siteName = "") => {
  let t = clean(title);
  const name = clean(siteName);
  if (name) t = t.replace(new RegExp(`\\s*[·|–—-]\\s*${escapeRe(name)}$`, "i"), "").trim();
  return name && t.toLowerCase() === name.toLowerCase() ? "" : t;
};

export const TITLE_MAX_CHARS = 110;

/** The title cut to TITLE_MAX_CHARS at a word, with "…". */
export const cardTitleText = (title) => {
  const t = clean(title);
  const chars = Array.from(t);
  if (chars.length <= TITLE_MAX_CHARS) return t;
  const cut = chars.slice(0, TITLE_MAX_CHARS).join("");
  const space = cut.lastIndexOf(" ");
  return `${(space > TITLE_MAX_CHARS * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,;:.·|–-]+$/u, "")}…`;
};

/** The first font size (px) the title is tried at: smaller for a longer title. */
export const cardTitleSize = (title) => {
  const n = Array.from(clean(title)).length;
  if (n <= 24) return 84;
  if (n <= 44) return 72;
  if (n <= 70) return 60;
  return 50;
};

/** "https://www.exemplo.pt/" -> "exemplo.pt" */
export const cardHost = (site) => clean(site).replace(/^https?:\/\//i, "").replace(/^www\./i, "").replace(/\/.*$/, "");

/**
 * Everything the card depends on, cleaned; the build names the file by its hash, so a
 * change of title, name, colour, font or logo makes a new file (and a new address, which
 * WhatsApp and Facebook fetch again).
 */
export const cardInput = ({ title = "", siteName = "", site = "", aparencia = {}, logo = "" } = {}) => ({
  v: SHARE_CARD.version,
  // No title of its own (the home page's is the name, the 404 page): the name, large.
  title: cardTitleText(title) || cardTitleText(siteName),
  name: clean(siteName),
  host: cardHost(site),
  colors: cardColors(aparencia?.cores),
  font: cardFont(aparencia),
  logo: typeof logo === "string" && /^\/(?!\/)[^\s"'<>]*\.(png|jpe?g|webp|avif|svg)$/i.test(logo.trim()) ? logo.trim() : "",
});

/** og:image:alt for a card: "Serviços · Água Certa" (the name alone without a title). */
export const cardAlt = (input) => [...new Set([input?.title, input?.name].filter(Boolean))].join(" · ");

/**
 * The background drawing (no words: the build sets them with Pango, the CMS with HTML), as
 * an SVG string: the page colour, the accent and the band.
 */
export const cardBackgroundSvg = (input) => {
  const { width: W, height: H, pad, accent, band } = SHARE_CARD;
  const c = input.colors;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`
    + `<rect width="${W}" height="${H}" fill="${c.fundo}"/>`
    + `<rect x="${pad}" y="${accent.top}" width="${accent.width}" height="${accent.height}" rx="${accent.height / 2}" fill="${c.destaque}"/>`
    + `<rect y="${band.top}" width="${W}" height="${band.height}" fill="${c.principal}"/>`
    + `</svg>`;
};
