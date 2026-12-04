/**
 * Teialoom site kit: the pieces a design recipe chooses from, besides the section layouts
 * (src/data/page.js): header and footer styles and heading styles. The shape groups
 * `cantos`, `botoes` and `densidade` are the site's looks options (src/data/looks.config.js
 * FORMA), so a design and the client's own shape choice speak the same language: the
 * design sets them under html[data-template="<id>"], and a choice the client makes on the
 * Style page (:root[data-forma-…]) wins over the design's.
 *
 * Bloco de Notas: the styles below are this site's own designs' (Clássico, Editorial,
 * Moderno). The kit's designs bring theirs (src/designs/kit/tokens.js, copied by the kit's
 * sync-designs script): the lists below are the union, this site's entries first, and a
 * heading style of the same id keeps this site's version.
 */
import { KIT_CABECALHOS, KIT_DESIGN_CHECKS, KIT_RODAPES, KIT_TITULOS } from "./kit/index.js";

const union = (own, kit, key = (x) => x.id) => [...own, ...kit.filter((k) => !own.some((o) => key(o) === key(k)))];

// Header styles (src/components/page/Header.astro).
const OWN_CABECALHOS = [
  { id: "classico", nome: { pt: "Barra com menu", en: "Bar with menu" } },
  { id: "centrado", nome: { pt: "Nome ao centro", en: "Centred name" } },
  { id: "flutuante", nome: { pt: "Barra flutuante", en: "Floating bar" } },
];

// Footer styles (src/components/page/Footer.astro).
const OWN_RODAPES = [
  { id: "colunas", nome: { pt: "Colunas escuras", en: "Dark columns" } },
  { id: "discreto", nome: { pt: "Discreto", en: "Quiet" } },
  { id: "banda", nome: { pt: "Faixa de contacto", en: "Contact band" } },
];

// Heading styles: weight, tracking and sizes as variables the base CSS reads, and the
// small label over headings (.eyebrow). In `css`, `&` is the design's root.
const OWN_TITULOS = {
  forte: {
    nome: { pt: "Fortes", en: "Strong" },
    vars: { "--head-weight": "800", "--head-tracking": "-0.02em" },
  },
  editorial: {
    nome: { pt: "Editoriais", en: "Editorial" },
    vars: {
      "--head-weight": "500", "--head-tracking": "-0.03em",
      "--h1-size": "clamp(42px, 7vw, 100px)", "--h2-size": "clamp(30px, 4.2vw, 54px)", "--h1-leading": "1",
    },
    css: "& .eyebrow{letter-spacing:.18em;font-weight:600}& .eyebrow::before{width:28px;height:1px;background:currentColor;border-radius:0}",
  },
  amigavel: {
    nome: { pt: "Amigáveis", en: "Friendly" },
    vars: {
      "--head-weight": "800", "--head-tracking": "-0.035em",
      "--h1-size": "clamp(42px, 6.6vw, 90px)", "--h2-size": "clamp(30px, 4.2vw, 54px)", "--h1-leading": "1",
    },
    css: "& .eyebrow{padding:7px 14px;border-radius:999px;background:var(--yellow);color:var(--ink);letter-spacing:.06em}& .eyebrow::before{display:none}",
  },
};

// Text pairs every design's palette is checked for at build, on top of the site's
// LOOK_CHECKS and CONTRAST_CHECKS: the pairs the layouts use that those lists do not cover.
const OWN_DESIGN_CHECKS = [
  { fg: "--ink", bg: "--yellow", min: 4.5, fgLabel: "Os títulos", bgLabel: "a cor secundária" },
  { fg: "#FFFFFF", bg: "--teal-900", min: 4.5, fgLabel: "O texto branco", bgLabel: "o fundo escuro" },
  { fg: "--yellow", bg: "--teal-900", min: 4.5, fgLabel: "A cor secundária", bgLabel: "o fundo escuro" },
  { fg: "#FFFFFF", bg: "--ink", min: 4.5, fgLabel: "O texto branco", bgLabel: "a cor dos títulos" },
];

export const CABECALHOS = union(OWN_CABECALHOS, KIT_CABECALHOS);
export const RODAPES = union(OWN_RODAPES, KIT_RODAPES);
export const TITULOS = { ...KIT_TITULOS, ...OWN_TITULOS };
export const DESIGN_CHECKS = union(OWN_DESIGN_CHECKS, KIT_DESIGN_CHECKS, (c) => `${c.fg}|${c.bg}`);
