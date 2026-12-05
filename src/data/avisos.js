/**
 * Notices on the site (Teialoom F9, "Avisos"): an announcement bar and one pop-up, each
 * with text, an optional link or button, start and end dates and a style (info, aviso,
 * festivo), from src/content/avisos.json; and the bar notices the business profile's
 * closures turn on (negocio.json `fechos[].aviso`). Plain JS, no dependencies: the CMS
 * imports this file too (its Avisos screen preview and tests), so keep it free of Astro
 * and Node APIs. Rendered by src/components/Avisos.astro (SITE-CONTRACT.md, 2d).
 *
 * avisos.json:
 *   { "versao": 1,
 *     "barra": { "ativo": true, "texto": "…", "link": { "texto": "…", "url": "/#contactos" },
 *                "de": "2026-12-20", "ate": "2026-12-27", "estilo": "festivo" },
 *     "popup": { "ativo": false, "titulo": "…", "texto": "…", "botao": { "texto": "…", "url": "…" },
 *                "de": "", "ate": "", "estilo": "info" } }
 * Dates are YYYY-MM-DD on the business's clock (Lisbon, London for UK businesses); an
 * empty "de" means from now, an empty "ate" means until it is turned off.
 */

export const AVISOS_FILE = "src/content/avisos.json";
export const AVISO_STYLES = ["info", "aviso", "festivo"];
/** A closure marked `aviso` shows its notice from this many days before it starts. */
export const CLOSURE_NOTICE_DAYS = 14;

const ISO = /^\d{4}-\d{2}-\d{2}$/;
const HHMM = /^([01]\d|2[0-3]):[0-5]\d$|^24:00$/;
const clean = (s) => (typeof s === "string" ? s.trim() : "");
const isoOr = (s) => (ISO.test(clean(s)) ? clean(s) : "");

/**
 * A link a client may give: a page of the site ("/x", "#x"), https or http, mailto: or
 * tel:. Anything else (javascript:, data:, "//host") is dropped: "".
 */
export const safeHref = (url) => {
  const u = clean(url);
  if (!u || /[\s"'<>`\\]/.test(u)) return "";
  return /^(https?:\/\/[^/]|mailto:|tel:|\/(?!\/)|#)/i.test(u) ? u : "";
};

const link = (l) => {
  const texto = clean(l?.texto);
  const url = safeHref(l?.url);
  return texto && url ? { texto, url } : null;
};

/** One notice with every key filled in and nothing unsafe. `kind`: "barra" or "popup". */
export const normalizeAviso = (a, kind = "barra") => {
  const out = {
    ativo: a?.ativo === true,
    texto: clean(a?.texto),
    de: isoOr(a?.de),
    ate: isoOr(a?.ate),
    estilo: AVISO_STYLES.includes(a?.estilo) ? a.estilo : "info",
  };
  if (kind === "popup") {
    out.titulo = clean(a?.titulo);
    out.botao = link(a?.botao);
  } else {
    out.link = link(a?.link);
  }
  return out;
};

/** Whether a notice's dates include `today` (YYYY-MM-DD). */
export const isWithin = (item, today) => (!item?.de || item.de <= today) && (!item?.ate || item.ate >= today);

/** YYYY-MM-DD `days` days before an ISO date. */
export const daysBefore = (iso, days) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d - days)).toISOString().slice(0, 10);
};

const MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

/** "24 de dezembro", "24 a 26 de dezembro", "30 de novembro a 2 de dezembro", years when they differ. */
export const dateRangeLabel = (de, ate) => {
  const [y1, m1, d1] = de.split("-").map(Number);
  if (!ate || ate === de) return `${d1} de ${MONTHS[m1 - 1]}`;
  const [y2, m2, d2] = ate.split("-").map(Number);
  if (y1 !== y2) return `${d1} de ${MONTHS[m1 - 1]} de ${y1} a ${d2} de ${MONTHS[m2 - 1]} de ${y2}`;
  if (m1 !== m2) return `${d1} de ${MONTHS[m1 - 1]} a ${d2} de ${MONTHS[m2 - 1]}`;
  return `${d1} a ${d2} de ${MONTHS[m1 - 1]}`;
};

/** A closure's special hours ([["10:00","13:00"]]), or [] when it is closed all day. */
export const closureHours = (f) =>
  (Array.isArray(f?.horas) ? f.horas : []).filter((r) => Array.isArray(r) && HHMM.test(r[0]) && HHMM.test(r[1]));

/**
 * The bar text for a closure: "Fechado de 24 a 26 de dezembro (Natal)." or "Horário especial
 * no dia 24 de dezembro: 10:00–13:00 (Véspera de Natal)."
 */
export const closureNoticeText = (f) => {
  const end = isoOr(f?.ate) && f.ate !== f.de ? f.ate : "";
  const when = end ? `de ${dateRangeLabel(f.de, end)}` : `no dia ${dateRangeLabel(f.de)}`;
  const hours = closureHours(f).map((r) => `${r[0]}–${r[1]}`).join(", ");
  const why = clean(f?.motivo) ? ` (${clean(f.motivo)})` : "";
  return hours ? `Horário especial ${when}: ${hours}${why}.` : `Fechado ${when}${why}.`;
};

/**
 * The bars a page may show, in priority order: the client's own bar, then the notice of
 * each closure marked `aviso` (soonest first, from CLOSURE_NOTICE_DAYS before it). Only
 * those not over by `today` (the build's date); the page's script shows the first whose
 * dates include the visitor's today. [] when there is nothing to show.
 */
export const barCandidates = (avisos, negocio, today) => {
  const out = [];
  const bar = normalizeAviso(avisos?.barra, "barra");
  if (bar.ativo && bar.texto && (!bar.ate || bar.ate >= today)) out.push({ id: "barra", ...bar });
  const closures = (Array.isArray(negocio?.fechos) ? negocio.fechos : [])
    .filter((f) => f && f.aviso === true && ISO.test(f.de) && (isoOr(f.ate) || f.de) >= today)
    .sort((a, b) => (a.de < b.de ? -1 : a.de > b.de ? 1 : 0));
  closures.forEach((f, i) => {
    out.push({ id: `fecho-${i}`, ativo: true, texto: closureNoticeText(f), link: null, de: daysBefore(f.de, CLOSURE_NOTICE_DAYS), ate: isoOr(f.ate) || f.de, estilo: "aviso" });
  });
  return out;
};

/** The pop-up when it is on, has something to say and is not over by `today`; else null. */
export const popupOf = (avisos, today) => {
  const p = normalizeAviso(avisos?.popup, "popup");
  return p.ativo && (p.titulo || p.texto) && (!p.ate || p.ate >= today) ? p : null;
};

/** The sessionStorage key that remembers a pop-up was shown: a new text shows again. */
export const popupKey = (p) => {
  const s = JSON.stringify([p.titulo, p.texto, p.botao, p.de, p.ate]);
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return `teia-aviso-${h.toString(36)}`;
};
