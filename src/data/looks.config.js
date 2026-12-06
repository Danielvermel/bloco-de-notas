/**
 * Bloco de Notas' looks (SITE-CONTRACT.md, "Looks, shape, section schemes and layout
 * variants"). The engine is ./looks.js (kit, not edited per site); this file is the
 * agency's curation for this site.
 *
 * A look is a preset over the same content: five colours, two fonts and a shape. The
 * client can apply a whole look, or take only its colours or only its fonts. Every look,
 * palette and section scheme is contrast-checked when the site builds: a failing one
 * stops the build, like the body-size minimum.
 *
 * Fonts are the five the site self-hosts (public/fonts, licences in docs/fonts), which
 * are also the options of the `texto.titulos` / `texto.corpo` selects in .pages.yml.
 *
 * Nothing here changes the live site until the client chooses something: with
 * `forma`, `seccoes` and `look` empty in aparencia.json there is no attribute on the page
 * and no CSS. The options below only override variables the site's CSS already reads
 * (--radius-card, --radius-img, --radius-input, --pad-y, --paper, --mint, --ink, --body,
 * --teal), plus a few rules for literals, emitted only when the option is chosen.
 */

// The moods a look can carry. The CMS lists looks whose mood matches the client's trade
// first: education (negocio.json, familia "educacao") is warm and trust.
export const MOODS = ["calm", "warm", "trust", "bold", "elegant", "energetic"];

// Shape. `original` is what today's CSS already looks like (it sets nothing).
export const FORMA = {
  cantos: {
    original: "suaves",
    options: {
      retos: {
        vars: { "--radius-card": "6px", "--radius-img": "4px", "--radius-input": "6px" },
        // Corners the CSS writes as literals: the hero photo and its frame, the pledge
        // card, the FAQ cards, the service icons.
        css: "& .hero-media::before{border-radius:8px}& .hero-photo{border-radius:6px}& .hero-photo img{border-radius:4px}& .pledge,& .faq-item{border-radius:6px}& .icon-chip{border-radius:6px}",
      },
      suaves: {},
      redondos: {
        vars: { "--radius-card": "30px", "--radius-img": "24px", "--radius-input": "18px" },
        css: "& .hero-media::before{border-radius:36px}& .hero-photo{border-radius:34px}& .hero-photo img{border-radius:28px}& .pledge,& .faq-item{border-radius:24px}& .icon-chip{border-radius:20px}",
      },
    },
  },
  botoes: {
    original: "pilula",
    options: {
      pilula: {},
      suaves: { css: "& .btn{border-radius:12px}" },
      contorno: {
        css: "& .btn-primary{background:transparent;color:var(--teal);border-color:var(--teal)}& .btn-primary:hover{background:var(--teal);color:var(--paper)}",
      },
    },
  },
  densidade: {
    original: "normal",
    options: {
      // --pad-y is the vertical padding of every section (global.css), today
      // clamp(64px,8vw,110px).
      compacta: { vars: { "--pad-y": "clamp(48px,6vw,84px)" } },
      normal: {},
      arejada: { vars: { "--pad-y": "clamp(80px,10vw,140px)" } },
    },
  },
  // The sections' default scroll animation (Estilo, "Animação"). The options set nothing
  // here: ./animacoes.js draws them from <html data-forma-animacao>, and a section may
  // choose its own in the CMS's Estrutura panel. Keep the ids those of ANIMACOES.
  animacao: {
    original: "nenhuma",
    options: { nenhuma: {}, aparecer: {}, subir: {}, deslizar: {}, ampliar: {} },
  },
};

// The page's own colours, kept under other names so a dark section can give its white
// cards their usual colours back. Emitted with the dark scheme only.
const BASE_VARS = ":root{--ink-base:var(--ink);--body-base:var(--body);--teal-base:var(--teal);--mint-base:var(--mint);--paper-base:var(--paper)}";
// The white surfaces inside the designed sections (cards, the pledge, FAQ answers, the
// Google rating pill, the outline buttons, the photo viewer).
const WHITE_SURFACES = ":is(.svc-card,.testi-card,.testi-rating,.pledge,.faq-item,.btn-outline,.lightbox)";

// Colour schemes for a designed section, on its wrapper (data-esquema). The section's CSS
// reads --paper, --mint, --ink, --body and --teal directly, so redefining them reaches it.
export const ESQUEMAS = {
  clara: {
    nome: { pt: "Clara", en: "Light" },
    css: "section&{background-color:var(--paper)}",
    checks: [
      { fg: "--ink", bg: "--paper", min: 4.5, fgLabel: "Os títulos", bgLabel: "o fundo da secção clara" },
      { fg: "--body", bg: "--paper", min: 4.5, fgLabel: "O texto", bgLabel: "o fundo da secção clara" },
      { fg: "--teal", bg: "--paper", min: 4.5, fgLabel: "Os destaques", bgLabel: "o fundo da secção clara" },
    ],
  },
  suave: {
    nome: { pt: "Suave", en: "Soft" },
    css: "section&{background-color:var(--mint)}",
    checks: [
      { fg: "--ink", bg: "--mint", min: 4.5, fgLabel: "Os títulos", bgLabel: "o fundo da secção suave" },
      { fg: "--body", bg: "--mint", min: 4.5, fgLabel: "O texto", bgLabel: "o fundo da secção suave" },
      { fg: "--teal", bg: "--mint", min: 4.5, fgLabel: "Os destaques", bgLabel: "o fundo da secção suave" },
    ],
  },
  destaque: {
    nome: { pt: "Destaque", en: "Accent" },
    css: "section&{background-color:var(--yellow-soft)}",
    checks: [
      { fg: "--ink", bg: "--yellow-soft", min: 4.5, fgLabel: "Os títulos", bgLabel: "o fundo da secção em destaque" },
      { fg: "--body", bg: "--yellow-soft", min: 4.5, fgLabel: "O texto", bgLabel: "o fundo da secção em destaque" },
      { fg: "--teal", bg: "--yellow-soft", min: 4.5, fgLabel: "Os destaques", bgLabel: "o fundo da secção em destaque" },
    ],
  },
  escura: {
    nome: { pt: "Escura", en: "Dark" },
    vars: { "--paper": "var(--teal-900)", "--mint": "var(--teal-dark)", "--ink": "#FFFFFF", "--body": "var(--footer-text)", "--teal": "var(--yellow)" },
    css:
      BASE_VARS +
      "section&{background-color:var(--teal-900);color:var(--body)}" +
      `& ${WHITE_SURFACES}{--paper:var(--paper-base);--mint:var(--mint-base);--ink:var(--ink-base);--body:var(--body-base);--teal:var(--teal-base)}` +
      "& .btn-primary{color:var(--teal-900)}& .btn-primary:hover{background:var(--yellow-soft)}" +
      "& mark.hl{color:var(--yellow);background-size:0 0}",
    checks: [
      { fg: "#FFFFFF", bg: "--teal-900", min: 4.5, fgLabel: "Os títulos", bgLabel: "o fundo da secção escura" },
      { fg: "--footer-text", bg: "--teal-900", min: 4.5, fgLabel: "O texto", bgLabel: "o fundo da secção escura" },
      { fg: "--yellow", bg: "--teal-900", min: 4.5, fgLabel: "Os destaques e os links", bgLabel: "o fundo da secção escura" },
      { fg: "#FFFFFF", bg: "--teal-dark", min: 4.5, fgLabel: "O texto das etiquetas", bgLabel: "o fundo das etiquetas na secção escura" },
      { fg: "--teal-900", bg: "--yellow", min: 4.5, fgLabel: "O texto dos botões", bgLabel: "o botão principal na secção escura" },
      { fg: "--teal-900", bg: "--yellow-soft", min: 4.5, fgLabel: "O texto dos botões", bgLabel: "o botão principal ao passar o rato" },
    ],
  },
};

// Layout variants per section kind: the design as built first, then CSS over the same
// markup (no rebuild needed to preview). `&` is the section's wrapper.
export const VARIANTES = {
  hero: [
    { id: "imagem-direita", nome: { pt: "Fotografia à direita", en: "Photo on the right" } },
    // Wide screens only: on phones the photo is always first (Hero.astro).
    { id: "imagem-esquerda", nome: { pt: "Fotografia à esquerda", en: "Photo on the left" }, css: "@media (min-width:961px){& .hero-media{order:-1}}" },
  ],
  cartoes: [
    { id: "cartoes", nome: { pt: "Cartões em linha", en: "Cards in a row" } },
    { id: "duas-colunas", nome: { pt: "Cartões em duas colunas", en: "Cards in two columns" }, css: "@media (min-width:961px){& .card-grid{grid-template-columns:repeat(2,1fr)}}" },
    {
      id: "lista",
      nome: { pt: "Lista", en: "List" },
      css: "@media (min-width:601px){& .card-grid{grid-template-columns:1fr;gap:14px}& .svc-card{display:grid;grid-template-columns:56px 1fr auto;grid-template-areas:\"icon title more\" \"icon text more\";column-gap:20px;align-items:center}& .svc-card .icon-chip{grid-area:icon;margin:0}& .svc-card h3{grid-area:title;margin:0 0 4px}& .svc-card p{grid-area:text}& .svc-more{grid-area:more;margin:0;padding:0}}",
    },
  ],
};

// The designed sections that offer a scheme (and, for a kind, the variants above). Ids are
// the sections' anchors; each wrapper spreads sectionAttrs(aparencia, "<id>").
export const SECCOES = [
  { id: "topo", nome: { pt: "Início", en: "Top" }, tipo: "hero" },
  { id: "servicos", nome: { pt: "Serviços", en: "Services" }, tipo: "cartoes" },
  { id: "porque-nos", nome: { pt: "Porquê nós", en: "Why us" } },
  { id: "espaco", nome: { pt: "O espaço", en: "The space" } },
  { id: "testemunhos", nome: { pt: "Testemunhos", en: "Testimonials" } },
  { id: "faq", nome: { pt: "Perguntas", en: "Questions" } },
];

// Checked for every look and palette, on top of CONTRAST_CHECKS (text on derived shades).
export const LOOK_CHECKS = [
  { fg: "--body", bg: "--paper", min: 4.5, fgLabel: "O texto", bgLabel: "o fundo" },
  { fg: "--ink", bg: "--paper", min: 4.5, fgLabel: "Os títulos", bgLabel: "o fundo" },
  { fg: "--teal", bg: "--paper", min: 4.5, fgLabel: "Os links", bgLabel: "o fundo" },
  { fg: "#FFFFFF", bg: "--teal", min: 4.5, fgLabel: "O texto branco dos botões", bgLabel: "a cor principal" },
  { fg: "--ink", bg: "--yellow", min: 4.5, fgLabel: "Os títulos", bgLabel: "a cor de destaque" },
];

export const LOOKS = [
  {
    id: "bloco",
    nome: { pt: "Bloco de Notas", en: "Notebook" },
    descricao: { pt: "O desenho original: verde sereno e amarelo, letras modernas.", en: "The original design: calm green and yellow, modern type." },
    humor: ["trust", "warm"],
    cores: { principal: "#0E5F55", titulos: "#15322D", destaque: "#F6C544", fundo: "#FAF6EC", texto: "#3E4A46" },
    texto: { titulos: "bricolage", corpo: "hanken" },
    forma: { cantos: "suaves", botoes: "pilula", densidade: "normal" },
  },
  {
    id: "lapis-de-cor",
    nome: { pt: "Lápis de cor", en: "Coloured pencils" },
    descricao: { pt: "Azul e amarelo, letras arredondadas, cantos redondos.", en: "Blue and yellow, rounded type, round corners." },
    humor: ["warm", "energetic"],
    cores: { principal: "#1D5FA8", titulos: "#14304F", destaque: "#FFC93C", fundo: "#F6F9FD", texto: "#3A4656" },
    texto: { titulos: "nunito", corpo: "nunito" },
    forma: { cantos: "redondos", botoes: "pilula", densidade: "normal" },
  },
  {
    id: "recreio",
    nome: { pt: "Recreio", en: "Playtime" },
    descricao: { pt: "Laranja quente e creme, acolhedor e cheio de energia.", en: "Warm orange and cream, welcoming and lively." },
    humor: ["warm", "energetic"],
    cores: { principal: "#B4441A", titulos: "#3B1D10", destaque: "#FFC857", fundo: "#FFF8EF", texto: "#4A3B33" },
    texto: { titulos: "bricolage", corpo: "nunito" },
    forma: { cantos: "redondos", botoes: "pilula", densidade: "normal" },
  },
  {
    id: "biblioteca",
    nome: { pt: "Biblioteca", en: "Library" },
    descricao: { pt: "Bordeaux e dourado, títulos com serifa, sóbrio e sério.", en: "Burgundy and gold, serif headings, sober and serious." },
    humor: ["trust", "elegant"],
    cores: { principal: "#7A2638", titulos: "#2B1218", destaque: "#E2B85C", fundo: "#FBF7F2", texto: "#44383B" },
    texto: { titulos: "lora", corpo: "hanken" },
    forma: { cantos: "retos", botoes: "suaves", densidade: "arejada" },
  },
  {
    id: "sereno",
    nome: { pt: "Sereno", en: "Serene" },
    descricao: { pt: "Azul-petróleo calmo, letra neutra, muito espaço.", en: "Calm petrol blue, neutral type, lots of space." },
    humor: ["calm", "trust"],
    cores: { principal: "#1F5C73", titulos: "#132B36", destaque: "#F2C94C", fundo: "#F5F8F9", texto: "#384850" },
    texto: { titulos: "inter", corpo: "inter" },
    forma: { cantos: "suaves", botoes: "suaves", densidade: "arejada" },
  },
];

// Colours only, to mix with any fonts ("Só cores"). The looks' colours are offered too.
export const PALETAS = [
  { id: "floresta", nome: { pt: "Floresta", en: "Forest" }, cores: { principal: "#2F6B3A", titulos: "#18291C", destaque: "#F2C14E", fundo: "#F6F7F1", texto: "#3B463D" } },
  { id: "ameixa", nome: { pt: "Ameixa", en: "Plum" }, cores: { principal: "#6B2F6B", titulos: "#2A1430", destaque: "#F4C25B", fundo: "#FAF6F9", texto: "#463B47" } },
];

// Font pairs only, to mix with any colours ("Só letras"). The looks' pairs are offered too.
export const PARES = [
  { id: "classico", nome: { pt: "Clássico", en: "Classic" }, texto: { titulos: "lora", corpo: "inter" } },
  { id: "amigavel", nome: { pt: "Amigável", en: "Friendly" }, texto: { titulos: "nunito", corpo: "hanken" } },
  { id: "neutro", nome: { pt: "Neutro", en: "Neutral" }, texto: { titulos: "inter", corpo: "hanken" } },
];
