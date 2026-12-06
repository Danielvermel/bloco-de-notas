/**
 * Teialoom site kit: "Página de links" (gap check G6), a link-in-bio page at /links for an
 * Instagram or TikTok profile, in the site's own design: the logo, the business's name, a
 * short line, a list of big buttons and the social icons. No header, no menu, no footer
 * columns, no floating WhatsApp button.
 *
 * Data: src/content/site.json `links` (the CMS's "Página de links" screen saves it as one
 * draft row of kind "setting", like the menu and the WhatsApp button):
 *
 *   { "ativo": true, "titulo": "", "frase": "", "foto": "",
 *     "botoes": [{ "texto": "Marcar pelo WhatsApp", "destino": { "tipo": "whatsapp" } }],
 *     "redes": true, "noindex": false }
 *
 *   ativo    the page exists on the live site (off or missing: no /links page at all)
 *   titulo   the name at the top (empty: the business's name)
 *   frase    a short line under it (empty: none)
 *   foto     the round picture (empty: the logo, else the initials)
 *   botoes   1 to LINKS_LIMITS.buttons buttons, each with a destination (SITE-CONTRACT 7)
 *   redes    show the profile's social icons (negocio.json `redes`)
 *   noindex  keep the page out of Google and the sitemap
 *
 * Plain JS with no imports, used by the kit (src/pages/[ligacoes].astro) and by the CMS
 * (lib/links/rules.ts), so a value the CMS saves is a value the site draws.
 */

export const LINKS_KEY = "links";
export const LINKS_PATH = "/links";
export const LINKS_LIMITS = { buttons: 12, label: 60, title: 60, line: 160 };
// Where a button may go: everything a button can, except "a section of this page" (the
// links page has no sections).
export const LINKS_DESTINATIONS = ["pagina", "pagina-seccao", "artigo", "externo", "telefone", "whatsapp", "email"];

const isObj = (v) => Boolean(v) && typeof v === "object" && !Array.isArray(v);
const line = (v, max) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");
const PHOTO = /^(\/(?!\/)[^\s"'<>]*|https:\/\/[^\s"'<>]+)$/;
const SECTION_ID = /^[a-z][a-z0-9-]*$/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const EXTERNAL = /^(https:\/\/[^\s"'<>]+|mailto:[^\s"'<>@]+@[^\s"'<>]+|tel:\+?[0-9 ()-]{6,20})$/;

/** A new links page: off, with the two buttons most businesses want. */
export const defaultLinks = () => ({
  ativo: false,
  titulo: "",
  frase: "",
  foto: "",
  botoes: [
    { texto: "Visitar o site", destino: { tipo: "pagina", pagina: "/" } },
    { texto: "Enviar mensagem no WhatsApp", destino: { tipo: "whatsapp" } },
  ],
  redes: true,
  noindex: false,
});

/** Why a destination cannot be used on the links page: "" when fine, else a code. */
export const linkDestinationProblem = (d) => {
  if (!isObj(d) || typeof d.tipo !== "string") return "missing";
  if (!LINKS_DESTINATIONS.includes(d.tipo)) return "type";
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
 *   botoes            "none" (no button) | "too-many"
 *   botoes.N.texto    "empty"
 *   botoes.N.destino  a linkDestinationProblem code
 *   foto              "photo" (not a site path or an https address)
 * Buttons with a problem are kept in `value` (the CMS shows them to be fixed) and left out
 * by `linksToDraw`.
 */
export const normalizeLinks = (raw) => {
  const r = isObj(raw) ? raw : {};
  const problems = [];
  const foto = typeof r.foto === "string" ? r.foto.trim() : "";
  if (foto && !PHOTO.test(foto)) problems.push({ path: "foto", code: "photo" });
  const list = Array.isArray(r.botoes) ? r.botoes : [];
  if (list.length > LINKS_LIMITS.buttons) problems.push({ path: "botoes", code: "too-many" });
  const botoes = list.slice(0, LINKS_LIMITS.buttons).map((b, i) => {
    const texto = line(isObj(b) ? b.texto : "", LINKS_LIMITS.label);
    const d = isObj(b) ? b.destino : null;
    const code = linkDestinationProblem(d);
    if (!texto) problems.push({ path: `botoes.${i}.texto`, code: "empty" });
    if (code) problems.push({ path: `botoes.${i}.destino`, code });
    return { texto, destino: code ? (isObj(d) && typeof d.tipo === "string" ? { ...d } : { tipo: "pagina", pagina: "/" }) : cleanDestination(d) };
  });
  if (r.ativo === true && botoes.length === 0) problems.push({ path: "botoes", code: "none" });
  return {
    value: {
      ativo: r.ativo === true,
      titulo: line(r.titulo, LINKS_LIMITS.title),
      frase: line(r.frase, LINKS_LIMITS.line),
      foto: problems.some((p) => p.path === "foto") ? "" : foto,
      botoes,
      redes: r.redes !== false,
      noindex: r.noindex === true,
    },
    problems,
  };
};

/** The buttons the page draws: those with a text and a usable destination. */
export const linksToDraw = (raw) => {
  const { value } = normalizeLinks(raw);
  return value.botoes.filter((b) => b.texto && !linkDestinationProblem(b.destino));
};

/**
 * Is there a /links page in this build? On a live build only when it is switched on; a
 * preview build always draws it (the CMS shows it while it is being written).
 */
export const linksPageBuilt = (raw, { preview = false } = {}) => preview || (isObj(raw) && raw.ativo === true);

/** Does the sitemap list /links? When it is on and not hidden from Google. */
export const linksInSitemap = (raw) => isObj(raw) && raw.ativo === true && raw.noindex !== true;
