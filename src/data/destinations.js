/**
 * Button destinations, stored as data the CMS can offer pickers for, resolved to an
 * href at build:
 *
 *   { tipo: "seccao", seccao: "contactos" }                     a section of this page
 *   { tipo: "pagina", pagina: "/blog" }                          another page
 *   { tipo: "pagina-seccao", pagina: "/", seccao: "contactos" }  a section of a page
 *   { tipo: "artigo", artigo: "como-aprender-a-tabuada" }        a blog article
 *   { tipo: "externo", url: "https://..." }                      opens in a new tab
 *   { tipo: "telefone" } | { tipo: "whatsapp" } | { tipo: "email" }  from site.json
 *
 * A page or section that no longer exists is not a build failure: it logs a warning
 * and the button falls back to the page itself (the CMS flags it in its panel).
 *
 * F19 (Idiomas): on a page in another language (/en/...) a link stays in that language when
 * the page it goes to has a version there (/en/servicos/explicacoes, /en#contactos), else it
 * goes to the Portuguese page (src/data/idiomas-site.js hrefIn): never a broken link.
 */
import { negocio, services, site } from "./site.js";
import { legalPagesFor } from "./legal.js";
import home from "../content/pages/home.json";
import { sectionIds } from "./page.js";
import { withBlocks } from "./blocos-site.js";
import { PAGES_BUILT } from "./site-pages.js";
import { hrefIn, langOf, sourcePath } from "./idiomas-site.js";

const posts = Object.keys(import.meta.glob("../content/blog/*.md")).map((f) => f.split("/").pop().replace(/\.md$/, ""));

// The sections (ids) each kind of page has, as the components render them. The home
// page's are its section list's ids (home.json `seccoes`, src/data/page.js).
const HOME_SECTIONS = sectionIds(withBlocks(home.seccoes));
const SERVICE_SECTIONS = ["faq", "contactos", "escolas"];

export const PAGES = new Map([
  ["/", HOME_SECTIONS],
  ["/blog", ["topo"]],
  // The legal pages (src/pages/[...legal].astro).
  ...legalPagesFor(negocio).map((p) => [p.path, []]),
  ...services.map((s) => [`/servicos/${s.slug}`, SERVICE_SECTIONS]),
  ...posts.map((slug) => [`/blog/${slug}`, []]),
  // The client's own pages (src/data/site-pages.js, SITE-CONTRACT 6e), with their sections.
  ...PAGES_BUILT.map((p) => [p.path, sectionIds(withBlocks(p.data.seccoes))]),
]);

// The telefone, whatsapp and email destinations, and the number a button may show: from
// the business profile (src/content/negocio.json, contactos; SITE-CONTRACT 2c), through
// site.js. The kit's components (Buttons, the quote form) read them from here.
export const contact = {
  phoneHref: site.phoneHref,
  phoneSpoken: site.phoneSpoken,
  whatsapp: site.whatsapp,
  email: site.email,
};

const clean = (path) => (String(path || "/").replace(/\.html$/, "").replace(/\/index$/, "").replace(/\/+$/, "") || "/");
const warn = (where, message) => console.warn(`[destinos] ${where}: ${message}`);

/** -> { href, external } */
export function resolveDestination(destino, currentPath, where = "button") {
  const lang = langOf(currentPath);
  if (lang === "pt") return resolveIn(destino, currentPath, where);
  const out = resolveIn(destino, sourcePath(currentPath), where);
  return out.external ? out : { ...out, href: hrefIn(lang, out.href) };
}

function resolveIn(destino, currentPath, where) {
  const here = clean(currentPath);
  const d = destino && typeof destino === "object" ? destino : {};
  switch (d.tipo) {
    case "seccao": {
      const known = PAGES.get(here);
      if (known && !known.includes(d.seccao)) warn(where, `no section "${d.seccao}" on ${here}`);
      return { href: `#${d.seccao}`, external: false };
    }
    case "pagina": {
      const page = clean(d.pagina);
      if (!PAGES.has(page)) {
        warn(where, `no page ${page}; falling back to ${here}`);
        return { href: here, external: false };
      }
      return { href: page, external: false };
    }
    case "pagina-seccao": {
      const page = clean(d.pagina);
      if (!PAGES.has(page)) {
        warn(where, `no page ${page}; falling back to ${here}`);
        return { href: here, external: false };
      }
      if (!PAGES.get(page).includes(d.seccao)) {
        warn(where, `no section "${d.seccao}" on ${page}; linking to the page`);
        return { href: page, external: false };
      }
      return { href: page === here ? `#${d.seccao}` : `${page === "/" ? "/" : page}#${d.seccao}`, external: false };
    }
    case "artigo": {
      if (!posts.includes(d.artigo)) {
        warn(where, `no article "${d.artigo}"; linking to the blog`);
        return { href: "/blog", external: false };
      }
      return { href: `/blog/${d.artigo}`, external: false };
    }
    case "externo": {
      if (!/^(https:\/\/|mailto:|tel:)/.test(String(d.url || ""))) {
        warn(where, `invalid link "${d.url}"`);
        return { href: here, external: false };
      }
      return { href: d.url, external: d.url.startsWith("https://") };
    }
    case "telefone":
      return { href: contact.phoneHref, external: false };
    case "whatsapp":
      return { href: contact.whatsapp, external: true };
    case "email":
      return { href: `mailto:${contact.email}`, external: false };
    default:
      warn(where, `unknown destination ${JSON.stringify(destino)}`);
      return { href: here, external: false };
  }
}
