/**
 * Teialoom site kit: the page model (ROADMAP Phase 7, SITE-CONTRACT 6d). A page is an
 * ordered list of sections, every one of them, core sections included:
 *
 *   "seccoes": [
 *     { "tipo": "hero", "id": "topo", "titulo": "…", … },
 *     { "tipo": "servicos", "id": "servicos", "layout": "bento", … },
 *     { "tipo": "contactos", "id": "contactos", … }
 *   ]
 *
 * Each item is { tipo, id, layout?, oculta?, animacao?, mostrar?, fundo?, ...the fields of its kind }:
 *   tipo    the section kind (KINDS below): hero, numeros, servicos, porque-nos, galeria,
 *           testemunhos, blog, perguntas, contactos, the trade blocks (blocks.js) and the
 *           library kinds (texto, texto-imagem, cta, citacao, pontos);
 *   id      required and unique on the page: the section's anchor (#id) and its key.
 *           Lower-case letters, digits and hyphens, starting with a letter;
 *   layout  optional: one of the kind's layouts. Empty or absent, the design's choice
 *           (src/designs/<id>.js `layouts`), else the kind's first layout;
 *   oculta  optional: true hides the section on the live site (kept in the file).
 *   animacao optional: its scroll animation, "" = the site's default, "nenhuma" or an id
 *           of animacoes.js ANIMACOES (the CMS's Estrutura panel writes it).
 *   mostrar  optional: "" (everywhere), "computador" or "telemovel" (./fundos.js)
 *   fundo    optional: its own background, { tipo: "cor" | "foto" | "video", … } (./fundos.js)
 *
 * Keys. Every text, photo and list of a section is tagged under the section's id, not its
 * place in the list: `seccoes.@<id>.<field>`, e.g.
 * `src/content/pages/home.json#seccoes.@topo.titulo`. A path segment `@<id>` selects the
 * item of that array whose `id` is <id> (teia-cms lib/visual/json-path.ts, verify-cms.mjs),
 * so moving a section changes the list's order and no key: drafts, element styles
 * (aparencia-elementos.json) and change requests stay with their section.
 *
 * Bloco de Notas: the kit's page.js with this site's changes, all in "Bloco de Notas" below
 * (SITE_CORE, the trade blocks it offers, its library defaults): fields its designs draw
 * that the kit's kinds lack (the headline's last words, a second paragraph, photo
 * captions, yellow avatars), the services section whose cards are the services collection
 * (src/content/servicos), a third blog layout and the six trade blocks of a tutoring
 * centre (src/data/sections.js). Unlike the kit's copy it imports sections.js, which reads
 * the services, so it is not pure.
 */
import { BLOCK_OF_KIND, BLOCK_SECTION_TYPES, PLACEHOLDER_PHOTO, formProblems, list, shapeProblems } from "./blocks.js";
import { LIBRARY_DEFAULTS, TRADE_KINDS } from "./sections.js";
import { animationProblem } from "./animacoes.js";
import { fundoProblems, mostrarProblem } from "./fundos.js";
import { KIT_LAYOUTS } from "../designs/kit/index.js";

export const PAGE_PATH = "seccoes";
export const ID_PATTERN = /^[a-z][a-z0-9-]*$/;

// ---- Thumbnails (the CMS's picker; same look as sections.js) ------------------------------
const svg = (body) =>
  `<svg viewBox="0 0 120 72" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="72" rx="6" fill="#f3faf8"/>${body}</svg>`;
const ln = (x, y, w, c = "#9fb8b2") => `<rect x="${x}" y="${y}" width="${w}" height="4" rx="2" fill="${c}"/>`;
const bx = (x, y, w, h, c = "#cfe6e0", extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${c}"${extra}/>`;
const dark = "#1f4e47";
const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");

const BUTTON = (texto, estilo, destino) => ({ texto, estilo, destino });

// ---- The core kinds -------------------------------------------------------------------------
// Each: tipo, nome {pt, en}, label and description (the CMS's picker, in Portuguese),
// layouts [{ id, nome, thumb }] (the first is the default when a design names none),
// shape (blocks.js field specs), defaults (a new section's values), and:
//   required  the CMS refuses to remove the last section of this kind
//   max       at most this many on a page (the CMS refuses to add or duplicate past it)
//   menu      the header shows a link to the first section of this kind, labelled by
//             textos.json `menu.<tipo>`
const CORE = [
  {
    tipo: "hero",
    nome: { pt: "Topo", en: "Hero" },
    description: "O título da página, um texto curto, botões e uma fotografia.",
    max: 1,
    layouts: [
      { id: "dividido", nome: { pt: "Fotografia ao lado", en: "Split" }, thumb: svg(ln(10, 20, 44, dark) + ln(10, 30, 40) + ln(10, 38, 36) + bx(10, 48, 20, 8, "#2b8a7a") + bx(64, 10, 46, 52)) },
      { id: "fotografia", nome: { pt: "Fotografia inteira", en: "Full-bleed photo" }, thumb: svg(bx(0, 0, 120, 72, "#5f7f78") + ln(12, 36, 56, "#fff") + ln(12, 46, 40, "#e8f0ee") + bx(12, 54, 20, 8, "#f2c94c")) },
      { id: "titulo", nome: { pt: "Título grande", en: "Big headline" }, thumb: svg(bx(10, 10, 90, 9, dark) + bx(10, 22, 64, 9, dark) + ln(10, 42, 44) + ln(10, 50, 38) + bx(66, 40, 44, 26)) },
      { id: "cartao", nome: { pt: "Cartão sobre a fotografia", en: "Card over photo" }, thumb: svg(bx(0, 0, 120, 72, "#9fb8b2") + bx(10, 14, 58, 44, "#fff") + ln(16, 22, 40, dark) + ln(16, 32, 44) + bx(16, 44, 18, 7, "#2b8a7a")) },
    ],
    shape: {
      antetitulo: "text?", titulo: "text", destaque: "text?", texto: "text?",
      chips: list({ texto: "text" }, 0, 4), botoes: "buttons", imagem: "image", alt: "alt",
    },
    defaults: {
      antetitulo: "", titulo: "Um título claro sobre o que faz", destaque: "", texto: "Uma ou duas frases sobre o negócio e para quem é.",
      chips: [{ texto: "Primeira vantagem" }], botoes: [BUTTON("Contacte-nos", "principal", { tipo: "seccao", seccao: "contactos" })],
      imagem: PLACEHOLDER_PHOTO, alt: "Descreva a fotografia",
    },
  },
  {
    tipo: "numeros",
    nome: { pt: "Números", en: "Numbers" },
    description: "Três ou quatro números que dão confiança: anos, clientes, avaliação.",
    layouts: [
      { id: "faixa", nome: { pt: "Cartões numa faixa", en: "Cards in a band" }, thumb: svg(bx(0, 18, 120, 36, "#e7f0ec") + rep(4, (i) => bx(8 + i * 27, 24, 23, 24, "#fff") + ln(12 + i * 27, 30, 12, dark) + ln(12 + i * 27, 40, 15))) },
      { id: "filete", nome: { pt: "Linha de factos", en: "Ruled facts" }, thumb: svg(`<rect x="8" y="22" width="104" height="1" fill="${dark}"/><rect x="8" y="50" width="104" height="1" fill="${dark}"/>` + rep(4, (i) => ln(12 + i * 26, 30, 14, dark) + ln(12 + i * 26, 40, 18))) },
      { id: "blocos", nome: { pt: "Blocos de cor", en: "Colour blocks" }, thumb: svg(rep(4, (i) => bx(8 + i * 27, 16, 23, 40, i % 2 ? "#f2c94c" : dark) + ln(12 + i * 27, 26, 12, i % 2 ? dark : "#fff"))) },
    ],
    shape: { titulo: "text?", stats: list({ valor: "text", sufixo: "text?", rotulo: "text" }, 2, 6) },
    defaults: { titulo: "", stats: [{ valor: "10", sufixo: "+", rotulo: "Anos de experiência" }, { valor: "500", sufixo: "", rotulo: "Clientes" }, { valor: "4,9", sufixo: "★", rotulo: "Avaliação no Google" }] },
  },
  {
    // The services kind is the trade block of blocks.js (same fields), with layouts.
    tipo: "servicos",
    menu: true,
    layouts: [
      { id: "cartoes", nome: { pt: "Cartões", en: "Cards" }, thumb: svg(rep(3, (i) => bx(10 + i * 34, 20, 30, 42, "#fff", ' stroke="#cfe6e0"') + ln(14 + i * 34, 26, 18, dark) + ln(14 + i * 34, 34, 22))) },
      { id: "linhas", nome: { pt: "Linhas com fotografia", en: "Rows with photos" }, thumb: svg(bx(10, 10, 46, 24) + ln(64, 16, 36, dark) + ln(64, 24, 44) + bx(64, 40, 46, 24) + ln(10, 46, 36, dark) + ln(10, 54, 44)) },
      { id: "bento", nome: { pt: "Grelha de blocos", en: "Bento grid" }, thumb: svg(bx(8, 8, 50, 56, dark) + bx(62, 8, 23, 26, "#e7f0ec") + bx(89, 8, 23, 26, "#f2c94c") + bx(62, 38, 50, 26, "#fff", ' stroke="#cfe6e0"')) },
    ],
  },
  {
    tipo: "porque-nos",
    nome: { pt: "Porquê nós", en: "Why us" },
    description: "As razões para escolher o negócio, com um compromisso em destaque.",
    menu: true,
    layouts: [
      { id: "cartoes", nome: { pt: "Cartões", en: "Cards" }, thumb: svg(ln(10, 10, 44, dark) + rep(3, (i) => bx(10 + i * 34, 22, 30, 40, "#fff", ' stroke="#cfe6e0"') + `<circle cx="${18 + i * 34}" cy="31" r="4" fill="#2b8a7a"/>` + ln(14 + i * 34, 40, 20, dark))) },
      { id: "lista", nome: { pt: "Lista numerada", en: "Numbered list" }, thumb: svg(ln(10, 12, 40, dark) + ln(10, 20, 34) + rep(3, (i) => ln(62, 14 + i * 18, 8, "#2b8a7a") + ln(74, 14 + i * 18, 34, dark) + ln(74, 21 + i * 18, 28))) },
      { id: "painel", nome: { pt: "Painel escuro", en: "Dark panel" }, thumb: svg(bx(6, 6, 108, 60, dark) + ln(14, 16, 40, "#fff") + rep(2, (r) => rep(2, (c) => ln(14 + c * 50, 32 + r * 16, 8, "#f2c94c") + ln(26 + c * 50, 32 + r * 16, 30, "#cfe6e0")))) },
    ],
    shape: {
      antetitulo: "text?", titulo: "text", intro: "text?",
      razoes: list({ titulo: "text", texto: "text" }, 1, 8),
      compromissoTitulo: "text?", compromisso: "text?", imagem: "image?", alt: "alt?",
    },
    defaults: {
      antetitulo: "", titulo: "Porquê escolher-nos", intro: "",
      razoes: [{ titulo: "Primeira razão", texto: "Explique numa frase." }, { titulo: "Segunda razão", texto: "Explique numa frase." }, { titulo: "Terceira razão", texto: "Explique numa frase." }],
      compromissoTitulo: "", compromisso: "", imagem: "", alt: "",
    },
  },
  {
    tipo: "galeria",
    nome: { pt: "Galeria", en: "Gallery" },
    description: "Fotografias do trabalho, do espaço ou da equipa.",
    menu: true,
    layouts: [
      { id: "grelha", nome: { pt: "Grelha", en: "Grid" }, thumb: svg(ln(10, 10, 40, dark) + rep(6, (i) => bx(10 + (i % 3) * 34, 20 + Math.floor(i / 3) * 24, 30, 20))) },
      { id: "mosaico", nome: { pt: "Mosaico", en: "Mosaic" }, thumb: svg(bx(8, 8, 52, 56) + bx(64, 8, 48, 26) + bx(64, 38, 22, 26) + bx(90, 38, 22, 26)) },
      { id: "faixa", nome: { pt: "Faixa que desliza", en: "Scrolling strip" }, thumb: svg(ln(10, 10, 40, dark) + rep(4, (i) => bx(10 + i * 34, 22, 30, 40))) },
    ],
    shape: { antetitulo: "text?", titulo: "text", intro: "text?", fotos: list({ src: "image", alt: "alt" }, 1, 16), automatico: "bool?" },
    defaults: { antetitulo: "", titulo: "O nosso trabalho", intro: "", fotos: [{ src: PLACEHOLDER_PHOTO, alt: "Descreva a fotografia" }, { src: PLACEHOLDER_PHOTO, alt: "Descreva a fotografia" }, { src: PLACEHOLDER_PHOTO, alt: "Descreva a fotografia" }] },
  },
  {
    tipo: "testemunhos",
    nome: { pt: "Testemunhos", en: "Testimonials" },
    description: "O que dizem os clientes, com o nome de cada um.",
    menu: true,
    layouts: [
      { id: "cartoes", nome: { pt: "Cartões", en: "Cards" }, thumb: svg(ln(35, 10, 50, dark) + rep(3, (i) => bx(10 + i * 34, 22, 30, 40, "#fff", ' stroke="#cfe6e0"') + ln(14 + i * 34, 30, 22) + ln(14 + i * 34, 38, 18) + ln(14 + i * 34, 52, 14, dark))) },
      { id: "destaque", nome: { pt: "Uma citação em destaque", en: "Featured quote" }, thumb: svg(`<text x="10" y="34" font-size="30" fill="#f2c94c" font-family="Georgia">“</text>` + bx(28, 18, 82, 7, dark) + bx(28, 29, 70, 7, dark) + ln(28, 44, 30) + ln(10, 58, 46) + ln(64, 58, 46)) },
      { id: "faixa", nome: { pt: "Blocos de cor", en: "Colour tiles" }, thumb: svg(bx(8, 12, 50, 48, dark) + bx(62, 12, 50, 22, "#f2c94c") + bx(62, 38, 50, 22, "#e7f0ec")) },
    ],
    shape: { antetitulo: "text?", titulo: "text", testemunhos: list({ texto: "text", nome: "text", detalhe: "text?" }, 1, 9) },
    defaults: { antetitulo: "", titulo: "O que dizem os clientes", testemunhos: [{ texto: "Escreva aqui o que o cliente disse.", nome: "Nome do cliente", detalhe: "" }] },
  },
  {
    tipo: "blog",
    nome: { pt: "Blog", en: "Blog" },
    description: "Os artigos mais recentes do blog.",
    menu: true,
    max: 1,
    layouts: [
      { id: "cartoes", nome: { pt: "Cartões com fotografia", en: "Cards with photos" }, thumb: svg(ln(10, 10, 40, dark) + rep(3, (i) => bx(10 + i * 34, 20, 30, 20) + ln(10 + i * 34, 46, 26, dark) + ln(10 + i * 34, 54, 20))) },
      { id: "lista", nome: { pt: "Lista com datas", en: "List with dates" }, thumb: svg(ln(10, 10, 40, dark) + rep(3, (i) => `<rect x="10" y="${22 + i * 16}" width="100" height="1" fill="#9fb8b2"/>` + ln(10, 26 + i * 16, 14) + ln(30, 26 + i * 16, 60, dark))) },
    ],
    shape: { antetitulo: "text?", titulo: "text", intro: "text?", quantos: "select:2|3|4", rotuloTodos: "text?" },
    defaults: { antetitulo: "", titulo: "Do nosso blog", intro: "", quantos: "3", rotuloTodos: "Ver todos os artigos" },
  },
  {
    tipo: "perguntas",
    nome: { pt: "Perguntas frequentes", en: "FAQ" },
    description: "Perguntas e respostas que abrem ao clicar.",
    menu: true,
    layouts: [
      { id: "acordeao", nome: { pt: "Abrir e fechar", en: "Accordion" }, thumb: svg(ln(35, 10, 50, dark) + rep(3, (i) => bx(14, 22 + i * 15, 92, 11, "#fff", ' stroke="#cfe6e0"'))) },
      { id: "colunas", nome: { pt: "Título ao lado", en: "Heading beside" }, thumb: svg(bx(10, 12, 36, 7, dark) + ln(10, 24, 30) + rep(4, (i) => `<rect x="56" y="${16 + i * 13}" width="56" height="1" fill="#9fb8b2"/>` + ln(56, 20 + i * 13, 40, dark))) },
      { id: "cartoes", nome: { pt: "Respostas à vista", en: "Open cards" }, thumb: svg(ln(35, 8, 50, dark) + rep(4, (i) => bx(10 + (i % 2) * 52, 18 + Math.floor(i / 2) * 26, 48, 22, "#e7f0ec") + ln(14 + (i % 2) * 52, 24 + Math.floor(i / 2) * 26, 30, dark))) },
    ],
    shape: { antetitulo: "text?", titulo: "text", intro: "text?", itens: list({ q: "text", a: "text" }, 1, 20) },
    defaults: { antetitulo: "", titulo: "Perguntas frequentes", intro: "", itens: [{ q: "Nova pergunta", a: "Escreva a resposta" }] },
  },
  {
    tipo: "contactos",
    nome: { pt: "Contactos", en: "Contacts" },
    description: "Como chegar ao negócio: telefone, email, morada e horário (de «O meu negócio»).",
    required: true,
    max: 1,
    menu: true,
    layouts: [
      { id: "colunas", nome: { pt: "Duas colunas", en: "Two columns" }, thumb: svg(ln(10, 14, 40, dark) + ln(10, 24, 44) + bx(10, 34, 22, 8, "#2b8a7a") + bx(62, 10, 48, 52, "#fff", ' stroke="#cfe6e0"') + rep(3, (i) => ln(68, 20 + i * 12, 34))) },
      { id: "banda", nome: { pt: "Faixa escura", en: "Dark band" }, thumb: svg(bx(6, 8, 108, 56, dark) + ln(14, 18, 40, "#fff") + ln(14, 28, 50, "#cfe6e0") + bx(14, 40, 22, 8, "#f2c94c") + rep(3, (i) => ln(74, 18 + i * 12, 30, "#cfe6e0"))) },
      { id: "centrado", nome: { pt: "Ao centro", en: "Centred" }, thumb: svg(ln(35, 12, 50, dark) + ln(30, 22, 60) + `<rect x="10" y="34" width="100" height="1" fill="${dark}"/>` + rep(3, (i) => ln(14 + i * 34, 42, 26, dark) + ln(14 + i * 34, 50, 22))) },
    ],
    shape: { antetitulo: "text?", titulo: "text", texto: "text?", botoes: "buttons" },
    defaults: {
      antetitulo: "", titulo: "Fale connosco", texto: "Ligue, envie uma mensagem ou passe por cá.",
      botoes: [BUTTON("Ligar", "principal", { tipo: "telefone" }), BUTTON("WhatsApp", "contorno", { tipo: "whatsapp" })],
    },
  },
];

// ---- Bloco de Notas ---------------------------------------------------------------------------
// What this site changes in the core kinds, merged over CORE above (shape and defaults
// replace the kit's; layouts, when given, too). Every field here is one a design draws.
const BLOCO_PHOTO = "/img/sala-de-estudo.webp";
const SITE_CORE = {
  hero: {
    // `depois`: the headline's words after the highlighted ones ("simples" + "."), and
    // `texto2`: an optional second paragraph.
    shape: {
      antetitulo: "text?", titulo: "text", destaque: "text?", depois: "text?", texto: "text?", texto2: "text?",
      chips: list({ texto: "text" }, 0, 4), botoes: "buttons", imagem: "image", alt: "alt",
    },
    defaults: {
      antetitulo: "", titulo: "Um título claro sobre o centro", destaque: "", depois: "", texto: "Uma ou duas frases sobre o centro e para quem é.", texto2: "",
      chips: [{ texto: "Primeira vantagem" }], botoes: [BUTTON("Contacte-nos", "principal", { tipo: "seccao", seccao: "contactos" })],
      imagem: BLOCO_PHOTO, alt: "Sala de estudo com mesas de trabalho, quadro e boa luz natural",
    },
  },
  servicos: {
    // The cards are the services collection (src/content/servicos, one page each), edited
    // in Serviços; the section holds its heading. One per page.
    nome: { pt: "Serviços", en: "Services" },
    description: "Os serviços do centro, cada um com a sua página (editam-se em Serviços).",
    max: 1,
    shape: { antetitulo: "text?", titulo: "text", intro: "text?", texto: "text?" },
    defaults: { antetitulo: "Serviços", titulo: "Tudo o que o seu filho precisa", intro: "", texto: "" },
  },
  galeria: {
    // `legenda`: the short caption the photo viewer shows (some designs print it);
    // `grande`: a wide photo.
    shape: { antetitulo: "text?", titulo: "text", intro: "text?", fotos: list({ src: "image", alt: "alt", legenda: "text?", grande: "bool?" }, 1, 16), automatico: "bool?" },
    defaults: {
      antetitulo: "", titulo: "O nosso espaço", intro: "",
      fotos: [
        { src: "/img/sala-de-estudo.webp", alt: "Sala de estudo com mesas de trabalho, quadro e boa luz natural", legenda: "Sala de estudo", grande: false },
        { src: "/img/sala-de-convivio.webp", alt: "Sala de convívio com matraquilhos, sofás e paredes coloridas", legenda: "Sala de convívio", grande: false },
        { src: "/img/zona-de-informatica.webp", alt: "Zona de informática com computadores para os alunos", legenda: "Zona de informática", grande: false },
      ],
    },
  },
  testemunhos: {
    // `amarelo`: the initials' circle in the secondary colour.
    shape: { antetitulo: "text?", titulo: "text", testemunhos: list({ texto: "text", nome: "text", amarelo: "bool?" }, 1, 9) },
    defaults: { titulo: "O que dizem as famílias", testemunhos: [{ texto: "Escreva aqui o que a família disse.", nome: "Nome", amarelo: false }] },
  },
  blog: {
    // The three latest articles; the link to all of them is textos.json botoes.verTodosArtigos.
    layouts: [
      ...CORE.find((k) => k.tipo === "blog").layouts,
      { id: "grelha", nome: { pt: "Cartões arredondados", en: "Rounded cards" }, thumb: svg(ln(35, 10, 50, dark) + rep(3, (i) => bx(10 + i * 34, 22, 30, 42, "#fff", ' stroke="#cfe6e0"') + bx(13 + i * 34, 25, 24, 16) + bx(14 + i * 34, 46, 14, 5, "#e7f0ec") + ln(14 + i * 34, 54, 20, dark))) },
    ],
    shape: { antetitulo: "text?", titulo: "text", intro: "text?" },
    defaults: { antetitulo: "Blog", titulo: "Ideias para estudar melhor", intro: "" },
  },
  perguntas: {
    defaults: { antetitulo: "", titulo: "Perguntas frequentes", itens: [{ q: "Nova pergunta", a: "Escreva a resposta" }] },
  },
  contactos: {
    // Address, phone, email and hours come from «O meu negócio»; the buttons and the
    // form's labels from textos.json (contacto).
    shape: { antetitulo: "text?", titulo: "text", texto: "text?" },
    defaults: { antetitulo: "Contactos", titulo: "Venha conhecer-nos", texto: "Marque uma visita sem compromisso." },
  },
};
for (const k of CORE) Object.assign(k, SITE_CORE[k.tipo] ?? {});
// The layouts the kit's designs bring (src/designs/kit/index.js, copied by the kit's
// sync-designs script), after this site's: every layout can be chosen in every design. This
// site's own designs draw a layout they have no component for in their own layout for the
// kind (src/designs/layouts.js layoutFor).
for (const k of CORE) k.layouts = [...k.layouts, ...(KIT_LAYOUTS[k.tipo] ?? []).filter((l) => !k.layouts.some((m) => m.id === l.id))];
// ------------------------------------------------------------------------------------------------

// The library kinds (SITE-CONTRACT 6c) as page sections: one layout each.
const LIBRARY = [
  {
    tipo: "texto-imagem", nome: { pt: "Texto e imagem", en: "Text and image" }, description: "Um título, um parágrafo e uma fotografia ao lado.",
    shape: { titulo: "text", texto: "text", imagem: "image", alt: "alt", lado: "select:direita|esquerda" },
    defaults: { titulo: "Novo título", texto: "Escreva aqui o texto desta secção.", imagem: PLACEHOLDER_PHOTO, alt: "Descreva a fotografia", lado: "direita" },
  },
  { tipo: "texto", nome: { pt: "Só texto", en: "Text" }, description: "Um título e um ou dois parágrafos, ao centro.", shape: { titulo: "text", texto: "text" }, defaults: { titulo: "Novo título", texto: "Escreva aqui o texto desta secção." } },
  {
    tipo: "cta", nome: { pt: "Chamada para ação", en: "Call to action" }, description: "Uma frase forte e botões (marcar, ligar, ver serviços).",
    shape: { titulo: "text", texto: "text?", botoes: "buttons" },
    defaults: { titulo: "Pronto para começar?", texto: "Fale connosco hoje.", botoes: [BUTTON("Contactar", "principal", { tipo: "seccao", seccao: "contactos" })] },
  },
  { tipo: "citacao", nome: { pt: "Citação", en: "Quote" }, description: "Uma frase em destaque, com quem a disse.", shape: { texto: "text", autor: "text" }, defaults: { texto: "Uma frase que vale a pena destacar.", autor: "Nome" } },
  { tipo: "pontos", nome: { pt: "Lista de pontos", en: "Points" }, description: "Um título e pontos curtos, com um visto.", shape: { titulo: "text", itens: list({ texto: "text" }, 1, 12) }, defaults: { titulo: "Novo título", itens: [{ texto: "Primeiro ponto" }, { texto: "Segundo ponto" }] } },
];

const LIB_THUMBS = {
  "texto-imagem": svg(ln(10, 18, 40, dark) + ln(10, 30, 46) + ln(10, 38, 42) + bx(66, 12, 44, 48)),
  texto: svg(ln(35, 18, 50, dark) + ln(20, 32, 80) + ln(24, 40, 72) + ln(30, 48, 60)),
  cta: svg(bx(10, 12, 100, 48, dark) + ln(30, 24, 60, "#fff") + bx(34, 38, 24, 10, "#f2c94c") + bx(62, 38, 24, 10, "#fff")),
  citacao: svg(`<text x="16" y="38" font-size="30" fill="#f2c94c" font-family="Georgia">“</text>` + ln(34, 26, 70, dark) + ln(34, 34, 60, dark) + ln(34, 48, 30)),
  pontos: svg(ln(10, 10, 40, dark) + rep(3, (i) => `<circle cx="16" cy="${26 + i * 14}" r="4" fill="#2b8a7a"/>` + ln(26, 24 + i * 14, 60))),
};

const ONE_LAYOUT = [{ id: "padrao", nome: { pt: "Padrão", en: "Standard" } }];

// ---- Every kind, in the picker's order -------------------------------------------------------
const trade = Object.fromEntries(BLOCK_SECTION_TYPES.map((t) => [t.tipo, t]));
const fromTrade = (t, extra = {}) => ({
  tipo: t.tipo,
  nome: { pt: t.label, en: t.en ?? t.block },
  description: t.description,
  thumb: t.thumb,
  shape: t.shape,
  defaults: t.defaults,
  // A trade kind has one layout unless it lists its own (blocks.js HISTORIA_LAYOUTS).
  layouts: t.layouts ?? ONE_LAYOUT,
  ...(t.check ? { check: t.check } : {}),
  ...extra,
});

// The building block (lib/trades BLOCK_IDS in the CMS) of the core kinds blocks.js does not map.
const CORE_BLOCKS = { hero: "hero", testemunhos: "reviews", blog: "news", contactos: "location" };

export const KINDS = [
  ...CORE.map((k) => {
    const base = trade[k.tipo] ? fromTrade(trade[k.tipo]) : {};
    return { ...base, ...k, thumb: k.thumb ?? base.thumb ?? k.layouts[0].thumb, label: (k.nome ?? base.nome).pt };
  }),
  // Bloco de Notas: the trade blocks it offers (sections.js), not all of the kit's.
  ...TRADE_KINDS.filter((t) => !CORE.some((k) => k.tipo === t.tipo)).map((t) => ({ ...fromTrade(t), label: t.label })),
  ...LIBRARY.map((k) => ({ ...k, defaults: { ...k.defaults, ...LIBRARY_DEFAULTS[k.tipo] }, label: k.nome.pt, thumb: LIB_THUMBS[k.tipo], layouts: ONE_LAYOUT })),
].map((k) => ({ ...k, block: BLOCK_OF_KIND[k.tipo] ?? CORE_BLOCKS[k.tipo] }));

export const kindOf = (tipo) => KINDS.find((k) => k.tipo === tipo) ?? null;
export const CORE_KINDS = CORE.map((k) => k.tipo);

/** The layout a section is drawn with: its own `layout`, else the design's, else the kind's first. */
export const layoutOf = (item, designLayouts = {}) => {
  const kind = kindOf(item?.tipo);
  if (!kind) return null;
  const ids = kind.layouts.map((l) => l.id);
  if (typeof item.layout === "string" && ids.includes(item.layout)) return item.layout;
  const chosen = designLayouts?.[kind.tipo];
  return ids.includes(chosen) ? chosen : ids[0];
};

/** The tag path of a section and its fields: seccoes.@<id>[.rest]. */
export const sectionPath = (id, rest = "") => `${PAGE_PATH}.@${id}${rest ? `.${rest}` : ""}`;

// ---- Checks ----------------------------------------------------------------------------------
const COMMON = ["tipo", "id", "layout", "oculta", "animacao", "mostrar", "fundo"];

/** Problems with one section, as short English lines (build log, tests). [] when fine. */
export const sectionProblems = (item, where = "section") => {
  if (!item || typeof item !== "object" || Array.isArray(item)) return [`${where}: must be an object`];
  const kind = kindOf(item.tipo);
  if (!kind) return [`${where}.tipo: unknown kind ${JSON.stringify(item.tipo)}`];
  const problems = shapeProblems(kind.shape, item, where, COMMON);
  if (kind.check) problems.push(...kind.check(item, where));
  if (typeof item.id !== "string" || !ID_PATTERN.test(item.id)) problems.push(`${where}.id: required, lower-case letters, digits and hyphens, starting with a letter`);
  if (item.layout !== undefined && item.layout !== "" && !kind.layouts.some((l) => l.id === item.layout)) problems.push(`${where}.layout: "${item.layout}" is not a layout of ${kind.tipo} (${kind.layouts.map((l) => l.id).join(", ")})`);
  if (item.oculta !== undefined && typeof item.oculta !== "boolean") problems.push(`${where}.oculta: must be true or false`);
  const animation = animationProblem(item, where);
  if (animation) problems.push(animation);
  const mostrar = mostrarProblem(item, where);
  if (mostrar) problems.push(mostrar);
  problems.push(...fundoProblems(item, where));
  // F6: a form's own rules (field names unique and allowed, options for a choice).
  if (item.tipo === "formulario") problems.push(...formProblems(item, where));
  return problems;
};

/**
 * Problems with a whole page list: each section, unique ids, required kinds and maxima.
 * `required: false` for the client's own pages (src/data/pages.js): a kind is required on
 * the home page only.
 */
export const pageProblems = (seccoes, where = "seccoes", { required = true } = {}) => {
  if (!Array.isArray(seccoes)) return [`${where}: must be a list`];
  const problems = [];
  const ids = new Set();
  const counts = {};
  seccoes.forEach((item, i) => {
    problems.push(...sectionProblems(item, `${where}.${i}`));
    if (item && typeof item.id === "string") {
      if (ids.has(item.id)) problems.push(`${where}.${i}.id: "${item.id}" is used twice`);
      ids.add(item.id);
    }
    if (item && typeof item.tipo === "string") counts[item.tipo] = (counts[item.tipo] ?? 0) + 1;
  });
  for (const k of KINDS) {
    if (required && k.required && !counts[k.tipo]) problems.push(`${where}: a ${k.tipo} section is required`);
    if (k.max && counts[k.tipo] > k.max) problems.push(`${where}: at most ${k.max} ${k.tipo} section${k.max > 1 ? "s" : ""}`);
  }
  return problems;
};

/**
 * The sections to draw, in order: [{ item, kind, id }]. A section with an unknown kind, a
 * bad or repeated id, or past its kind's maximum is left out (pageProblems names it); a
 * hidden one is left out of a live build and kept, marked, in a preview build.
 */
export const pageSections = (seccoes, { preview = false } = {}) => {
  const out = [];
  const ids = new Set();
  const counts = {};
  for (const item of Array.isArray(seccoes) ? seccoes : []) {
    const kind = kindOf(item?.tipo);
    if (!kind || typeof item.id !== "string" || !ID_PATTERN.test(item.id) || ids.has(item.id)) continue;
    counts[kind.tipo] = (counts[kind.tipo] ?? 0) + 1;
    if (kind.max && counts[kind.tipo] > kind.max) continue;
    ids.add(item.id);
    if (item.oculta === true && !preview) continue;
    out.push({ item, kind, id: item.id });
  }
  return out;
};

/** The section ids of a page, for button destinations (destinations.js PAGES). */
export const sectionIds = (seccoes) => pageSections(seccoes, { preview: true }).map((s) => s.id);

// ---- The manifest (preview builds only, src/components/page/PageManifest.astro) --------------
/**
 * What the CMS needs to drive the section list and the layout pickers. `required: false`
 * for the client's own pages, where no kind is required (the home page keeps its contacts).
 */
export const kindsManifest = ({ required = true } = {}) =>
  KINDS.map((k) => ({
    tipo: k.tipo,
    nome: k.nome,
    label: k.label,
    description: k.description,
    thumb: k.thumb,
    block: k.block ?? null,
    required: required && Boolean(k.required),
    max: k.max ?? null,
    core: CORE_KINDS.includes(k.tipo),
    layouts: k.layouts.map((l) => ({ id: l.id, nome: l.nome, ...(l.thumb ? { thumb: l.thumb } : {}) })),
    defaults: k.defaults,
  }));
