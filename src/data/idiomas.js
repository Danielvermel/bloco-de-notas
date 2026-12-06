/**
 * Teialoom site kit: other languages (Wix-class F19, "Idiomas"; SITE-CONTRACT 6h). Plain JS,
 * no content imports and no Astro or Node APIs: the CMS imports this file too (its
 * "Idiomas" screen and translation editor use the same rules), so keep it that way.
 *
 * The site is written in Portuguese. A client may add English, Spanish and French
 * (docs/plans/wix-class.md, Decision 6: English first). Translation is manual: the client
 * types it in the CMS; nothing here or there translates by machine.
 *
 *   src/content/idiomas.json          { "versao": 1, "idiomas": ["en", "es"] }
 *   src/content/i18n/<lang>/…         a translated copy of a content file, at the same path
 *                                     under src/content: pages/home.json, pages/<page>.json,
 *                                     textos.json, site.json (menu and footer), avisos.json,
 *                                     paginas-legais.json (the client's own legal texts)
 *   src/content/i18n/<lang>/blog/<slug>.md   optional: an article in that language
 *
 * A translated copy has the original's shape. Only its words are used: the page is drawn
 * from the Portuguese original (its sections, order, photos, links, dates), with each text
 * the copy has at the same key put in its place (overlayTranslation). So a section added
 * in Portuguese after the translation shows in Portuguese until it is translated, and a
 * photo changed in Portuguese changes in every language. Keys of list items with an `id`
 * (the page model's sections) match by id; other list items by position.
 *
 * Each copy carries `_traducao`: { "origem": "<the original's file>", "hash": "<the
 * original's words when the translation was saved>" } (textHash). The CMS says
 * "desatualizada" when the original's words have changed since.
 *
 * Pages in another language live at /<lang>/… with the same addresses (/en, /en/sobre-nos,
 * /en/privacidade, /en/blog/<slug>). The home page and the legal pages exist in every
 * language the site has; another page only once it has a translation; an article only once
 * it has its own file. A link to something not translated goes to the Portuguese page, so
 * nothing is ever a broken link.
 */

export const IDIOMAS_FILE = "src/content/idiomas.json";
export const IDIOMAS_VERSION = 1;
export const I18N_DIR = "src/content/i18n";
export const CONTENT_DIR = "src/content";
export const SOURCE_LANG = "pt";
export const META_KEY = "_traducao";

// RECONSTRUCTED after the worktree loss: the exact values of this list were not kept. Check
// hreflang/locale/short against what LangSwitch.astro and BaseLayout.astro expect.
export const LANGUAGES = [
  { code: "en", nome: "English", nomePt: "Inglês", hreflang: "en", locale: "en_GB", short: "EN" },
  { code: "es", nome: "Español", nomePt: "Espanhol", hreflang: "es", locale: "es_ES", short: "ES" },
  { code: "fr", nome: "Français", nomePt: "Francês", hreflang: "fr", locale: "fr_FR", short: "FR" },
];
export const SOURCE = { code: "pt", nome: "Português", nomePt: "Português", hreflang: "pt-PT", locale: "pt_PT", short: "PT" };
export const LANGUAGE_CODES = LANGUAGES.map((l) => l.code);
export const languageOf = (code) => (code === SOURCE_LANG ? SOURCE : LANGUAGES.find((l) => l.code === code) ?? null);

const isObj = (v) => Boolean(v) && typeof v === "object" && !Array.isArray(v);

/** idiomas.json -> the languages turned on, valid and without repeats, in the file's order. */
export const normalizeIdiomas = (raw) => {
  const list = isObj(raw) && Array.isArray(raw.idiomas) ? raw.idiomas : [];
  const out = [];
  for (const code of list) if (LANGUAGE_CODES.includes(code) && !out.includes(code)) out.push(code);
  return out;
};

// ------------------------------------------------------------------------------ files

/** "src/content/pages/home.json", "en" -> "src/content/i18n/en/pages/home.json" (null for a file outside src/content). */
export const translationFileOf = (lang, file) => {
  if (!LANGUAGE_CODES.includes(lang) || typeof file !== "string" || !file.startsWith(`${CONTENT_DIR}/`) || file.startsWith(`${I18N_DIR}/`)) return null;
  return `${I18N_DIR}/${lang}/${file.slice(CONTENT_DIR.length + 1)}`;
};

/** The language and original of a translated copy, or null: "src/content/i18n/en/textos.json" -> { lang: "en", source: "src/content/textos.json" }. */
export const parseTranslationFile = (file) => {
  if (typeof file !== "string" || !file.startsWith(`${I18N_DIR}/`)) return null;
  const rest = file.slice(I18N_DIR.length + 1);
  const slash = rest.indexOf("/");
  if (slash < 0) return null;
  const lang = rest.slice(0, slash);
  const tail = rest.slice(slash + 1);
  if (!LANGUAGE_CODES.includes(lang) || !tail || tail.split("/").some((p) => !p || p === "." || p === "..")) return null;
  return { lang, source: `${CONTENT_DIR}/${tail}` };
};

/** The original of a file: a translated copy's original, else the file itself. */
export const sourceFileOf = (file) => parseTranslationFile(file)?.source ?? file;

// ------------------------------------------------------------------------------ paths

/** "/sobre-nos", "en" -> "/en/sobre-nos"; "/" -> "/en"; "/#contactos" -> "/en#contactos". Portuguese paths stay as they are. */
export const localizedPath = (path, lang) => {
  const p = String(path || "/");
  if (!LANGUAGE_CODES.includes(lang) || !p.startsWith("/") || p.startsWith("//")) return p;
  const cut = p.search(/[?#]/);
  const base = cut < 0 ? p : p.slice(0, cut);
  const rest = cut < 0 ? "" : p.slice(cut);
  return `/${lang}${base === "/" ? "" : base}${rest}`;
};

/** The language of a path among those turned on: "/en/sobre-nos" -> "en"; anything else "pt". */
export const langOfPath = (path, langs = LANGUAGE_CODES) => {
  const m = String(path || "").match(/^\/([a-z]{2})(?:[/.#?]|$)/);
  return m && langs.includes(m[1]) ? m[1] : SOURCE_LANG;
};

/** "/en/sobre-nos" -> "/sobre-nos", "/en" or "/en.html" -> "/". */
export const stripLangPath = (path, langs = LANGUAGE_CODES) => {
  const p = String(path || "/");
  const lang = langOfPath(p, langs);
  if (lang === SOURCE_LANG) return p;
  const rest = p.slice(lang.length + 1).replace(/^\.html/, "");
  return rest === "" || rest.startsWith("#") || rest.startsWith("?") ? `/${rest}` : rest;
};

// ------------------------------------------------------------------------------ words

// Keys whose strings are never words to translate: ids, kinds, layouts, links, photos and
// settings. Strings that look like an address (/…, #…, https:, mailto:, tel:, an email) or
// have no letter at all ("45 €", "18") are left out too.
const NON_TEXT = new Set([
  META_KEY, "id", "tipo", "layout", "estilo", "endereco", "escondida", "noindex", "oculta", "animacao", "mostrar", "fundo", "destino", "pagina", "seccao", "artigo",
  "url", "href", "src", "imagem", "capa", "foto", "logo", "icone", "icon", "cor", "cores", "esquema", "variante",
  "formulario", "campo", "largura", "email", "telefone", "whatsapp", "placeId", "fonte", "nota", "de", "ate", "versao", "template",
  // F9 promotional pop-up (avisos.json popup): its settings
  "gatilho", "frequencia", "onde",
  // G7 countdown (avisos.json barra/popup .contagem, the contagem section): what happens when it ends
  "aoAcabar",
]);
const NON_TEXT_PREFIX = /^(imagem|link|cor|icone)/;
// An anchor ("#contactos") is an address; a Markdown heading ("## Privacidade") is words.
const ADDRESS_LIKE = /^(\/|https?:|mailto:|tel:|data:|www\.)|^#[^\s#]*$|^[^\s@]+@[^\s@]+\.[^\s@]+$/i;
const HAS_LETTER = /\p{L}/u;

/** Whether the string at `key` (in `holder`) is words a translator should see. */
export const isTextKey = (key, value, holder) => {
  if (typeof value !== "string" || typeof key !== "string") return false;
  if (NON_TEXT.has(key) || NON_TEXT_PREFIX.test(key) || key.endsWith("Foco")) return false;
  // A form field's `nome` is its machine name (the leads inbox keys answers by it).
  if (key === "nome" && isObj(holder) && "campo" in holder) return false;
  const v = value.trim();
  return v !== "" && HAS_LETTER.test(v) && !ADDRESS_LIKE.test(v);
};

const ID = /^[a-z][a-z0-9-]*$/;
const idOf = (item) => (isObj(item) && typeof item.id === "string" && ID.test(item.id) ? item.id : null);
// Ids must be unique in their list to be used as keys (else positions are).
const usableIds = (list) => {
  const ids = list.map(idOf);
  const seen = new Set();
  const dup = new Set();
  for (const id of ids) if (id) (seen.has(id) ? dup.add(id) : seen.add(id));
  return ids.map((id) => (id && !dup.has(id) ? id : null));
};

/**
 * Every text of a content value, in order: [{ path, value }], keys as the CMS's tags write
 * them ("seccoes.@topo.titulo", "seccoes.@servicos.servicos.0.texto", "menu.abrir").
 */
export const textFields = (value, prefix = "") => {
  const out = [];
  const walk = (node, path) => {
    if (Array.isArray(node)) {
      const ids = usableIds(node);
      node.forEach((item, i) => {
        const seg = ids[i] ? `@${ids[i]}` : String(i);
        const p = path ? `${path}.${seg}` : seg;
        // A list of plain strings (a quote form's service options): each by position.
        if (typeof item === "string") {
          if (isTextKey("item", item, null)) out.push({ path: p, value: item });
          return;
        }
        walk(item, p);
      });
      return;
    }
    if (!isObj(node)) return;
    for (const [key, child] of Object.entries(node)) {
      if (!path && key === META_KEY) continue;
      const p = path ? `${path}.${key}` : key;
      if (typeof child === "string") {
        if (isTextKey(key, child, node)) out.push({ path: p, value: child });
      } else if ((Array.isArray(child) || isObj(child)) && !NON_TEXT.has(key)) {
        walk(child, p);
      }
    }
  };
  walk(value, prefix);
  return out;
};

/** The value at a key ("seccoes.@topo.titulo"), or undefined. */
export const valueAt = (root, path) => {
  let node = root;
  for (const seg of String(path).split(".")) {
    if (Array.isArray(node)) {
      if (/^\d+$/.test(seg)) node = node[Number(seg)];
      else if (seg.startsWith("@")) {
        const ids = usableIds(node);
        const i = ids.indexOf(seg.slice(1));
        node = i >= 0 ? node[i] : undefined;
      } else return undefined;
    } else if (isObj(node)) {
      node = Object.prototype.hasOwnProperty.call(node, seg) ? node[seg] : undefined;
    } else return undefined;
  }
  return node;
};

/**
 * The original with the translation's words in place: a deep copy of `source` where each
 * text (isTextKey) is replaced by the translation's string at the same key when it has a
 * non-empty one. Everything else (structure, order, photos, links) is the original's.
 */
export const overlayTranslation = (source, translation) => {
  if (!isObj(translation) && !Array.isArray(translation)) return source;
  const walk = (src, tr) => {
    if (Array.isArray(src)) {
      const trList = Array.isArray(tr) ? tr : [];
      const srcIds = usableIds(src);
      const trIds = usableIds(trList);
      return src.map((item, i) => {
        const match = srcIds[i] ? trList[trIds.indexOf(srcIds[i])] : trList[i];
        if (typeof item === "string") return isTextKey("item", item, null) && typeof match === "string" && match.trim() ? match : item;
        return typeof item === "object" && item !== null ? walk(item, match) : item;
      });
    }
    if (!isObj(src)) return src;
    const t = isObj(tr) ? tr : {};
    const out = {};
    for (const [key, child] of Object.entries(src)) {
      if (typeof child === "string") {
        const v = t[key];
        out[key] = isTextKey(key, child, src) && typeof v === "string" && v.trim() ? v : child;
      } else if (child && typeof child === "object" && !NON_TEXT.has(key)) {
        out[key] = walk(child, t[key]);
      } else {
        out[key] = child;
      }
    }
    return out;
  };
  return walk(source, translation);
};

/**
 * A translated copy in the original's shape: a deep copy of `source` where each text is the
 * translation's string at the same key ("" when it has none), with `_traducao` from the
 * translation (or { origem, hash: textHash(source) } for a new one). Publish starts a copy
 * from this, so text edited in place lands at the right key; the CMS's translation editor
 * saves it.
 */
export const mirrorCopy = (source, translation, origem) => {
  const walk = (src, tr) => {
    if (Array.isArray(src)) {
      const trList = Array.isArray(tr) ? tr : [];
      const srcIds = usableIds(src);
      const trIds = usableIds(trList);
      return src.map((item, i) => {
        const match = srcIds[i] ? trList[trIds.indexOf(srcIds[i])] : trList[i];
        if (typeof item === "string") return isTextKey("item", item, null) ? (typeof match === "string" ? match : "") : item;
        return typeof item === "object" && item !== null ? walk(item, match) : item;
      });
    }
    if (!isObj(src)) return src;
    const t = isObj(tr) ? tr : {};
    const out = {};
    for (const [key, child] of Object.entries(src)) {
      if (key === META_KEY) continue;
      if (typeof child === "string") out[key] = isTextKey(key, child, src) ? (typeof t[key] === "string" ? t[key] : "") : child;
      else if (child && typeof child === "object" && !NON_TEXT.has(key)) out[key] = walk(child, t[key]);
      else out[key] = child;
    }
    return out;
  };
  const body = walk(isObj(source) ? source : {}, translation);
  const old = isObj(translation) && isObj(translation[META_KEY]) ? translation[META_KEY] : null;
  return { [META_KEY]: { origem: old && typeof old.origem === "string" ? old.origem : origem, hash: old && typeof old.hash === "string" ? old.hash : textHash(source) }, ...body };
};

/** Whether a translation has the text at `path` (a non-empty string). */
export const hasTextAt = (translation, path) => {
  const v = valueAt(translation, path);
  return typeof v === "string" && v.trim() !== "";
};

/**
 * A short fingerprint of the original's words (FNV-1a over each key and text, in order),
 * stored with a translation so the CMS can tell when the original changed since.
 */
export const textHash = (value) => {
  const parts = textFields(value).map((f) => `${f.path}\u0000${f.value}`);
  let h = 0x811c9dc5;
  for (const s of parts) {
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    h ^= 0x0a;
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return `t${parts.length}-${h.toString(16).padStart(8, "0")}`;
};

// ------------------------------------------------------------------------------ the kit's own words

// The few words the kit itself writes around the client's content, in each language. The
// client's words come from their translations; these are ours.
const UI = {
  pt: {
    skip: "Saltar para o conteúdo", language: "Idioma", languages: "Idiomas", main: "Principal", mainPhone: "Principal (telemóvel)",
    notice: "Aviso", close: "Fechar", updated: "Última atualização", legalOnlyPt: "",
    privacidade: "Política de privacidade", cookies: "Política de cookies", litigios: "Resolução alternativa de litígios", termos: "Termos e condições",
    consent: "Preferências de cookies", noCookies: "Este site não usa cookies", livro: "Livro de Reclamações", livroShort: ["Livro de", "Reclamações"], newTab: "(abre num novo separador)",
    cookiesIntro: "Com a sua autorização, este site usa", and: "e", cookiesRefuse: "Pode recusar sem perder nada do site.", learnMore: "Saber mais", refuse: "Recusar", accept: "Aceitar",
    back: "Todos os artigos", otherArticles: "Outros artigos",
  },
  en: {
    skip: "Skip to content", language: "Language", languages: "Languages", main: "Main", mainPhone: "Main (phone)",
    notice: "Notice", close: "Close", updated: "Last updated",
    legalOnlyPt: "This page is available in Portuguese only. The Portuguese text below is the one that applies.",
    privacidade: "Privacy policy", cookies: "Cookie policy", litigios: "Alternative dispute resolution", termos: "Terms and conditions",
    consent: "Cookie preferences", noCookies: "This site uses no cookies", livro: "Complaints Book (Livro de Reclamações)", livroShort: ["Complaints", "Book"], newTab: "(opens in a new tab)",
    cookiesIntro: "With your permission, this site uses", and: "and", cookiesRefuse: "You can refuse without losing anything on the site.", learnMore: "Learn more", refuse: "Refuse", accept: "Accept",
    back: "All articles", otherArticles: "Other articles",
  },
  es: {
    skip: "Saltar al contenido", language: "Idioma", languages: "Idiomas", main: "Principal", mainPhone: "Principal (móvil)",
    notice: "Aviso", close: "Cerrar", updated: "Última actualización",
    legalOnlyPt: "Esta página solo está disponible en portugués. El texto en portugués que figura a continuación es el que se aplica.",
    privacidade: "Política de privacidad", cookies: "Política de cookies", litigios: "Resolución alternativa de litigios", termos: "Términos y condiciones",
    consent: "Preferencias de cookies", noCookies: "Este sitio no usa cookies", livro: "Libro de Reclamaciones (Livro de Reclamações)", livroShort: ["Libro de", "Reclamaciones"], newTab: "(se abre en una pestaña nueva)",
    cookiesIntro: "Con su autorización, este sitio usa", and: "y", cookiesRefuse: "Puede rechazarlo sin perder nada del sitio.", learnMore: "Más información", refuse: "Rechazar", accept: "Aceptar",
    back: "Todos los artículos", otherArticles: "Otros artículos",
  },
  fr: {
    skip: "Aller au contenu", language: "Langue", languages: "Langues", main: "Principal", mainPhone: "Principal (mobile)",
    notice: "Avis", close: "Fermer", updated: "Dernière mise à jour",
    legalOnlyPt: "Cette page n’est disponible qu’en portugais. Le texte portugais ci-dessous est celui qui s’applique.",
    privacidade: "Politique de confidentialité", cookies: "Politique relative aux cookies", litigios: "Règlement extrajudiciaire des litiges", termos: "Conditions générales",
    consent: "Préférences de cookies", noCookies: "Ce site n’utilise pas de cookies", livro: "Livre de réclamations (Livro de Reclamações)", livroShort: ["Livre de", "réclamations"], newTab: "(s’ouvre dans un nouvel onglet)",
    cookiesIntro: "Avec votre autorisation, ce site utilise", and: "et", cookiesRefuse: "Vous pouvez refuser sans rien perdre du site.", learnMore: "En savoir plus", refuse: "Refuser", accept: "Accepter",
    back: "Tous les articles", otherArticles: "Autres articles",
  },
};

/** The kit's own words in a language (Portuguese for anything unknown). */
export const uiWords = (lang) => UI[lang] ?? UI.pt;

/** What the site declares to the CMS (src/data/capabilities.js): the files and the languages turned on. */
export const idiomasCapability = (langs = []) => ({
  version: 1,
  file: IDIOMAS_FILE,
  dir: I18N_DIR,
  source: SOURCE_LANG,
  available: LANGUAGES.map((l) => ({ code: l.code, nome: l.nome, nomePt: l.nomePt })),
  languages: normalizeIdiomas({ idiomas: langs }),
  // What can be translated (the CMS lists these groups): pages, the site's texts, the menu
  // and footer, the notices, the client's legal texts. Articles: their own .md per language.
  groups: ["pages", "textos", "site", "avisos", "legal"],
});
