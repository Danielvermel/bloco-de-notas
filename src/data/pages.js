/**
 * Teialoom site kit: the client's own pages (Wix-class F1, SITE-CONTRACT 6e). Each page is
 * one JSON file in src/content/pages/ with the page model's section list:
 *
 *   src/content/pages/sobre-nos.json
 *   {
 *     "titulo": "Sobre nós",            the page's name (the CMS's list, the menu, the tab title)
 *     "endereco": "sobre-nos",          its address: /sobre-nos (lower-case letters, digits, hyphens)
 *     "escondida": false,               true: not on the live site (kept, drawn in preview builds)
 *     "noindex": false,                 true: "Esconder do Google" (noindex, left out of the sitemap)
 *     "seo": { "title": "", "description": "", "image": "" },
 *     "seccoes": [ …the page model's sections (src/data/page.js)… ]
 *   }
 *
 * A file is a page when it has a string `endereco` (home.json has none: it is the home page,
 * drawn by src/pages/index.astro). The address is a field, not the file name, so renaming a
 * page is one value in one file; the CMS names a new file after its first address.
 *
 * Pure: no content imports, so the CMS's tests can read it. src/data/site-pages.js reads the
 * files; src/pages/[pagina].astro draws them.
 */

export const PAGES_DIR = "src/content/pages";
export const ADDRESS_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const ADDRESS_MAX = 60;
export const TITLE_MAX = 80;

// Addresses a page may not take: the kit's own routes and folders, and names kept for
// later. The CMS reads this list from the capabilities manifest.
export const RESERVED_ADDRESSES = [
  "index", "home", "inicio", "blog", "404", "500", "rss", "rss-xml", "sitemap", "sitemap-xml", "robots", "robots-txt",
  "img", "_img", "fonts", "_astro", "favicon", "api", "admin", "cms", "stress", "servicos", "artigos", "pagina", "paginas",
  "privacidade", "cookies", "termos", "resolucao-de-litigios", "en", "es", "fr",
  // G5 and G6: the downloads folder (public/ficheiros) and the links page (/links).
  "ficheiros", "links",
];

/** "Sobre nós!" -> "sobre-nos" (empty when nothing usable is left). */
export const slugifyAddress = (value) =>
  String(value ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, ADDRESS_MAX)
    .replace(/-+$/g, "");

/** Why an address cannot be used, as a short English line, or null when it can. */
export const addressProblem = (endereco) => {
  if (typeof endereco !== "string" || !endereco) return "missing";
  if (endereco.length > ADDRESS_MAX) return "too long";
  if (!ADDRESS_PATTERN.test(endereco)) return "only lower-case letters, digits and single hyphens";
  if (RESERVED_ADDRESSES.includes(endereco)) return "reserved";
  return null;
};

export const isPageData = (data) => Boolean(data) && typeof data === "object" && !Array.isArray(data) && typeof data.endereco === "string";

/** The page's path on the site: "/sobre-nos". */
export const pagePath = (endereco) => `/${endereco}`;

/** Problems with one page file (not its sections: page.js pageProblems checks those). */
export const pageFileProblems = (data, where = "page") => {
  if (!isPageData(data)) return [`${where}: not a page (no endereco)`];
  const problems = [];
  const address = addressProblem(data.endereco);
  if (address) problems.push(`${where}.endereco: ${address}`);
  if (typeof data.titulo !== "string" || !data.titulo.trim()) problems.push(`${where}.titulo: required`);
  else if (data.titulo.length > TITLE_MAX) problems.push(`${where}.titulo: at most ${TITLE_MAX} characters`);
  for (const flag of ["escondida", "noindex"]) {
    if (data[flag] !== undefined && typeof data[flag] !== "boolean") problems.push(`${where}.${flag}: must be true or false`);
  }
  if (data.seo !== undefined && (typeof data.seo !== "object" || data.seo === null || Array.isArray(data.seo))) problems.push(`${where}.seo: must be an object`);
  if (!Array.isArray(data.seccoes)) problems.push(`${where}.seccoes: must be a list`);
  return problems;
};

/**
 * The pages to build, from [file, data] pairs (file names sorted, so the first file wins an
 * address two files claim). Each: { file, endereco, path, data, hidden, noindex }. Files that
 * are not pages are skipped silently; broken pages, reserved or repeated addresses are left
 * out and named in `problems`. A hidden page is left out of a live build and kept, marked,
 * in a preview build.
 */
export const sitePages = (entries, { preview = false } = {}) => {
  const pages = [];
  const problems = [];
  const taken = new Set();
  for (const [file, data] of [...entries].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))) {
    if (!isPageData(data)) continue;
    const issues = pageFileProblems(data, file);
    if (issues.length) {
      problems.push(...issues);
      continue;
    }
    if (taken.has(data.endereco)) {
      problems.push(`${file}.endereco: "${data.endereco}" is already used by another page`);
      continue;
    }
    taken.add(data.endereco);
    const hidden = data.escondida === true;
    if (hidden && !preview) continue;
    pages.push({ file, endereco: data.endereco, path: pagePath(data.endereco), data, hidden, noindex: data.noindex === true || hidden });
  }
  return { pages, problems };
};

/** The pages a sitemap lists: built, not hidden, not "Esconder do Google". */
export const sitemapPages = (pages) => pages.filter((p) => !p.hidden && !p.noindex);
