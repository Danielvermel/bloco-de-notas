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

// The barber pole (Navalha): oxblood, cream and charcoal stripes, for the header's edge
// and the band over the footer.
const POLE = "repeating-linear-gradient(-45deg,var(--teal) 0 9px,var(--paper) 9px 18px,var(--ink) 18px 27px,var(--paper) 27px 36px)";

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
  { id: "legenda", nome: { pt: "Nome em versaletes com a localidade, como uma legenda", en: "Name in small capitals with the town, like a caption" } },
  { id: "toldo", nome: { pt: "Toldo às riscas", en: "Striped awning" } },
  { id: "poste", nome: { pt: "Barra escura com poste de barbeiro", en: "Dark bar with a barber pole" } },
  { id: "pulso", nome: { pt: "Barra escura com um corte na diagonal", en: "Dark bar with a diagonal cut" } },
  { id: "arraial", nome: { pt: "Barra com bandeirinhas", en: "Bar with bunting" } },
  { id: "cota", nome: { pt: "Barra fina com uma linha de cota", en: "Thin bar with a dimension line" } },
  { id: "jornal", nome: { pt: "Cabeçalho de jornal com a data e o local", en: "Newspaper masthead with a dateline" } },
  { id: "xadrez", nome: { pt: "Barra escura com xadrez", en: "Dark bar with a chequered strip" } },
  { id: "lapis", nome: { pt: "Folha quadriculada com um lápis", en: "Squared paper with a pencil" } },
  { id: "clinica", nome: { pt: "Barra clara com marcação à vista", en: "Light bar with booking in view" } },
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
    css: "& .eyebrow{padding:7px 14px;border-radius:999px;background:var(--yellow);color:var(--ink-on-accent);letter-spacing:.06em}& .eyebrow::before{display:none}",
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
    css: "& :is(h1,h2){text-transform:uppercase}& h2{line-height:1}& h3{letter-spacing:-.005em}& .eyebrow{padding:6px 12px 6px 10px;background:var(--yellow);color:var(--ink-on-accent);letter-spacing:.12em;font-weight:800}& .eyebrow::before{width:9px;height:9px;border-radius:0;background:var(--ink)}& mark.hl{background:var(--yellow);color:var(--ink-on-accent);padding:0 .14em;-webkit-box-decoration-break:clone;box-decoration-break:clone}& .btn{min-height:54px;padding:16px 26px;border-width:2px;font-weight:800;letter-spacing:.05em;text-transform:uppercase}& .btn-primary{box-shadow:inset 0 -4px 0 rgba(0,0,0,.28)}& .xs-emergency-box{border-left:16px solid;border-image:repeating-linear-gradient(-45deg,var(--yellow) 0 10px,var(--ink) 10px 20px) 1}",
  },
  atelier: {
    nome: { pt: "Atelier", en: "Atelier" },
    vars: {
      "--head-weight": "400", "--head-tracking": "-0.015em",
      "--h1-size": "clamp(40px, 5.6vw, 84px)", "--h2-size": "clamp(32px, 4vw, 54px)", "--h1-leading": "1.04",
    },
    css: "& body{font-weight:300}& h3{font-weight:500;letter-spacing:0;font-size:calc(clamp(19px, 1.6vw, 23px) * var(--fs-head, 1))}& :is(b,strong){font-weight:600}& .eyebrow{font-weight:400;letter-spacing:.26em;font-size:calc(12px * var(--fs-body, 1));color:var(--eyebrow-c, var(--body))}& .eyebrow::before{width:40px;height:1px;border-radius:0;background:var(--yellow)}& .btn{font-weight:500;letter-spacing:.13em;text-transform:uppercase;font-size:calc(12.5px * var(--fs-body, 1));padding:16px 26px}& mark.hl{background-size:100% 1px;background-position:0 92%}",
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
    css: "& h3{font-weight:500;letter-spacing:-.01em}& :is(b,strong){font-weight:600}& .k-head{padding-top:clamp(18px,2vw,24px);border-top:1px solid var(--ink)}& .eyebrow{font-weight:400;letter-spacing:0;text-transform:none;font-size:calc(15px * var(--fs-body, 1));color:var(--eyebrow-c, var(--body))}& .eyebrow::before{width:32px;height:1px;border-radius:0;background:var(--ink)}& mark.hl{background:none;padding:0;color:var(--hl-c, var(--teal))}& .btn{font-weight:500;letter-spacing:.005em}& .btn-primary{background:var(--ink)}& .btn-primary:hover{background:var(--teal)}& .btn-outline{border-width:1px;border-color:var(--ink)}",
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
    css: "& h3{font-weight:600;letter-spacing:-.005em}& :is(b,strong){font-weight:650}& .eyebrow{gap:12px;font-weight:600;letter-spacing:.2em;font-size:calc(12px * var(--fs-body, 1));color:var(--eyebrow-c, var(--teal))}& .eyebrow::before{width:7px;height:7px;margin-inline:2px;border-radius:0;background:none;border:1.5px solid var(--yellow);transform:rotate(45deg)}& .section-head:not(.k-head--split){position:relative;padding-top:26px;border-top:1px solid var(--hairline)}& .section-head:not(.k-head--split)::before{content:\"\";position:absolute;top:-2px;left:0;width:56px;height:3px;background:var(--yellow)}& .section-head.is-centered::before{left:calc(50% - 28px)}& .k-head--split{border-top-color:var(--ink)}& .btn{border-radius:2px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;font-size:calc(13px * var(--fs-body, 1));padding:15px 24px}& mark.hl{background-size:100% 2px;background-position:0 94%}",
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
    css: "& h2{line-height:1.04}& h3{font-weight:600;letter-spacing:0;font-size:calc(clamp(23px, 2vw, 28px) * var(--fs-head, 1));line-height:1.15}& .brand-name{font-weight:600}& mark.hl{background:none;padding:0;font-style:italic;color:var(--hl-c, var(--teal))}& .eyebrow{gap:12px;font-weight:600;letter-spacing:.22em;font-size:calc(12px * var(--fs-body, 1));color:var(--eyebrow-c, var(--teal))}& .eyebrow::before{width:7px;height:7px;border-radius:50%;background:transparent;box-shadow:0 0 0 1.5px currentColor}& .btn{font-weight:600;letter-spacing:.02em}& .lede{line-height:1.65}",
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
    css: "& h2{line-height:.98}& h3{letter-spacing:-.02em}& .eyebrow{font-family:var(--font-mono);font-weight:500;letter-spacing:.08em;font-size:calc(12.5px * var(--fs-body,1))}& .eyebrow::before{width:8px;height:8px;border-radius:1px;background:var(--yellow);box-shadow:0 0 0 3px color-mix(in oklab,var(--yellow) 22%,transparent)}& mark.hl{background:none;color:var(--hl-c, var(--teal));padding:0}& .btn{font-weight:600;letter-spacing:-.005em}",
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
    css: `& h3{font-weight:600;letter-spacing:0}& .eyebrow{letter-spacing:.12em;font-weight:800}& .eyebrow::before{width:30px;height:9px;border-radius:0;background:currentColor;-webkit-mask:${WAVE} center/30px 9px no-repeat;mask:${WAVE} center/30px 9px no-repeat}& mark.hl{background:none;padding:0;text-decoration:underline wavy var(--yellow);text-decoration-thickness:.07em;text-underline-offset:.16em;text-decoration-skip-ink:none}& .xs-course{position:relative;overflow:hidden;padding-top:38px;border:0;box-shadow:0 18px 40px -26px rgba(var(--shade-rgb),.45),0 0 0 1px var(--hairline)}& .xs-course::before{content:"";position:absolute;inset:0 0 auto;height:16px;background:var(--teal);-webkit-mask:${WAVE_EDGE} 0 0/60px 16px repeat-x;mask:${WAVE_EDGE} 0 0/60px 16px repeat-x}& .xs-course h3{font-size:calc(clamp(21px, 1.9vw, 25px) * var(--fs-head, 1))}& .xs-course-facts{display:flex;flex-wrap:wrap;gap:8px}& .xs-course-facts div{display:grid;gap:1px;padding:8px 14px;border-radius:16px;background:var(--mint)}& .xs-course-facts dt{font-size:calc(12px * var(--fs-body, 1));letter-spacing:.1em;text-transform:uppercase;color:var(--teal)}& .xs-course-facts dt::after{content:none}& .xs-course-facts dd{color:var(--ink);font-weight:600;font-size:calc(14.5px * var(--fs-body, 1));line-height:1.35}`,
  },
  // Objetiva: light, small headings that leave the photographs the stage; every section head
  // numbered like a catalogue entry (01, 02… from a CSS counter) over a hairline, the eyebrow
  // after a viewfinder corner, quiet small-capital buttons in ink, the highlight as a lighter
  // italic.
  objetiva: {
    nome: { pt: "Galeria", en: "Gallery" },
    vars: {
      "--head-weight": "300", "--head-tracking": "-0.025em",
      "--h1-size": "clamp(34px, 4.4vw, 64px)", "--h2-size": "clamp(26px, 2.8vw, 40px)", "--h1-leading": "1.06",
    },
    css: "& h2{line-height:1.1}& h3{font-weight:500;letter-spacing:-.01em;font-size:calc(clamp(17px, 1.4vw, 20px) * var(--fs-head, 1))}& :is(b,strong){font-weight:600}& main{counter-reset:k-obj}& .section-head{padding-top:18px;border-top:1px solid var(--hairline)}& .section-head .k-head-main{counter-increment:k-obj}& .section-head .k-head-main::before{content:counter(k-obj, decimal-leading-zero);display:block;margin-bottom:16px;font-size:calc(12px * var(--fs-body, 1));letter-spacing:.2em;color:var(--body);font-variant-numeric:tabular-nums}& .eyebrow{gap:12px;font-weight:500;letter-spacing:.22em;font-size:calc(12px * var(--fs-body, 1));color:var(--eyebrow-c, var(--body))}& .eyebrow::before{width:9px;height:9px;border-radius:0;background:none;border-left:1px solid currentColor;border-top:1px solid currentColor}& .lede{font-size:calc(clamp(15px, 1.2vw, 17px) * var(--fs-body, 1));line-height:1.65}& mark.hl{background:none;padding:0;font-weight:200;color:inherit;font-style:italic}& .btn{min-height:46px;padding:14px 22px;border-width:1px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;font-size:calc(12px * var(--fs-body, 1))}& .btn-primary{background:var(--ink)}& .btn-primary:hover{background:var(--teal)}& .btn-outline{border-color:var(--ink)}& .btn-outline:hover{background:var(--ink);border-color:var(--ink);color:var(--paper)}",
  },
  // Fornada: chubby, fully rounded serif headings (Fraunces at 800 with SOFT 100), the
  // eyebrow as a stitched sticker label, slightly tilted, the highlighted word on a butter
  // swipe, and the price list block (tabela-precos) as a pastry-case card with a scalloped top.
  fornada: {
    nome: { pt: "Fornada", en: "Batch" },
    vars: {
      "--head-weight": "800", "--head-tracking": "-0.02em",
      "--h1-size": "clamp(38px, 5vw, 70px)", "--h2-size": "clamp(30px, 4vw, 52px)", "--h1-leading": "1.04",
    },
    css: `& :is(h1,h2,h3,.brand-name,.site-footer-name,.site-footer-call){font-variation-settings:"SOFT" 100}& h3{font-weight:700;letter-spacing:-.01em}& .eyebrow{rotate:-2deg;padding:6px 14px 6px 12px;border-radius:999px;background:var(--card);color:var(--teal);letter-spacing:.08em;font-weight:800;box-shadow:inset 0 0 0 3px var(--card),inset 0 0 0 4.5px color-mix(in oklab,var(--teal) 40%,var(--card)),0 6px 14px -8px rgba(var(--shade-rgb),.45)}& .eyebrow::before{width:9px;height:9px;border-radius:50%;background:var(--yellow);box-shadow:0 0 0 2px color-mix(in oklab,var(--yellow) 55%,var(--ink))}& mark.hl{background:linear-gradient(176deg,transparent 0 max(56%, var(--hl-from, 0%)),var(--yellow) max(56%, var(--hl-from, 0%)) max(90%, calc(var(--hl-from, 0%) + 7%)),transparent max(90%, calc(var(--hl-from, 0%) + 7%)));color:inherit;padding:0 .06em;border-radius:0}& .xs-price-group{position:relative;border:0;padding:clamp(22px,3vw,32px);margin-top:10px;border-radius:var(--radius-card);background:var(--card);box-shadow:0 22px 44px -30px rgba(var(--shade-rgb),.5)}& .xs-price-group::before{content:"";position:absolute;top:-9px;left:22px;right:22px;height:10px;background:radial-gradient(circle at 10px 10px,var(--card) 9.5px,transparent 10px) 0 0/20px 10px repeat-x}`,
  },
  // Navalha: condensed capitals (Oswald) like a painted shop sign, the label between two
  // short double rules like the bands of an emblem, the highlight in oxblood, square capital
  // buttons, a barber-pole band over the footer; the team block as barber cards (a chair
  // number on a tab, initials in a ringed badge, the speciality in capitals) and the price
  // list with dotted leaders and the duration as a small tag.
  navalha: {
    nome: { pt: "Navalha", en: "Razor" },
    vars: {
      "--head-weight": "600", "--head-tracking": "0.005em",
      "--h1-size": "clamp(46px, 7.4vw, 112px)", "--h2-size": "clamp(34px, 4.6vw, 62px)", "--h1-leading": ".94",
    },
    css: `& :is(h1,h2){text-transform:uppercase}& h2{line-height:.98}& h3{text-transform:uppercase;font-weight:500;letter-spacing:.035em;line-height:1.15}& :is(.brand-name,.site-footer-name,.site-footer-title){text-transform:uppercase;letter-spacing:.06em}& .eyebrow{font-family:var(--font-head);font-weight:500;letter-spacing:.26em;font-size:calc(13px * var(--fs-body,1))}& .eyebrow::before,& .is-centered .eyebrow::after{content:"";width:26px;height:7px;border-radius:0;background:none;border-block:2px solid currentColor;flex:none}& mark.hl{background:none;padding:0;color:var(--hl-c, var(--teal))}& .btn{font-family:var(--font-head);font-weight:500;letter-spacing:.12em;text-transform:uppercase;font-size:calc(15px * var(--fs-body,1))}& .btn-primary{box-shadow:inset 0 -3px 0 rgba(0,0,0,.25)}& .site-footer{border-top:12px solid;border-image:${POLE} 1}& .xs-team-list{counter-reset:k-chair;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:34px 22px;padding-top:14px}& .xs-person{counter-increment:k-chair;position:relative;padding:40px 22px 26px;background:var(--card);border:2px solid var(--ink);box-shadow:6px 6px 0 rgba(var(--shade-rgb),.16)}& .xs-person::before{content:"Cadeira " counter(k-chair,decimal-leading-zero);position:absolute;top:0;left:50%;transform:translate(-50%,-50%);padding:5px 14px;background:var(--ink);color:var(--paper);font-family:var(--font-head);font-weight:500;font-size:calc(12.5px * var(--fs-body,1));letter-spacing:.22em;text-transform:uppercase;white-space:nowrap}& .xs-person-photo{width:108px;height:108px;box-shadow:0 0 0 3px var(--card),0 0 0 5px var(--yellow)}& .xs-person-initials{background:var(--teal);color:var(--on-teal);font-weight:600;letter-spacing:.04em}& .xs-person h3{margin-top:10px;font-size:calc(clamp(22px,2vw,27px) * var(--fs-head,1))}& .xs-person-role{font-family:var(--font-head);font-weight:500;letter-spacing:.14em;text-transform:uppercase;font-size:calc(13.5px * var(--fs-body,1))}& .xs-person-text{padding-top:12px;margin-top:10px;border-top:1px dashed rgba(var(--shade-rgb),.3)}& .xs-price-groups{grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr));gap:36px 56px}& .xs-price-group h3{display:flex;align-items:center;gap:12px;font-size:calc(clamp(20px,1.8vw,24px) * var(--fs-head,1));letter-spacing:.12em}& .xs-price-group h3::after{content:"";flex:1;height:7px;border-block:2px solid var(--ink)}& .xs-price-row{border-bottom:0;padding:9px 0}& .xs-price-name{display:flex;align-items:baseline;gap:10px}& .xs-price-name::after{content:"";flex:1;min-width:20px;border-bottom:2px dotted rgba(var(--shade-rgb),.45);transform:translateY(-.3em)}& .xs-price-duration{padding:1px 8px;border:1px solid rgba(var(--shade-rgb),.35);font-size:calc(12.5px * var(--fs-body,1));letter-spacing:.06em;white-space:nowrap}& .xs-price-value{font-family:var(--font-head);font-weight:600;font-size:calc(19px * var(--fs-head,1));color:var(--ink)}& .xs-price-note{font-style:italic;margin-top:-4px}`,
  },
  // Pulso: heavy slanted headings (Archivo Italic narrowed on its width axis; other fonts
  // ignore the axis), upper case and tight; the eyebrow as a slanted accent tag; the
  // highlighted word on an accent block; buttons as parallelograms (a skewed ::before, so
  // the label stays straight); and the courses block (horario-cursos) as a weekly
  // timetable: ruled rows, name, the facts in columns and the button at the end.
  pulso: {
    nome: { pt: "Desportivos", en: "Sporty" },
    vars: {
      "--head-weight": "800", "--head-tracking": "-0.01em",
      "--h1-size": "clamp(46px, 7.4vw, 112px)", "--h2-size": "clamp(34px, 4.8vw, 66px)", "--h1-leading": ".9",
      "--ink-on-accent": "var(--ink)",
    },
    css: "& :is(h1,h2,h3,.brand-name,.site-footer-name,.site-footer-call,.k-numeros-value){font-variation-settings:\"wdth\" 80}& :is(h1,h2){text-transform:uppercase}& h2{line-height:.95}& h3{font-weight:800;letter-spacing:-.005em;text-transform:uppercase;line-height:1.05}& .eyebrow{padding:6px 14px 6px 12px;background:var(--yellow);color:var(--ink-on-accent);letter-spacing:.12em;font-weight:800;transform:skewX(-12deg);transform-origin:0 100%}& .eyebrow::before{width:10px;height:3px;border-radius:0;background:var(--ink-on-accent)}& .is-centered .eyebrow{transform-origin:50% 100%}& mark.hl{background:var(--yellow);color:var(--ink-on-accent);padding:0 .12em;-webkit-box-decoration-break:clone;box-decoration-break:clone}& .btn{position:relative;isolation:isolate;min-height:52px;padding:16px 28px;border-color:transparent;background:transparent;font-weight:800;letter-spacing:.06em;text-transform:uppercase;font-size:calc(14px * var(--fs-body, 1))}& .btn::before{content:\"\";position:absolute;inset:0;z-index:-1;transform:skewX(-14deg);border-radius:2px;transition:background-color .16s ease,box-shadow .16s ease}& .btn:hover{transform:translateX(3px)}& .btn-primary,& .btn-primary:hover{color:var(--ink-on-accent);background:transparent}& .btn-primary::before{background:var(--yellow)}& .btn-primary:hover::before{background:var(--yellow-soft)}& :is(.k-encontro-cta,.k-cartaz-cta) .btn.btn-primary,& :is(.k-encontro-cta,.k-cartaz-cta) .btn.btn-primary:hover{background:none}& :is(.k-encontro-cta,.k-cartaz-cta) .btn.btn-primary::before{background:var(--ink-on-accent)}& .btn-outline{color:var(--ink)}& .btn-outline,& .btn-outline:hover{background:transparent;border-color:transparent}& .btn-outline::before{box-shadow:inset 0 0 0 2px currentColor}& .btn-outline:hover::before{box-shadow:inset 0 0 0 3px var(--yellow)}& .xs-courses-list{grid-template-columns:1fr;gap:0;border-top:4px solid var(--ink)}& .xs-course{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1.5fr) auto;grid-template-areas:\"name facts cta\" \"text facts cta\";align-items:center;gap:4px clamp(16px,3vw,40px);padding:20px 16px;border:0;border-bottom:1px solid rgba(var(--shade-rgb),.22);border-radius:0;background:transparent;box-shadow:none;position:relative;transition:background-color .2s ease}& .xs-course::before{content:\"\";position:absolute;left:0;top:14px;bottom:14px;width:5px;background:var(--yellow);transform:skewX(-14deg) scaleY(0);transition:transform .25s var(--ease-out)}& .xs-course:is(:hover,:focus-within){background:var(--card)}& .xs-course:is(:hover,:focus-within)::before{transform:skewX(-14deg) scaleY(1)}& .xs-course h3{grid-area:name;font-size:calc(clamp(22px,2.2vw,30px) * var(--fs-head, 1))}& .xs-course-text{grid-area:text;font-size:calc(14.5px * var(--fs-body, 1))}& .xs-course-facts{grid-area:facts;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}& .xs-course-facts div{display:grid;gap:2px;align-content:start}& .xs-course-facts dt{font-size:calc(12px * var(--fs-body, 1));letter-spacing:.12em;text-transform:uppercase;color:var(--body);font-weight:700}& .xs-course-facts dt::after{content:none}& .xs-course-facts dd{color:var(--ink);font-weight:700;font-size:calc(14.5px * var(--fs-body, 1));line-height:1.35}& .xs-course-buttons{grid-area:cta;margin:0}& .xs-course .btn{min-height:44px;padding:12px 20px}@media (max-width:860px){& .xs-course{grid-template-columns:1fr;grid-template-areas:\"name\" \"text\" \"facts\" \"cta\";gap:10px;padding-inline:12px}& .xs-course-facts{grid-template-columns:1fr 1fr}}",
  },
  // Bairro: heavy, tight signage headings (Overpass at 800) with a short thick bar under
  // each section title, the eyebrow as a mustard tag with a punched hole, the highlight as
  // a marker stripe, buttons with a hard printed offset, and the courses block
  // (horario-cursos) as an agenda: one row per activity, its facts on a dark ticket stub
  // torn off along a dashed line.
  bairro: {
    nome: { pt: "Cartaz", en: "Poster" },
    vars: {
      "--head-weight": "800", "--head-tracking": "-0.03em",
      "--h1-size": "clamp(42px, 6.8vw, 100px)", "--h2-size": "clamp(32px, 4.4vw, 58px)", "--h1-leading": ".96",
    },
    css: `& h2{line-height:1}& h3{font-weight:800;letter-spacing:-.015em}& .section-head h2::after{content:"";display:block;width:64px;height:7px;margin-top:.32em;background:var(--teal)}& .section-head.is-centered h2::after{margin-inline:auto}& .eyebrow{position:relative;gap:0;padding:6px 12px 5px 22px;background:var(--yellow);color:var(--ink-on-accent);letter-spacing:.1em;font-weight:800;clip-path:polygon(9px 0,100% 0,100% 100%,9px 100%,0 50%)}& .eyebrow::before{position:absolute;left:9px;top:calc(50% - 3px);width:6px;height:6px;border-radius:50%;background:var(--paper)}& mark.hl{background:linear-gradient(transparent max(58%, var(--hl-from, 0%)),var(--yellow) max(58%, var(--hl-from, 0%)) max(92%, calc(var(--hl-from, 0%) + 7%)),transparent max(92%, calc(var(--hl-from, 0%) + 7%)));color:inherit;padding:0 .06em;-webkit-box-decoration-break:clone;box-decoration-break:clone}& .btn{font-weight:800;letter-spacing:.01em}& .btn-primary{box-shadow:4px 4px 0 var(--ink)}& .btn-primary:hover{transform:translate(-1px,-1px);box-shadow:5px 5px 0 var(--ink)}& .btn-outline{border-width:2px;border-color:var(--ink);color:var(--ink)}& .xs-courses-list{grid-template-columns:1fr;gap:14px}& .xs-course{display:grid;grid-template-columns:minmax(200px,260px) minmax(0,1fr) auto;grid-template-areas:"facts title buttons" "facts text buttons";gap:6px 28px;align-items:center;padding:0;overflow:hidden;border:2px solid var(--ink);box-shadow:5px 5px 0 var(--ink)}& .xs-course h3{grid-area:title;align-self:end;padding-top:20px;font-size:calc(clamp(21px, 2vw, 27px) * var(--fs-head, 1))}& .xs-course-text{grid-area:text;align-self:start;padding-bottom:20px}& .xs-course-facts{grid-area:facts;align-self:stretch;display:grid;align-content:center;gap:10px;padding:20px 22px;background:var(--ink);border-right:3px dashed var(--paper)}& .xs-course-facts div{display:grid;gap:0;align-content:start}& .xs-course-facts dt{font-size:calc(12px * var(--fs-body, 1));letter-spacing:.12em;text-transform:uppercase;color:#fff}& .xs-course-facts dt::after{content:none}& .xs-course-facts dd{color:var(--yellow);font-weight:700;line-height:1.3}& .xs-course-buttons{grid-area:buttons;margin:0;padding-right:22px}& .xs-course-buttons:empty{display:none}@media (max-width:760px){& .xs-course{grid-template-columns:1fr;grid-template-areas:"facts" "title" "text" "buttons";gap:8px}& .xs-course-facts{border-right:0;border-bottom:3px dashed var(--paper);grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}& .xs-course h3,& .xs-course-text{padding-inline:20px}& .xs-course h3{padding-top:12px}& .xs-course-text{padding-bottom:4px}& .xs-course-buttons{padding:0 20px 20px}}`,
  },
  // Planta: precise, spacious headings (Manrope at 600, tight), the eyebrow led by a drawing
  // reference in a thin box (A-01, A-02… from a CSS counter, like the sheet numbers of a set
  // of plans), section heads under a hairline with a tick at its start, the highlight as a
  // slim sand band under the letters, square buttons with a little tracking, and the
  // projects block (projetos) as listings: the photo, then the details under a hairline.
  planta: {
    nome: { pt: "Planta", en: "Plan" },
    vars: {
      "--head-weight": "600", "--head-tracking": "-0.025em",
      "--h1-size": "clamp(40px, 5.6vw, 80px)", "--h2-size": "clamp(30px, 3.6vw, 50px)", "--h1-leading": "1.04",
      "--hl-size": ".2em", "--hl-pos": "92%",
    },
    css: "& h2{line-height:1.06}& h3{font-weight:600;letter-spacing:-.012em}& :is(b,strong){font-weight:700}& main{counter-reset:k-pt}& .section-head{position:relative;padding-top:20px;border-top:1px solid var(--hairline)}& .section-head::before{content:\"\";position:absolute;left:0;top:-5px;width:1px;height:9px;background:var(--ink)}& .eyebrow{counter-increment:k-pt;gap:12px;font-weight:600;letter-spacing:.18em;font-size:calc(12px * var(--fs-body, 1));color:var(--eyebrow-c, var(--body))}& .eyebrow::before{content:\"A-\" counter(k-pt, decimal-leading-zero);width:auto;height:auto;padding:3px 7px;border-radius:0;background:none;border:1px solid currentColor;letter-spacing:.08em;font-variant-numeric:tabular-nums;line-height:1.2}& .btn{letter-spacing:.02em}",
  },
  // Tribuna: a broadsheet's authority. Newspaper serif headings (Newsreader) at a middle
  // weight, every section head under a thick-and-thin rule like a page of a newspaper, the
  // label in spaced small capitals after a section mark (§), the highlighted word in italic
  // claret instead of a marker band, square capital buttons.
  tribuna: {
    nome: { pt: "Jornal", en: "Broadsheet" },
    vars: {
      "--head-weight": "500", "--head-tracking": "-0.018em",
      "--h1-size": "clamp(40px, 6vw, 88px)", "--h2-size": "clamp(30px, 3.8vw, 50px)", "--h1-leading": "1.02",
    },
    css: "& h2{line-height:1.04}& h3{font-weight:600;letter-spacing:-.01em}& :is(b,strong){font-weight:650}& .eyebrow{gap:8px;font-weight:600;letter-spacing:.16em;font-size:calc(12px * var(--fs-body, 1));color:var(--eyebrow-c, var(--teal))}& .eyebrow::before{content:\"§\";width:auto;height:auto;border-radius:0;background:none;font-family:var(--font-head);font-size:1.45em;font-weight:600;letter-spacing:0;line-height:1;color:currentColor}& .section-head:not(.k-head--split){padding-top:24px;background:linear-gradient(var(--ink),var(--ink)) 0 0/100% 3px no-repeat,linear-gradient(var(--ink),var(--ink)) 0 6px/100% 1px no-repeat}& .k-head--split{padding-top:20px;border-top:1px solid var(--ink)}& mark.hl{background:none;padding:0;font-style:italic;color:var(--hl-c, var(--teal))}& .btn{border-radius:0;font-weight:600;letter-spacing:.08em;text-transform:uppercase;font-size:calc(13px * var(--fs-body, 1))}& .lede{text-wrap:pretty}",
  },
  // Rodagem: narrow technical headings (Saira narrowed on its width axis, upper case), the
  // eyebrow as a number-plate tag (a band of the main colour, the text on the section's own
  // background), the highlighted word white on a block of the main colour, square chunky
  // buttons with a pressed edge, and the price list block (tabela-precos) as a service menu
  // with prices on accent tags.
  rodagem: {
    nome: { pt: "Mecânicos", en: "Mechanical" },
    vars: {
      "--head-weight": "800", "--head-tracking": "-0.005em",
      "--h1-size": "clamp(42px, 6.6vw, 100px)", "--h2-size": "clamp(32px, 4.4vw, 60px)", "--h1-leading": ".94",
    },
    css: `& :is(h1,h2,h3,.brand-name,.site-footer-name,.site-footer-call,.k-numeros-value,.k-rc-phone-number,.k-rv-price strong){font-variation-settings:"wdth" 84}& :is(h1,h2){text-transform:uppercase}& h2{line-height:.98}& h3{font-weight:700;letter-spacing:.005em;text-transform:uppercase;line-height:1.08}& .eyebrow{position:relative;gap:0;padding:5px 12px 5px 28px;border:2px solid currentColor;border-radius:5px;color:var(--eyebrow-c, var(--ink));font-family:var(--font-head);font-weight:700;letter-spacing:.14em;font-size:calc(13px * var(--fs-body,1));line-height:1.2}& .eyebrow::before{position:absolute;left:2px;top:2px;bottom:2px;width:14px;height:auto;border-radius:2px 0 0 2px;background:var(--teal)}& mark.hl{background:var(--teal);color:var(--on-teal);padding:0 .12em;-webkit-box-decoration-break:clone;box-decoration-break:clone}& :is(h1,h2) mark.hl{display:inline-block;max-width:100%;line-height:1;padding-top:.04em}& .btn{min-height:52px;padding:15px 26px;border-width:2px;border-radius:4px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;font-size:calc(14.5px * var(--fs-body,1))}& .btn-primary{box-shadow:inset 0 -4px 0 rgba(0,0,0,.28)}& .btn-primary:active{box-shadow:inset 0 -1px 0 rgba(0,0,0,.28);transform:translateY(2px)}& .xs-price-group{padding:clamp(18px,2vw,26px);background:var(--card);border-top:5px solid var(--ink);box-shadow:0 0 0 1px var(--hairline)}& .xs-price-group h3{padding-bottom:10px;border-bottom:2px solid var(--ink)}& .xs-price-row{border-bottom-style:dotted}& .xs-price-value{padding:2px 9px;background:var(--yellow);color:var(--ink-on-accent);font-family:var(--font-head);font-weight:800;font-variant-numeric:tabular-nums}`,
  },
  // Caderno: round, friendly headings (Baloo 2 at 700) with a hand-drawn squiggle under
  // each section title, the eyebrow as a name label stuck on slightly crooked, the
  // highlighted word under a highlighter-pen swipe, buttons that press down like a key,
  // and the courses block (horario-cursos) as pages of lined paper with a margin rule.
  caderno: {
    nome: { pt: "Caderno", en: "Notebook" },
    vars: {
      "--head-weight": "700", "--head-tracking": "-0.015em",
      "--h1-size": "clamp(40px, 5.8vw, 82px)", "--h2-size": "clamp(30px, 3.9vw, 52px)", "--h1-leading": "1.04",
    },
    css: `& h2{line-height:1.08}& h3{font-weight:700;letter-spacing:-.005em;line-height:1.15}& .section-head h2::after{content:"";display:block;width:84px;height:11px;margin-top:.26em;background:var(--teal);-webkit-mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 10'%3E%3Cpath d='M2 6c8-5 14 3 22-1s14-4 22 0 14 3 22-1 8-3 10-1' fill='none' stroke='%23000' stroke-width='3.2' stroke-linecap='round'/%3E%3C/svg%3E\") 0 0/84px 11px no-repeat;mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 10'%3E%3Cpath d='M2 6c8-5 14 3 22-1s14-4 22 0 14 3 22-1 8-3 10-1' fill='none' stroke='%23000' stroke-width='3.2' stroke-linecap='round'/%3E%3C/svg%3E\") 0 0/84px 11px no-repeat}& :is(.section-head.is-centered,.k-porque-nos--recortes .section-head) h2::after{margin-inline:auto}& .eyebrow{rotate:-1.5deg;padding:6px 14px 6px 12px;border-radius:8px;background:var(--card);color:var(--teal);letter-spacing:.06em;font-weight:800;box-shadow:inset 0 0 0 2px var(--card),inset 0 0 0 3.5px color-mix(in oklab,var(--teal) 35%,var(--card)),0 6px 12px -8px rgba(var(--shade-rgb),.5)}& .eyebrow::before{width:9px;height:9px;border-radius:50%;background:var(--yellow);box-shadow:0 0 0 2px color-mix(in oklab,var(--yellow) 55%,var(--ink))}& mark.hl{background:linear-gradient(177deg,transparent 0 max(50%, var(--hl-from, 0%)),color-mix(in oklab,var(--yellow) 90%,transparent) max(50%, var(--hl-from, 0%)) max(95%, calc(var(--hl-from, 0%) + 7%)),transparent max(95%, calc(var(--hl-from, 0%) + 7%)));color:inherit;padding:0 .08em;border-radius:.25em;-webkit-box-decoration-break:clone;box-decoration-break:clone}& .btn{font-weight:800;letter-spacing:.01em}& .btn-primary{box-shadow:0 4px 0 var(--teal-900)}& .btn-primary:hover{transform:translateY(2px);box-shadow:0 2px 0 var(--teal-900)}& .btn-outline{border-width:2px}& .xs-course{position:relative;padding-left:clamp(44px,5vw,58px);border-radius:var(--radius-card);background-color:var(--card);background-image:linear-gradient(90deg,transparent clamp(27px,3vw,35px),color-mix(in oklab,var(--teal) 50%,transparent) clamp(27px,3vw,35px) calc(clamp(27px,3vw,35px) + 2px),transparent calc(clamp(27px,3vw,35px) + 2px)),repeating-linear-gradient(transparent 0 29px,color-mix(in oklab,var(--teal) 9%,transparent) 29px 30px)}& .xs-course h3{color:var(--teal)}& .xs-course-facts dd{font-weight:700}`,
  },
  // Alento: calm, open headings (Figtree at 650, a little tight), the eyebrow as a pale
  // pill with a small dot like a status light, the highlighted word in the main colour on
  // a soft accent underline, pill buttons with a quiet shadow, and the team block's photos
  // ringed in the tint with the professional registration as a pale chip.
  alento: {
    nome: { pt: "Serenos", en: "Calm" },
    vars: {
      "--head-weight": "650", "--head-tracking": "-0.022em",
      "--h1-size": "clamp(38px, 5.4vw, 74px)", "--h2-size": "clamp(29px, 3.6vw, 46px)", "--h1-leading": "1.06",
    },
    css: "& h2{line-height:1.1}& h3{font-weight:650;letter-spacing:-.01em}& :is(b,strong){font-weight:650}& .eyebrow{gap:10px;padding:6px 14px 6px 10px;border-radius:999px;background:var(--yellow);color:var(--ink-on-accent);text-transform:none;letter-spacing:.01em;font-weight:650;font-size:calc(14.5px * var(--fs-body, 1))}& .eyebrow::before{width:8px;height:8px;border-radius:50%;background:var(--ink-on-accent);opacity:.7}& mark.hl{background:none;padding:0;color:var(--hl-c, var(--teal));text-decoration:underline;text-decoration-color:var(--yellow);text-decoration-thickness:.12em;text-underline-offset:.12em;text-decoration-skip-ink:none}& .btn{border-radius:999px;font-weight:650}& .btn-primary{box-shadow:0 10px 22px -14px rgba(var(--shade-rgb),.7)}& .xs-person-photo{box-shadow:0 0 0 6px var(--card),0 0 0 8px var(--mint)}& .xs-person-reg{display:inline-block;margin-top:4px;padding:3px 10px;border-radius:999px;background:var(--yellow);color:var(--ink-on-accent)}",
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
