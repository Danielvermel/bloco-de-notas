/**
 * Notices on the site (Teialoom F9, "Avisos"): an announcement bar and one pop-up, each
 * with text, an optional link or button, start and end dates and a style (info, aviso,
 * festivo), from src/content/avisos.json; and the bar notices the business profile's
 * closures turn on (negocio.json `fechos[].aviso`). Plain JS (only ./contagem.js, plain): the CMS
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
 *
 * The promotional pop-up (capability avisos v2) adds optional keys to "popup", each with a
 * default that keeps the first pop-up's behaviour:
 *   "imagem": "/img/x.webp", "alt": "…"            a photo of the site (none: "")
 *   "botao": { "texto", "url": "", "destino": { "tipo": "pagina", "pagina": "/x" } }
 *            a destination as buttons use (src/data/destinations.js); wins over "url"
 *   "layout": "centro" | "imagem-esquerda" | "folha"   card in the middle, photo on the
 *            left, or a sheet from the bottom on a phone (a corner card on a computer)
 *   "gatilho": "carregar" | "segundos" | "scroll" | "saida", "segundos": 5, "scroll": 50
 *            when it opens: on load, after N seconds, after scrolling N % of the page, or
 *            when the mouse leaves the window (computers; phones: after half the page)
 *   "frequencia": "visita" | "dias", "dias": 7
 *            once per visit (sessionStorage) or once every N days (localStorage); no cookies
 *   "onde": "todas" | "inicio" | "escolhidas", "paginas": ["/servicos"]   which pages
 *
 * The countdown (capability avisos v3, gap check G7) adds an optional key to "barra" and
 * "popup" (rules in src/data/contagem.js):
 *   "contagem": { "ativo": true, "data": "2026-12-24", "hora": "18:00",
 *                 "texto": "A promoção acaba em", "aoAcabar": "esconder" | "texto",
 *                 "textoFim": "A promoção terminou." }
 *            a countdown to that day and time on the business's clock; when it ends the
 *            notice hides ("esconder", the next bar shows instead) or the numbers give way
 *            to "textoFim" ("texto"). Without the key, or off, nothing changes.
 */

import { countdownEnd, countdownOn, normalizeCountdown } from "./contagem.js";

export const AVISOS_FILE = "src/content/avisos.json";
export const AVISO_STYLES = ["info", "aviso", "festivo"];
/** Promotional pop-up (v2): layouts, triggers, frequencies, pages, and the number limits. */
export const POPUP_LAYOUTS = ["centro", "imagem-esquerda", "folha"];
export const POPUP_TRIGGERS = ["carregar", "segundos", "scroll", "saida"];
export const POPUP_FREQUENCIES = ["visita", "dias"];
export const POPUP_WHERE = ["todas", "inicio", "escolhidas"];
export const POPUP_DESTINATION_TYPES = ["pagina", "pagina-seccao", "telefone", "whatsapp", "email", "externo"];
export const POPUP_NUMBERS = {
  segundos: { min: 1, max: 120, def: 5 },
  scroll: { min: 10, max: 100, def: 50 },
  dias: { min: 1, max: 365, def: 7 },
  paginas: 50,
};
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

/** A photo of the site ("/img/x.webp"); anything else (another host, a script) is "". */
export const safeImage = (src) => {
  const u = clean(src);
  return /^\/(?!\/)[\p{L}\p{N}_.~\-()/% ]{1,300}\.(webp|avif|jpe?g|png|gif|svg)$/iu.test(u) && !u.includes("..") && !u.includes("//") ? u : "";
};

/** A site path for page matching: "/servicos/" or "/servicos.html" -> "/servicos". */
export const pagePath = (p) => String(p || "/").split(/[?#]/)[0].replace(/\.html$/, "").replace(/\/index$/, "").replace(/\/+$/, "") || "/";

const DEST_KEYS = { pagina: ["pagina"], "pagina-seccao": ["pagina", "seccao"], externo: ["url"], telefone: [], whatsapp: [], email: [] };
/** A pop-up button's destination with only its type's keys, or null when not one it may use. */
export const popupDestination = (d) => {
  if (!d || typeof d !== "object" || !POPUP_DESTINATION_TYPES.includes(d.tipo)) return null;
  const out = { tipo: d.tipo };
  for (const k of DEST_KEYS[d.tipo]) {
    const v = clean(d[k]);
    if (!v) return null;
    out[k] = v;
  }
  if (out.tipo === "externo" && !/^(https:\/\/|mailto:|tel:)/.test(out.url)) return null;
  if (out.pagina && !/^\/(?!\/)/.test(out.pagina)) return null;
  return out;
};

const popupButton = (b) => {
  const texto = clean(b?.texto);
  const destino = popupDestination(b?.destino);
  if (texto && destino) return { texto, url: "", destino };
  return link(b);
};

const oneOf = (list, v) => (list.includes(v) ? v : list[0]);
const num = (key, v) => {
  const { min, max, def } = POPUP_NUMBERS[key];
  const n = Number(v);
  return Number.isFinite(n) && n >= min && n <= max ? Math.round(n) : def;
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
    out.botao = popupButton(a?.botao);
    out.imagem = safeImage(a?.imagem);
    out.alt = out.imagem ? clean(a?.alt) : "";
    out.layout = oneOf(POPUP_LAYOUTS, a?.layout);
    out.gatilho = oneOf(POPUP_TRIGGERS, a?.gatilho);
    out.segundos = num("segundos", a?.segundos);
    out.scroll = num("scroll", a?.scroll);
    out.frequencia = oneOf(POPUP_FREQUENCIES, a?.frequencia);
    out.dias = num("dias", a?.dias);
    out.onde = oneOf(POPUP_WHERE, a?.onde);
    out.paginas = (Array.isArray(a?.paginas) ? a.paginas : [])
      .map(clean).filter((p) => /^\/(?!\/)/.test(p)).map(pagePath).slice(0, POPUP_NUMBERS.paginas);
  } else {
    out.link = link(a?.link);
  }
  // G7: the countdown, only when it is on and has a day (an older file reads unchanged).
  const contagem = normalizeCountdown(a?.contagem);
  if (countdownOn(contagem)) out.contagem = contagem;
  return out;
};

/**
 * Whether a notice's countdown has ended by `now` and the notice should hide: only with
 * `aoAcabar` "esconder"; with "texto" the notice stays and shows its end words.
 */
export const countdownGone = (item, now = Date.now(), timeZone = "Europe/Lisbon") => {
  const c = item?.contagem;
  if (!countdownOn(c) || c.aoAcabar !== "esconder") return false;
  const end = countdownEnd(c, timeZone);
  return end !== null && end <= now;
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
 * dates include the visitor's today. [] when there is nothing to show. A bar whose countdown
 * ended by `now` with "esconder" is left out.
 */
export const barCandidates = (avisos, negocio, today, now = Date.now(), timeZone = "Europe/Lisbon") => {
  const out = [];
  const bar = normalizeAviso(avisos?.barra, "barra");
  if (bar.ativo && bar.texto && (!bar.ate || bar.ate >= today) && !countdownGone(bar, now, timeZone)) out.push({ id: "barra", ...bar });
  const closures = (Array.isArray(negocio?.fechos) ? negocio.fechos : [])
    .filter((f) => f && f.aviso === true && ISO.test(f.de) && (isoOr(f.ate) || f.de) >= today)
    .sort((a, b) => (a.de < b.de ? -1 : a.de > b.de ? 1 : 0));
  closures.forEach((f, i) => {
    out.push({ id: `fecho-${i}`, ativo: true, texto: closureNoticeText(f), link: null, de: daysBefore(f.de, CLOSURE_NOTICE_DAYS), ate: isoOr(f.ate) || f.de, estilo: "aviso" });
  });
  return out;
};

/** Whether a pop-up is set to show on the page at `path` (a Portuguese path: "/", "/servicos"). */
export const popupOnPage = (p, path) => {
  const here = pagePath(path);
  if (p.onde === "inicio") return here === "/";
  if (p.onde === "escolhidas") return p.paginas.includes(here);
  return true;
};

/**
 * The pop-up when it is on, has something to say and is not over by `today`; else null.
 * With `path` (the page being built), also null when the pop-up is not for that page.
 */
export const popupOf = (avisos, today, path, now = Date.now(), timeZone = "Europe/Lisbon") => {
  const p = normalizeAviso(avisos?.popup, "popup");
  if (!(p.ativo && (p.titulo || p.texto) && (!p.ate || p.ate >= today))) return null;
  if (countdownGone(p, now, timeZone)) return null;
  return path === undefined || popupOnPage(p, path) ? p : null;
};

/**
 * The storage key that remembers a pop-up was shown (sessionStorage for once per visit,
 * localStorage with the time for once every N days): a new text or photo shows again.
 * A pop-up without a photo or destination keeps the key it had before those existed.
 */
export const popupKey = (p) => {
  const parts = [p.titulo, p.texto, p.botao && !p.botao.destino ? { texto: p.botao.texto, url: p.botao.url } : p.botao, p.de, p.ate];
  if (p.imagem) parts.push(p.imagem);
  const s = JSON.stringify(parts);
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return `teia-aviso-${h.toString(36)}`;
};
