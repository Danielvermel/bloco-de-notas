/**
 * Teialoom site kit: "Página não encontrada" (gap check G9), the 404 page the client edits
 * from the CMS's Páginas screen, drawn in the site's design (src/pages/404.astro).
 *
 * Data: src/content/site.json `erro404` (the CMS saves it as one draft row of kind
 * "setting", like the menu and the links page, published with everything else):
 *
 *   { "titulo": "Página não encontrada",
 *     "texto": "A página que procura não existe ou foi movida.",
 *     "botoes": [{ "texto": "Voltar ao início", "destino": { "tipo": "pagina", "pagina": "/" } }],
 *     "paginas": true }
 *
 *   titulo   the heading (empty: textos.json erro404.titulo)
 *   texto    the line under it (empty: none)
 *   botoes   0 to ERRO404_LIMITS.buttons buttons, each with a destination (SITE-CONTRACT 7)
 *   paginas  list the main pages under the buttons (the home page, the client's pages
 *            that are shown and not hidden from Google, and the blog when it has articles)
 *
 * No `erro404` key: the page is drawn from textos.json erro404 exactly as before (one button
 * home), so a site's live 404 does not change until the client saves this.
 *
 * Plain JS with no imports, used by the kit and by the CMS (lib/erro404/rules.ts), so a
 * value the CMS saves is a value the site draws.
 */

export const ERRO404_KEY = "erro404";
export const ERRO404_LIMITS = { buttons: 3, label: 40, title: 80, text: 300, pages: 8 };
// Where a button may go: everything a button can, except "a section of this page".
export const ERRO404_DESTINATIONS = ["pagina", "pagina-seccao", "artigo", "externo", "telefone", "whatsapp", "email"];

const isObj = (v) => Boolean(v) && typeof v === "object" && !Array.isArray(v);
const line = (v, max) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");
const SECTION_ID = /^[a-z][a-z0-9-]*$/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const EXTERNAL = /^(https:\/\/[^\s"'<>]+|mailto:[^\s"'<>@]+@[^\s"'<>]+|tel:\+?[0-9 ()-]{6,20})$/;

/** The page as the site draws it when site.json has no `erro404` (textos.json's words). */
export const defaultErro404 = (textos = {}) => {
  const t = isObj(textos) ? textos : {};
  return {
    titulo: line(t.titulo, ERRO404_LIMITS.title) || "Página não encontrada",
    texto: line(t.texto, ERRO404_LIMITS.text) || "A página que procura não existe ou foi movida.",
    botoes: [{ texto: line(t.botao, ERRO404_LIMITS.label) || "Voltar ao início", destino: { tipo: "pagina", pagina: "/" } }],
    paginas: false,
  };
};

/** Why a destination cannot be used on the 404 page: "" when fine, else a code. */
export const erro404DestinationProblem = (d) => {
  if (!isObj(d) || typeof d.tipo !== "string") return "missing";
  if (!ERRO404_DESTINATIONS.includes(d.tipo)) return "type";
  if (d.tipo === "pagina" && (typeof d.pagina !== "string" || !d.pagina.startsWith("/"))) return "page";
  if (d.tipo === "pagina-seccao") {
    if (typeof d.pagina !== "string" || !d.pagina.startsWith("/")) return "page";
    if (typeof d.seccao !== "string" || !SECTION_ID.test(d.seccao)) return "section";
  }
  if (d.tipo === "artigo" && (typeof d.artigo !== "string" || !SLUG.test(d.artigo))) return "article";
  if (d.tipo === "externo" && (typeof d.url !== "string" || !EXTERNAL.test(d.url.trim()))) return "url";
  return "";
};

const cleanDestination = (d) => {
  switch (d.tipo) {
    case "pagina": return { tipo: "pagina", pagina: d.pagina };
    case "pagina-seccao": return { tipo: "pagina-seccao", pagina: d.pagina, seccao: d.seccao };
    case "artigo": return { tipo: "artigo", artigo: d.artigo };
    case "externo": return { tipo: "externo", url: d.url.trim() };
    default: return { tipo: d.tipo };
  }
};

/**
 * The value cleaned (texts trimmed and cut to their limits, unknown keys dropped) and the
 * problems found, as { path, code }:
 *   titulo            "empty"
 *   botoes            "too-many"
 *   botoes.N.texto    "empty"
 *   botoes.N.destino  an erro404DestinationProblem code
 * Buttons with a problem are kept in `value` (the CMS shows them to be fixed) and left out
 * by `erro404ToDraw`.
 */
export const normalizeErro404 = (raw) => {
  const r = isObj(raw) ? raw : {};
  const problems = [];
  const titulo = line(r.titulo, ERRO404_LIMITS.title);
  if (!titulo) problems.push({ path: "titulo", code: "empty" });
  const list = Array.isArray(r.botoes) ? r.botoes : [];
  if (list.length > ERRO404_LIMITS.buttons) problems.push({ path: "botoes", code: "too-many" });
  const botoes = list.slice(0, ERRO404_LIMITS.buttons).map((b, i) => {
    const texto = line(isObj(b) ? b.texto : "", ERRO404_LIMITS.label);
    const d = isObj(b) ? b.destino : null;
    const code = erro404DestinationProblem(d);
    if (!texto) problems.push({ path: `botoes.${i}.texto`, code: "empty" });
    if (code) problems.push({ path: `botoes.${i}.destino`, code });
    return { texto, destino: code ? (isObj(d) && typeof d.tipo === "string" ? { ...d } : { tipo: "pagina", pagina: "/" }) : cleanDestination(d) };
  });
  return {
    value: {
      titulo,
      texto: typeof r.texto === "string" ? r.texto.replace(/[\r\n\t]+/g, " ").replace(/ {2,}/g, " ").trim().slice(0, ERRO404_LIMITS.text) : "",
      botoes,
      paginas: r.paginas === true,
    },
    problems,
  };
};

/**
 * What 404.astro draws: { titulo, texto, botoes (usable ones only), paginas, custom }.
 * `custom` is false when site.json has no erro404 (the page as before, textos.json's words).
 */
export const erro404ToDraw = (raw, textos = {}) => {
  if (!isObj(raw)) return { ...defaultErro404(textos), custom: false };
  const { value } = normalizeErro404(raw);
  return {
    titulo: value.titulo || defaultErro404(textos).titulo,
    texto: value.texto,
    botoes: value.botoes.filter((b) => b.texto && !erro404DestinationProblem(b.destino)),
    paginas: value.paginas,
    custom: true,
  };
};

/**
 * The automatic list of main pages: the home page, then the client's pages (given as
 * { path, titulo, hidden?, noindex? }, in the site's order) that are shown and not hidden
 * from Google, then the blog when it has articles; at most ERRO404_LIMITS.pages.
 */
export const mainPages = ({ homeLabel = "Página inicial", pages = [], blog = null } = {}) => {
  const out = [{ href: "/", texto: homeLabel }];
  for (const p of Array.isArray(pages) ? pages : []) {
    if (!isObj(p) || p.hidden || p.noindex || typeof p.path !== "string" || !p.path.startsWith("/")) continue;
    const texto = line(p.titulo, ERRO404_LIMITS.label * 2);
    if (texto && !out.some((o) => o.href === p.path)) out.push({ href: p.path, texto });
  }
  if (blog && typeof blog.texto === "string" && blog.texto.trim()) out.push({ href: "/blog", texto: line(blog.texto, ERRO404_LIMITS.label * 2) });
  return out.slice(0, ERRO404_LIMITS.pages);
};
