/**
 * Teialoom F12 (Banco de imagens): the credits of the free photos chosen in the CMS
 * ("Fotografias gratuitas"), kept in src/content/creditos.json and written only by the
 * CMS (lib/stock/rules.ts, a draft row for the key `fotos`; never in .pages.yml):
 *
 *   { "fotos": [ { "foto": "/img/uploads/cozinha-ab12cd.webp", "titulo": "…", "autor": "…",
 *       "autorUrl": "https://…", "fonte": "https://… (the original)", "fornecedor": "Openverse",
 *       "licenca": "CC0 1.0 (domínio público)", "licencaUrl": "https://…", "adicionada": "2026-12-05" } ] }
 *
 * CC0, public domain and Pexels photos need no credit, so the list is a courtesy: the
 * site shows it on /creditos (a page of the legal pages' route, linked from the footer)
 * only when at least one credited photo is still on the site. Plain JS, so the CMS's
 * tests can import it.
 */

export const CREDITS_FILE = "src/content/creditos.json";
export const CREDITS_PATH = "/creditos";
export const CREDITS_TITLE = "Créditos das fotografias";
export const MAX_CREDITS = 500;

const FOTO_RE = /^\/img\/uploads\/[a-z0-9-]+\.(?:jpg|png|webp|avif)$/;
const isObj = (v) => Boolean(v) && typeof v === "object" && !Array.isArray(v);
const str = (v, max) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");
const https = (v) => {
  const s = str(v, 500);
  return /^https:\/\/[^\s"'<>\\]+$/i.test(s) ? s : "";
};

/** One credit, checked (null when unusable: no photo address or no https source). */
export const normalizeCredit = (c) => {
  if (!isObj(c) || typeof c.foto !== "string" || !FOTO_RE.test(c.foto)) return null;
  const fonte = https(c.fonte);
  if (!fonte) return null;
  return {
    foto: c.foto,
    titulo: str(c.titulo, 200),
    autor: str(c.autor, 120),
    autorUrl: https(c.autorUrl),
    fonte,
    fornecedor: str(c.fornecedor, 40),
    licenca: str(c.licenca, 80),
    licencaUrl: https(c.licencaUrl),
    adicionada: /^\d{4}-\d{2}-\d{2}$/.test(String(c.adicionada ?? "")) ? String(c.adicionada) : "",
  };
};

/** The credits of a parsed creditos.json, checked, one per photo (the last one wins). */
export const normalizeCredits = (json) => {
  const list = isObj(json) && Array.isArray(json.fotos) ? json.fotos : [];
  const byFoto = new Map();
  for (const c of list.map(normalizeCredit)) if (c) byFoto.set(c.foto, c);
  return [...byFoto.values()].slice(-MAX_CREDITS);
};

/** Only the credits of photos the site still has (`exists(foto)`), in the order added. */
export const creditsShown = (credits, exists) => credits.filter((c) => exists(c.foto));

/** The capability the site declares to the CMS (src/data/capabilities.js). */
export const creditsCapability = () => ({ version: 1, file: CREDITS_FILE, path: CREDITS_PATH });
