/**
 * Teialoom F8 (Páginas legais): what this build really uses, for the legal texts
 * (src/data/legal.js), and the site's paginas-legais.json. Read once per build:
 *   forms     a section with a form (the quote form, F6's form kinds) on the home page or
 *             any of the client's pages: "teialoom" when FORM_ACTION posts to the CMS's
 *             leads inbox, "email" when it opens the visitor's email program
 *   photos    that form takes photos (only through the CMS)
 *   videos    an article embeds a YouTube or Vimeo video
 *   embeds    a section of an F7 kind (maps, videos, bookings, social posts after a click)
 *   popup     the notices' pop-up is set up (it remembers, in sessionStorage, that it was closed)
 *   popupDias that pop-up shows once every N days (it remembers when, in localStorage)
 * Fonts are self-hosted by the kit (src/data/appearance.js), so they never count.
 */
import negocio from "../content/negocio.json";
import { FORM_ACTION } from "./forms.js";
import { EMBED_KINDS, normalizeLegal } from "./legal.js";

// A YouTube or Vimeo address (what src/safe-markdown.js turns into a player). Kept here so
// a site that syncs the kit's footer needs no Markdown module.
const VIDEO = /^https?:\/\/(?:(?:www|m)\.)?(?:youtube\.com\/(?:watch|embed|shorts)|youtube-nocookie\.com\/embed|youtu\.be\/|vimeo\.com\/\d)/i;

const FORM_KINDS = ["pedido-orcamento", "formulario", "contacto-formulario"];

const pageFiles = import.meta.glob("../content/pages/*.json", { eager: true, import: "default" });
const legalFiles = import.meta.glob("../content/paginas-legais.json", { eager: true, import: "default" });
const avisosFiles = import.meta.glob("../content/avisos.json", { eager: true, import: "default" });
const posts = import.meta.glob("../content/blog/*.md", { eager: true, query: "?raw", import: "default" });

const kinds = new Set();
for (const data of Object.values(pageFiles)) {
  for (const s of Array.isArray(data?.seccoes) ? data.seccoes : []) if (s && typeof s.tipo === "string") kinds.add(s.tipo);
}
const hasForm = FORM_KINDS.some((k) => kinds.has(k));
const viaCms = /^(https:\/\/|\/(?!\/))/.test(String(FORM_ACTION || ""));
const links = (text) => String(text || "").match(/https?:\/\/[^\s)>\]]+/g) || [];
const popup = Object.values(avisosFiles)[0]?.popup;

/** The site's paginas-legais.json, normalised (every key there even without the file). */
export const LEGAL = normalizeLegal(Object.values(legalFiles)[0]);

/** What the site uses (legal.js normalizeUsage). */
export const USAGE = {
  forms: hasForm ? (viaCms ? "teialoom" : "email") : null,
  photos: hasForm && viaCms && kinds.has("pedido-orcamento"),
  videos: Object.values(posts).some((text) => links(text).some((u) => VIDEO.test(u))),
  embeds: EMBED_KINDS.some((k) => kinds.has(k)),
  popup: Boolean(popup && popup.ativo === true && (String(popup.texto || "").trim() || String(popup.titulo || "").trim())),
  popupDias: Boolean(popup && popup.ativo === true && popup.frequencia === "dias"),
};

export { negocio as NEGOCIO };
