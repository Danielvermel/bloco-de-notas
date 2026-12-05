/**
 * Teialoom site kit: this build's languages (F19, src/data/idiomas.js has the rules). Reads
 * src/content/idiomas.json and the translated copies under src/content/i18n/, once per build.
 * With no idiomas.json (every site before F19) IDIOMAS is [] and nothing changes: no
 * switcher, no /<lang>/ pages, no hreflang.
 *
 *   IDIOMAS                 the languages turned on, e.g. ["en"]
 *   langOf(path)            the language of a page's path ("/en/sobre-nos" -> "en", else "pt")
 *   localize(lang, file, data)  { data, file, translated, has(path) }: the original with the
 *                           translation's words, and the file the page's text tags point to
 *   textosFor / siteFor / avisosFor(lang)  the same for those files
 *   legalOwnText(lang, id)  the client's own translation of a legal page, or ""
 *   existsIn(lang, path)    whether the Portuguese page at `path` has a page in `lang`
 *   hrefIn(lang, href)      the page's address in `lang` when it has one, else as it is
 *   alternatesOf(path)      [{ lang, path }] of a page in every language it exists in
 *   TRANSLATED_POSTS        articles with their own file in a language
 *
 * Bloco de Notas: the articles are the blog collection's (src/data/posts.js POSTS, the
 * published ones), and its service pages (/servicos/<slug>, src/content/servicos/<slug>.json)
 * exist in a language once they have a translated copy (src/content/i18n/<lang>/servicos/).
 */
import textos from "../content/textos.json";
import { SITE, TEXTOS } from "./cms.js";
import { LEGAL_PAGES } from "./legal.js";
import { POSTS } from "./posts.js";
import { PAGES_BUILT } from "./site-pages.js";
import {
  IDIOMAS_FILE, LANGUAGE_CODES, SOURCE_LANG, langOfPath, localizedPath, normalizeIdiomas, overlayTranslation, hasTextAt, stripLangPath,
  translationFileOf, uiWords,
} from "./idiomas.js";

const first = (files) => Object.values(files)[0] ?? null;
const idiomasFiles = import.meta.glob("../content/idiomas.json", { eager: true, import: "default" });
const siteFiles = import.meta.glob("../content/site.json", { eager: true, import: "default" });
const avisosFiles = import.meta.glob("../content/avisos.json", { eager: true, import: "default" });
const i18nFiles = import.meta.glob("../content/i18n/*/**/*.json", { eager: true, import: "default" });
const i18nPosts = import.meta.glob("../content/i18n/*/blog/*.md", { eager: true });
const SERVICE_SLUGS = Object.keys(import.meta.glob("../content/servicos/*.json")).map((f) => f.split("/").pop().replace(/\.json$/, ""));

/** The languages this site has besides Portuguese ([] without idiomas.json). */
export const IDIOMAS = normalizeIdiomas(first(idiomasFiles));
export { IDIOMAS_FILE };

// Repository path -> parsed copy ("src/content/i18n/en/pages/home.json").
const COPIES = new Map(Object.entries(i18nFiles).map(([rel, data]) => [`src/content/${rel.replace(/^\.\.\/content\//, "")}`, data]));

/** The language of a page's path among this site's ("pt" when it has none). */
export const langOf = (path) => (IDIOMAS.length ? langOfPath(path, IDIOMAS) : SOURCE_LANG);
/** The Portuguese path of a page's path: "/en/sobre-nos" -> "/sobre-nos". */
export const sourcePath = (path) => (IDIOMAS.length ? stripLangPath(path, IDIOMAS) : path);

/** The translated copy of `file` in `lang`, or null. */
export const copyOf = (lang, file) => {
  if (!IDIOMAS.includes(lang)) return null;
  const tf = translationFileOf(lang, file);
  const data = tf ? COPIES.get(tf) : null;
  return data && typeof data === "object" ? { file: tf, data } : null;
};

/**
 * A content file in `lang`: the original with the copy's words, and `file`, the copy's path
 * (src/content/i18n/<lang>/…), even before the copy exists: the page's text tags always edit
 * the translation, never the Portuguese. Publish starts a missing copy from the original's
 * shape (the CMS, lib/idiomas). has(path): whether the copy has that key.
 */
export const localize = (lang, file, data) => {
  const tf = lang === SOURCE_LANG || !IDIOMAS.includes(lang) ? null : translationFileOf(lang, file);
  if (!tf) return { data, file, translated: false, has: () => false };
  const copy = copyOf(lang, file);
  if (!copy) return { data, file: tf, translated: false, has: () => false };
  return { data: overlayTranslation(data, copy.data), file: copy.file, translated: true, has: (p) => hasTextAt(copy.data, p) || hasKeyAt(copy.data, p) };
};

// Whether a key exists in the copy at all (an empty translated text still has its key).
const hasKeyAt = (root, path) => {
  let node = root;
  for (const seg of String(path).split(".")) {
    if (Array.isArray(node)) {
      const i = /^\d+$/.test(seg) ? Number(seg) : node.findIndex((x) => x && typeof x === "object" && `@${x.id}` === seg);
      if (i < 0 || i >= node.length) return false;
      node = node[i];
    } else if (node && typeof node === "object") {
      if (!Object.prototype.hasOwnProperty.call(node, seg)) return false;
      node = node[seg];
    } else return false;
  }
  return node !== undefined;
};

/**
 * For DesignPage: which file each section's text tags point to: the copy, for every section
 * (one added in Portuguese since the translation gets its key in the copy at Publish).
 */
export const sectionFileOf = (loc, originalFile) => () => loc.file || originalFile;

export const textosFor = (lang) => localize(lang, TEXTOS, textos);
export const siteFor = (lang) => localize(lang, SITE, first(siteFiles) ?? {});
export const avisosFor = (lang) => {
  const avisos = first(avisosFiles);
  return avisos ? localize(lang, "src/content/avisos.json", avisos).data : null;
};

/** The client's own translation of a legal page's text (src/content/i18n/<lang>/paginas-legais.json textos.<id>), or "". */
export const legalOwnText = (lang, id) => {
  const copy = copyOf(lang, "src/content/paginas-legais.json");
  const v = copy?.data?.textos?.[id];
  return typeof v === "string" ? v.trim() : "";
};

// ---- articles in another language: src/content/i18n/<lang>/blog/<slug>.md -------------------
// Only for an article that exists in Portuguese and is shown by this build (posts.js POSTS);
// its date, photo, sources and photo credit are the Portuguese one's, its title, summary and
// body its own (`imageAlt` too when it has one).
const fmString = (fm, key) => (typeof fm?.[key] === "string" ? fm[key].trim() : "");
export const TRANSLATED_POSTS = Object.entries(i18nPosts).flatMap(([p, mod]) => {
  const m = p.match(/\/i18n\/([a-z]{2})\/blog\/([^/]+)\.md$/);
  if (!m || !IDIOMAS.includes(m[1])) return [];
  const pt = POSTS.find((x) => x.slug === m[2]);
  if (!pt) return [];
  const fm = mod.frontmatter || {};
  return [{
    lang: m[1],
    file: `src/content/i18n/${m[1]}/blog/${m[2]}.md`,
    body: typeof mod.rawContent === "function" ? mod.rawContent() : "",
    post: { ...pt, title: fmString(fm, "title") || pt.title, description: fmString(fm, "description") || pt.description, imageAlt: fmString(fm, "imageAlt") || pt.imageAlt, Content: mod.Content },
  }];
});
const postIn = (lang, slug) => TRANSLATED_POSTS.find((t) => t.lang === lang && t.post.slug === slug) ?? null;

// ---- where pages exist ------------------------------------------------------------------------
const clean = (p) => (String(p || "/").replace(/[?#].*$/, "").replace(/\.html$/, "").replace(/\/index$/, "").replace(/\/+$/, "") || "/");
const LEGAL_PATHS = new Set(LEGAL_PAGES.map((p) => p.path));

/** The client's pages that have a translation in `lang` (built ones only). */
export const pagesIn = (lang) => PAGES_BUILT.filter((p) => Boolean(copyOf(lang, p.file)));

/** Whether the Portuguese page at `path` has a page in `lang`. */
export const existsIn = (lang, path) => {
  if (lang === SOURCE_LANG) return true;
  if (!IDIOMAS.includes(lang)) return false;
  const p = clean(path);
  if (p === "/" || LEGAL_PATHS.has(p)) return true;
  const page = PAGES_BUILT.find((x) => x.path === p);
  if (page) return Boolean(copyOf(lang, page.file));
  const post = p.match(/^\/blog\/([^/]+)$/);
  if (post) return Boolean(postIn(lang, post[1]));
  const service = p.match(/^\/servicos\/([^/]+)$/);
  if (service) return SERVICE_SLUGS.includes(service[1]) && Boolean(copyOf(lang, `src/content/servicos/${service[1]}.json`));
  return false;
};

/** A link's address in `lang` when its page exists there, else the Portuguese one (never a broken link). */
export const hrefIn = (lang, href) => {
  if (lang === SOURCE_LANG || typeof href !== "string" || !href.startsWith("/") || href.startsWith("//")) return href;
  return existsIn(lang, href) ? localizedPath(href, lang) : href;
};

/** The page at `path` (any language) in every language it exists in: [{ lang, path }], Portuguese first. */
export const alternatesOf = (path) => {
  const pt = clean(sourcePath(path));
  return [SOURCE_LANG, ...IDIOMAS].filter((l) => existsIn(l, pt)).map((l) => ({ lang: l, path: l === SOURCE_LANG ? pt : localizedPath(pt, l) }));
};

/**
 * The language switcher's choices for the page at `path` (LangSwitch.astro): every language of
 * the site, Portuguese first, each linking to this page in that language, or to that
 * language's home page when this page has no version there. [{ code, href, current }]
 */
export const switchOptions = (path) => {
  const lang = langOf(path);
  const pt = clean(sourcePath(path));
  return [SOURCE_LANG, ...IDIOMAS].map((code) => ({
    code,
    href: existsIn(code, pt) ? (code === SOURCE_LANG ? pt : localizedPath(pt, code)) : code === SOURCE_LANG ? "/" : `/${code}`,
    current: code === lang,
  }));
};

/** An article's date in a language other than Portuguese ("5 December 2026"); blog.js dateLabel is the Portuguese one. */
export const dateIn = (lang, d) => {
  if (!(d instanceof Date) || Number.isNaN(d.getTime())) return "";
  const tag = ({ en: "en-GB", es: "es-ES", fr: "fr-FR" })[lang] ?? "pt-PT";
  return new Intl.DateTimeFormat(tag, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(d);
};

/** The kit's own words for the page at `path`. */
export const wordsFor = (path) => uiWords(langOf(path));

export { LANGUAGE_CODES, localizedPath };
