/**
 * The section library (Teialoom CMS 1.10.0). A client adds sections of these kinds to
 * the homepage, between the designed ones, from the visual editor or the form editor
 * (home.json `seccoesExtra`). The designed sections stay as they are; only these move.
 *
 * Each extra section is { tipo, depois, id?, ...its fields }. `depois` names the designed
 * section it follows (ANCHORS). `id`, when set, is the anchor a button can point at;
 * without it the section is `#seccao-<n>`.
 *
 * `defaults` is what a new section starts with (the CMS reads it from the preview's
 * manifest); `thumb` is the picture in the CMS's picker. With no extra sections the live
 * page is exactly as before.
 */
import home from "../content/pages/home.json";

export const SECTIONS_FILE = "src/content/pages/home.json";
export const SECTIONS_PATH = "seccoesExtra";

export const ANCHORS = [
  { id: "topo", label: "Início" },
  { id: "numeros", label: "Números" },
  { id: "servicos", label: "Serviços" },
  { id: "porque-nos", label: "Porquê nós" },
  { id: "espaco", label: "O espaço" },
  { id: "testemunhos", label: "Testemunhos" },
  { id: "blog", label: "Blog" },
  { id: "faq", label: "Perguntas" },
  { id: "contactos", label: "Contactos" },
];

const svg = (body) =>
  `<svg viewBox="0 0 120 72" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="72" rx="6" fill="#f3faf8"/>${body}</svg>`;
const line = (x, y, w, c = "#9fb8b2") => `<rect x="${x}" y="${y}" width="${w}" height="4" rx="2" fill="${c}"/>`;

export const SECTION_TYPES = [
  {
    tipo: "texto-imagem",
    label: "Texto e imagem",
    description: "Um título, um parágrafo e uma fotografia ao lado.",
    thumb: svg(line(10, 18, 40, "#1f4e47") + line(10, 30, 46) + line(10, 38, 42) + line(10, 46, 30) + `<rect x="66" y="12" width="44" height="48" rx="5" fill="#cfe6e0"/>`),
    defaults: { titulo: "Novo título", texto: "Escreva aqui o texto desta secção.", imagem: "/img/sala-de-estudo.webp", alt: "", lado: "direita" },
  },
  {
    tipo: "texto",
    label: "Só texto",
    description: "Um título e um ou dois parágrafos, ao centro.",
    thumb: svg(line(35, 18, 50, "#1f4e47") + line(20, 32, 80) + line(24, 40, 72) + line(30, 48, 60)),
    defaults: { titulo: "Novo título", texto: "Escreva aqui o texto desta secção." },
  },
  {
    tipo: "galeria",
    label: "Galeria",
    description: "Um título e uma grelha de fotografias.",
    thumb: svg(line(10, 10, 40, "#1f4e47") + [0, 1, 2].map((i) => `<rect x="${10 + i * 34}" y="22" width="30" height="40" rx="4" fill="#cfe6e0"/>`).join("")),
    defaults: { titulo: "Novo título", fotos: [{ src: "/img/sala-de-estudo.webp", alt: "" }, { src: "/img/sala-de-convivio.webp", alt: "" }, { src: "/img/zona-de-informatica.webp", alt: "" }] },
  },
  {
    tipo: "perguntas",
    label: "Perguntas",
    description: "Perguntas e respostas que abrem ao clicar.",
    thumb: svg(line(35, 10, 50, "#1f4e47") + [0, 1, 2].map((i) => `<rect x="14" y="${22 + i * 15}" width="92" height="11" rx="3" fill="#fff" stroke="#cfe6e0"/>`).join("")),
    defaults: { titulo: "Perguntas frequentes", itens: [{ q: "Nova pergunta", a: "Escreva a resposta" }] },
  },
  {
    tipo: "cta",
    label: "Chamada para ação",
    description: "Uma frase forte e botões (marcar, ligar, ver serviços).",
    thumb: svg(`<rect x="10" y="12" width="100" height="48" rx="6" fill="#1f4e47"/>` + line(30, 24, 60, "#fff") + `<rect x="34" y="38" width="24" height="10" rx="5" fill="#f2c94c"/><rect x="62" y="38" width="24" height="10" rx="5" fill="#fff"/>`),
    defaults: { titulo: "Pronto para começar?", texto: "Fale connosco e marque uma visita.", botoes: [{ texto: "Contactar", estilo: "principal", destino: { tipo: "seccao", seccao: "contactos" } }] },
  },
  {
    tipo: "citacao",
    label: "Citação",
    description: "Uma frase em destaque, com quem a disse.",
    thumb: svg(`<text x="16" y="38" font-size="30" fill="#f2c94c" font-family="Georgia">“</text>` + line(34, 26, 70, "#1f4e47") + line(34, 34, 60, "#1f4e47") + line(34, 48, 30)),
    defaults: { texto: "Uma frase que vale a pena destacar.", autor: "Nome" },
  },
  {
    tipo: "pontos",
    label: "Lista de pontos",
    description: "Um título e pontos curtos, com um visto.",
    thumb: svg(line(10, 10, 40, "#1f4e47") + [0, 1, 2].map((i) => `<circle cx="16" cy="${26 + i * 14}" r="4" fill="#2b8a7a"/>` + line(26, 24 + i * 14, 60)).join("")),
    defaults: { titulo: "Novo título", itens: [{ texto: "Primeiro ponto" }, { texto: "Segundo ponto" }] },
  },
];

export const extraSections = Array.isArray(home.seccoesExtra) ? home.seccoesExtra : [];
export const sectionId = (item, index) => (item && typeof item.id === "string" && item.id.trim()) || `seccao-${index + 1}`;
