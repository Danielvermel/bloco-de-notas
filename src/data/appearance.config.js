/**
 * Teialoom site kit: this site's appearance settings (SITE-CONTRACT.md, "Appearance").
 * Edit everything here for a new site. The values below are Bloco de Notas', as a
 * worked example.
 */

import { KIT_FONTS } from "../designs/kit/index.js";

export const APPEARANCE_FILE = "src/content/aparencia.json";

// Today's brand, which the derivation is anchored to. Do not edit these to restyle
// the site: edit src/content/aparencia.json. They only define the relationships.
export const ANCHOR = {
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
export const DERIVED_TARGETS = [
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


const OWN_FONTS = {
  bricolage: { family: "Bricolage Grotesque", file: "/fonts/BricolageGrotesque-var.woff2", weight: "200 800", fallback: 'system-ui,-apple-system,"Segoe UI",sans-serif' },
  hanken: { family: "Hanken Grotesk", file: "/fonts/HankenGrotesk-var.woff2", weight: "100 900", fallback: 'system-ui,-apple-system,"Segoe UI",sans-serif' },
  inter: { family: "Inter", file: "/fonts/Inter-var.woff2", weight: "100 900", fallback: 'system-ui,-apple-system,"Segoe UI",sans-serif' },
  nunito: { family: "Nunito", file: "/fonts/Nunito-var.woff2", weight: "200 1000", fallback: 'system-ui,-apple-system,"Segoe UI",sans-serif' },
  lora: { family: "Lora", file: "/fonts/Lora-var.woff2", weight: "400 700", fallback: 'Georgia,"Times New Roman",serif' },
};
// With the fonts the kit's designs use that this site did not have (src/designs/kit/index.js).
export const FONTS = { ...OWN_FONTS, ...Object.fromEntries(Object.entries(KIT_FONTS).filter(([id]) => !OWN_FONTS[id])) };

export const DEFAULT_FONTS = { titulos: "bricolage", corpo: "hanken" };

// Three steps, multiplying today's clamp() sizes so the responsive behaviour stays.
// The smallest body step keeps the smallest body text at 15px or more on a phone
// (the base is clamp(15.5px, ...): 15.5 x 0.97 = 15.04).
export const SIZES = {
  corpo: { pequeno: 0.97, normal: 1, grande: 1.08 },
  titulos: { pequeno: 0.92, normal: 1, grande: 1.08 },
};
export const MIN_BODY_PX = 15;
export const BODY_BASE_MIN_PX = 15.5;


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

