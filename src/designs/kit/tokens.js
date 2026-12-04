/**
 * Teialoom site kit: the pieces a design recipe chooses from, besides the section layouts
 * (src/data/page.js): header and footer styles and heading styles. The shape groups
 * `cantos`, `botoes` and `densidade` are the site's looks options (src/data/looks.config.js
 * FORMA), so a design and the client's own shape choice speak the same language: the
 * design sets them under html[data-template="<id>"], and a choice the client makes on the
 * Style page (:root[data-forma-…]) wins over the design's.
 *
 * Pure, no imports.
 */

// Wave shapes as SVG masks (Maré): a small stroked wave for the eyebrow, and a filled
// wave edge that repeats along a card's top.
const WAVE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 9'%3E%3Cpath d='M1 5.5c3.5-4.5 6.5-4.5 10 0s6.5 4.5 10 0 6.5-4.5 8-2' fill='none' stroke='%23000' stroke-width='2.2' stroke-linecap='round'/%3E%3C/svg%3E")`;
const WAVE_EDGE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 16' preserveAspectRatio='none'%3E%3Cpath d='M0 0h60v8c-7.5 0-7.5 6-15 6S37.5 8 30 8s-7.5 6-15 6S7.5 8 0 8z'/%3E%3C/svg%3E")`;

// Header styles (src/components/page/Header.astro).
export const CABECALHOS = [
  { id: "classico", nome: { pt: "Barra com menu", en: "Bar with menu" } },
  { id: "centrado", nome: { pt: "Nome ao centro", en: "Centred name" } },
  { id: "flutuante", nome: { pt: "Barra flutuante", en: "Floating bar" } },
  { id: "consultorio", nome: { pt: "Barra com faixa de contactos", en: "Bar with a contact strip" } },
  { id: "sinal", nome: { pt: "Barra de serviço com zonas e telefone", en: "Service bar with areas and phone" } },
  { id: "elegante", nome: { pt: "Nome ao centro, menu discreto", en: "Centred name, quiet menu" } },
  { id: "horario", nome: { pt: "Faixa com o horário", en: "Hours strip" } },
  { id: "assinatura", nome: { pt: "Nome como assinatura, links em texto", en: "Name as wordmark, text links" } },
  { id: "balcao", nome: { pt: "Faixa com a inscrição e o telefone", en: "Registration and phone strip" } },
  { id: "pousada", nome: { pt: "Nome com a localidade, menu ao centro", en: "Name with the town, centred menu" } },
  { id: "indice", nome: { pt: "Menu numerado", en: "Numbered menu" } },
  { id: "mare", nome: { pt: "Barra clara com o horário de hoje", en: "Light bar with today's hours" } },
];

// Footer styles (src/components/page/Footer.astro).
export const RODAPES = [
  { id: "colunas", nome: { pt: "Colunas escuras", en: "Dark columns" } },
  { id: "discreto", nome: { pt: "Discreto", en: "Quiet" } },
  { id: "banda", nome: { pt: "Faixa de contacto", en: "Contact band" } },
  { id: "ondas", nome: { pt: "Ondas", en: "Waves" } },
];

// Heading styles: weight, tracking and sizes as variables the base CSS reads, and the
// small label over headings (.eyebrow). In `css`, `&` is the design's root.
export const TITULOS = {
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
  suave: {
    nome: { pt: "Suaves", en: "Soft" },
    vars: {
      "--head-weight": "600", "--head-tracking": "-0.015em",
      "--h1-size": "clamp(36px, 4.9vw, 62px)", "--h2-size": "clamp(28px, 3.3vw, 42px)", "--h1-leading": "1.1",
    },
    css: "& .eyebrow{text-transform:none;letter-spacing:.01em;font-weight:600;font-size:calc(15px * var(--fs-body, 1))}& .eyebrow::before{width:8px;height:8px;border-radius:50%;background:var(--teal);opacity:.55}",
  },
  // Oficina: upper-case headings, labels as tape, chunky buttons, a hazard-striped edge on the emergency block.
  industrial: {
    nome: { pt: "Industriais", en: "Industrial" },
    vars: {
      "--head-weight": "800", "--head-tracking": "-0.015em",
      "--h1-size": "clamp(40px, 6.2vw, 88px)", "--h2-size": "clamp(30px, 4.4vw, 56px)", "--h1-leading": ".96",
    },
    css: "& :is(h1,h2){text-transform:uppercase}& h2{line-height:1}& h3{letter-spacing:-.005em}& .eyebrow{padding:6px 12px 6px 10px;background:var(--yellow);color:var(--ink);letter-spacing:.12em;font-weight:800}& .eyebrow::before{width:9px;height:9px;border-radius:0;background:var(--ink)}& mark.hl{background:var(--yellow);color:var(--ink);padding:0 .14em;-webkit-box-decoration-break:clone;box-decoration-break:clone}& .btn{min-height:54px;padding:16px 26px;border-width:2px;font-weight:800;letter-spacing:.05em;text-transform:uppercase}& .btn-primary{box-shadow:inset 0 -4px 0 rgba(0,0,0,.28)}& .xs-emergency-box{border-left:16px solid;border-image:repeating-linear-gradient(-45deg,var(--yellow) 0 10px,var(--ink) 10px 20px) 1}",
  },
  atelier: {
    nome: { pt: "Atelier", en: "Atelier" },
    vars: {
      "--head-weight": "400", "--head-tracking": "-0.015em",
      "--h1-size": "clamp(40px, 5.6vw, 84px)", "--h2-size": "clamp(32px, 4vw, 54px)", "--h1-leading": "1.04",
    },
    css: "& body{font-weight:300}& h3{font-weight:500;letter-spacing:0;font-size:calc(clamp(19px, 1.6vw, 23px) * var(--fs-head, 1))}& :is(b,strong){font-weight:600}& .eyebrow{font-weight:400;letter-spacing:.26em;font-size:calc(11.5px * var(--fs-body, 1));color:var(--body)}& .eyebrow::before{width:40px;height:1px;border-radius:0;background:var(--yellow)}& .btn{font-weight:500;letter-spacing:.13em;text-transform:uppercase;font-size:calc(12.5px * var(--fs-body, 1));padding:16px 26px}& mark.hl{background-size:100% 1px;background-position:0 92%}",
  },
  // Soft serif headings (Fraunces' SOFT axis; other fonts ignore it) and an italic eyebrow
  // between short rules, like the name of a section on a menu.
  rustico: {
    nome: { pt: "Rústicos", en: "Rustic" },
    vars: {
      "--head-weight": "600", "--head-tracking": "-0.015em",
      "--h1-size": "clamp(40px, 6vw, 84px)", "--h2-size": "clamp(30px, 4vw, 52px)", "--h1-leading": "1.02",
    },
    css: "& :is(h1,h2,h3,.brand-name,.site-footer-name,.site-footer-call){font-variation-settings:\"SOFT\" 100}& .eyebrow{font-family:var(--font-head);font-style:italic;font-weight:500;font-size:calc(17px * var(--fs-body,1));letter-spacing:0;text-transform:none}& .eyebrow::before{width:18px;height:1px;border-radius:0;background:currentColor}& .is-centered .eyebrow::after{content:\"\";width:18px;height:1px;background:currentColor}",
  },
  // Linha: light, tight headings over a thin ink rule, a quiet sentence-case eyebrow after a
  // hairline, ink buttons that turn to the accent, the highlight as a change of colour only.
  linha: {
    nome: { pt: "Linha", en: "Line" },
    vars: {
      "--head-weight": "400", "--head-tracking": "-0.03em",
      "--h1-size": "clamp(38px, 5.2vw, 74px)", "--h2-size": "clamp(28px, 3.4vw, 44px)", "--h1-leading": "1.06",
    },
    css: "& h3{font-weight:500;letter-spacing:-.01em}& :is(b,strong){font-weight:600}& .k-head{padding-top:clamp(18px,2vw,24px);border-top:1px solid var(--ink)}& .eyebrow{font-weight:400;letter-spacing:0;text-transform:none;font-size:calc(15px * var(--fs-body, 1));color:var(--body)}& .eyebrow::before{width:32px;height:1px;border-radius:0;background:var(--ink)}& mark.hl{background:none;padding:0;color:var(--teal)}& .btn{font-weight:500;letter-spacing:.005em}& .btn-primary{background:var(--ink)}& .btn-primary:hover{background:var(--teal)}& .btn-outline{border-width:1px;border-color:var(--ink)}",
  },
  // Balcão: a sober text serif at a middle weight; every section head ruled like a page of
  // a report (a hairline with a short accent bar on it), labels after a small lozenge,
  // square upper-case buttons.
  balcao: {
    nome: { pt: "Sóbrios", en: "Sober" },
    vars: {
      "--head-weight": "500", "--head-tracking": "-0.012em",
      "--h1-size": "clamp(38px, 5vw, 68px)", "--h2-size": "clamp(30px, 3.5vw, 46px)", "--h1-leading": "1.06",
    },
    css: "& h3{font-weight:600;letter-spacing:-.005em}& :is(b,strong){font-weight:650}& .eyebrow{gap:12px;font-weight:600;letter-spacing:.2em;font-size:calc(11.5px * var(--fs-body, 1));color:var(--teal)}& .eyebrow::before{width:7px;height:7px;margin-inline:2px;border-radius:0;background:none;border:1.5px solid var(--yellow);transform:rotate(45deg)}& .section-head:not(.k-head--split){position:relative;padding-top:26px;border-top:1px solid var(--hairline)}& .section-head:not(.k-head--split)::before{content:\"\";position:absolute;top:-2px;left:0;width:56px;height:3px;background:var(--yellow)}& .section-head.is-centered::before{left:calc(50% - 28px)}& .k-head--split{border-top-color:var(--ink)}& .btn{border-radius:2px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;font-size:calc(13px * var(--fs-body, 1));padding:15px 24px}& mark.hl{background-size:100% 2px;background-position:0 94%}",
  },
  // Pousada: a light classical serif set large (Cormorant Garamond's small x-height asks
  // for it), the highlight word in italic sage, a small spaced label after a ring like a
  // place on a map, and quiet pill buttons.
  pousada: {
    nome: { pt: "Pousada", en: "Inn" },
    vars: {
      "--head-weight": "500", "--head-tracking": "-0.012em",
      "--h1-size": "clamp(44px, 6.4vw, 92px)", "--h2-size": "clamp(36px, 4.6vw, 62px)", "--h1-leading": "1",
    },
    css: "& h2{line-height:1.04}& h3{font-weight:600;letter-spacing:0;font-size:calc(clamp(23px, 2vw, 28px) * var(--fs-head, 1));line-height:1.15}& .brand-name{font-weight:600}& mark.hl{background:none;padding:0;font-style:italic;color:var(--teal)}& .eyebrow{gap:12px;font-weight:600;letter-spacing:.22em;font-size:calc(12px * var(--fs-body, 1));color:var(--teal)}& .eyebrow::before{width:7px;height:7px;border-radius:50%;background:transparent;box-shadow:0 0 0 1.5px currentColor}& .btn{font-weight:600;letter-spacing:.02em}& .lede{line-height:1.65}",
  },
  // Pixel: big, tight display headings and the small labels in a monospaced face (the
  // system's, no font file), each led by a lit square.
  pixel: {
    nome: { pt: "Digitais", en: "Digital" },
    vars: {
      "--head-weight": "800", "--head-tracking": "-0.045em",
      "--h1-size": "clamp(44px, 7.6vw, 120px)", "--h2-size": "clamp(34px, 5vw, 68px)", "--h1-leading": ".92",
      "--font-mono": "ui-monospace,\"SF Mono\",\"Cascadia Mono\",\"Roboto Mono\",Menlo,Consolas,monospace",
    },
    css: "& h2{line-height:.98}& h3{letter-spacing:-.02em}& .eyebrow{font-family:var(--font-mono);font-weight:500;letter-spacing:.08em;font-size:calc(12.5px * var(--fs-body,1))}& .eyebrow::before{width:8px;height:8px;border-radius:1px;background:var(--yellow);box-shadow:0 0 0 3px color-mix(in oklab,var(--yellow) 22%,transparent)}& mark.hl{background:none;color:var(--teal);padding:0}& .btn{font-weight:600;letter-spacing:-.005em}",
  },
  // Maré: rounded sporty headings (Fredoka at 600), the eyebrow led by a small wave, a
  // wavy underline for the highlighted word, and the courses block (horario-cursos) as
  // activity cards: a wave along the top, level, times and price as soft badges.
  mare: {
    nome: { pt: "Maré", en: "Tide" },
    vars: {
      "--head-weight": "600", "--head-tracking": "-0.01em",
      "--h1-size": "clamp(40px, 6vw, 84px)", "--h2-size": "clamp(30px, 4vw, 52px)", "--h1-leading": "1",
    },
    css: `& h3{font-weight:600;letter-spacing:0}& .eyebrow{letter-spacing:.12em;font-weight:800}& .eyebrow::before{width:30px;height:9px;border-radius:0;background:currentColor;-webkit-mask:${WAVE} center/30px 9px no-repeat;mask:${WAVE} center/30px 9px no-repeat}& mark.hl{background:none;padding:0;text-decoration:underline wavy var(--yellow);text-decoration-thickness:.07em;text-underline-offset:.16em;text-decoration-skip-ink:none}& .xs-course{position:relative;overflow:hidden;padding-top:38px;border:0;box-shadow:0 18px 40px -26px rgba(var(--shade-rgb),.45),0 0 0 1px var(--hairline)}& .xs-course::before{content:"";position:absolute;inset:0 0 auto;height:16px;background:var(--teal);-webkit-mask:${WAVE_EDGE} 0 0/60px 16px repeat-x;mask:${WAVE_EDGE} 0 0/60px 16px repeat-x}& .xs-course h3{font-size:calc(clamp(21px, 1.9vw, 25px) * var(--fs-head, 1))}& .xs-course-facts{display:flex;flex-wrap:wrap;gap:8px}& .xs-course-facts div{display:grid;gap:1px;padding:8px 14px;border-radius:16px;background:var(--mint)}& .xs-course-facts dt{font-size:calc(11.5px * var(--fs-body, 1));letter-spacing:.1em;text-transform:uppercase;color:var(--teal)}& .xs-course-facts dt::after{content:none}& .xs-course-facts dd{color:var(--ink);font-weight:600;font-size:calc(14.5px * var(--fs-body, 1));line-height:1.35}`,
  },
};

// Text pairs every design's palette is checked for at build, on top of the site's
// LOOK_CHECKS and CONTRAST_CHECKS: the pairs the layouts use that those lists do not cover.
export const DESIGN_CHECKS = [
  { fg: "--ink", bg: "--yellow", min: 4.5, fgLabel: "Os títulos", bgLabel: "a cor secundária" },
  { fg: "#FFFFFF", bg: "--teal-900", min: 4.5, fgLabel: "O texto branco", bgLabel: "o fundo escuro" },
  { fg: "--yellow", bg: "--teal-900", min: 4.5, fgLabel: "A cor secundária", bgLabel: "o fundo escuro" },
  { fg: "#FFFFFF", bg: "--ink", min: 4.5, fgLabel: "O texto branco", bgLabel: "a cor dos títulos" },
];
