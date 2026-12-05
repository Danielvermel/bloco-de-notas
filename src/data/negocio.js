/**
 * The business profile on the site (Teialoom CMS, Phase 1). The site reads
 * src/content/negocio.json, which the client edits in the CMS's "O meu negócio" page,
 * and uses these helpers so contacts, hours, the legal footer and Google's structured
 * data all come from one place. Plain JS, no dependencies: the CMS imports this file
 * too (for its preview and tests), so keep it free of Astro and Node APIs.
 *
 * In a layout:
 *   import negocio from "../content/negocio.json";
 *   import { jsonLd, legalLines, telHref, whatsappHref } from "../data/negocio.js";
 *   <script type="application/ld+json" is:inline set:html={jsonLd(negocio, { url: Astro.site, schemaType: "Plumber" })} />
 * or, simpler, the kit's components: JsonLd, LegalFooter, Hours, ContactBar and
 * ContactDetails (SITE-CONTRACT.md, section 2c).
 */

export const DAY_KEYS = ["seg", "ter", "qua", "qui", "sex", "sab", "dom"];
const SCHEMA_DAYS = { seg: "Monday", ter: "Tuesday", qua: "Wednesday", qui: "Thursday", sex: "Friday", sab: "Saturday", dom: "Sunday" };
const DAY_NAMES = {
  pt: { seg: "Segunda", ter: "Terça", qua: "Quarta", qui: "Quinta", sex: "Sexta", sab: "Sábado", dom: "Domingo" },
  en: { seg: "Monday", ter: "Tuesday", qua: "Wednesday", qui: "Thursday", sex: "Friday", sab: "Saturday", dom: "Sunday" },
};
const HHMM = /^([01]\d|2[0-3]):[0-5]\d$/;

const clean = (s) => (typeof s === "string" ? s.trim() : "");
const digits = (s) => clean(s).replace(/[^\d+]/g, "");

export const telHref = (phone) => (digits(phone) ? `tel:${digits(phone)}` : null);
export const whatsappHref = (phone, text) => {
  const n = digits(phone).replace(/^\+/, "").replace(/^00/, "");
  if (!n) return null;
  return `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
};

/** The first public address, or null when the business works from home. */
export const publicAddress = (negocio) => {
  const a = (negocio?.moradas || []).find((m) => m && m.publica && clean(m.localidade));
  return a || null;
};

/**
 * Days with the same hours grouped: [{ days: ["seg","sex"], label: "Segunda a Sexta", times: "09:00–13:00, 14:00–18:00" }].
 * Closed days are included with times "" so a site can show "Encerrado".
 */
export const hoursRows = (set, lang = "pt") => {
  if (!set || !set.dias) return [];
  const names = DAY_NAMES[lang] || DAY_NAMES.pt;
  const fmt = (ranges) => (ranges || []).filter((r) => HHMM.test(r?.[0]) && HHMM.test(r?.[1])).map((r) => `${r[0]}–${r[1]}`).join(", ");
  const rows = [];
  for (const day of DAY_KEYS) {
    const times = fmt(set.dias[day]);
    const last = rows[rows.length - 1];
    if (last && last.times === times) last.days.push(day);
    else rows.push({ days: [day], times });
  }
  const joiner = lang === "en" ? " to " : " a ";
  return rows.map((r) => ({
    ...r,
    label: r.days.length === 1 ? names[r.days[0]] : `${names[r.days[0]]}${joiner}${names[r.days[r.days.length - 1]]}`,
  }));
};

/** schema.org openingHoursSpecification for one hours set. */
export const openingHoursSpec = (set) => {
  const out = [];
  for (const day of DAY_KEYS) {
    for (const r of set?.dias?.[day] || []) {
      if (HHMM.test(r?.[0]) && HHMM.test(r?.[1])) out.push({ "@type": "OpeningHoursSpecification", dayOfWeek: SCHEMA_DAYS[day], opens: r[0], closes: r[1] });
    }
  }
  return out;
};

const sameAs = (redes) => Object.values(redes || {}).map(clean).filter((u) => /^https:\/\//.test(u));

const SOCIAL_LABELS = { facebook: "Facebook", instagram: "Instagram", linkedin: "LinkedIn", tiktok: "TikTok", youtube: "YouTube", google: "Google" };
const SOCIAL_ORDER = Object.keys(SOCIAL_LABELS);

/** Social links that are https URLs, in a fixed order: [{ key, label, url }]. Anything else is dropped. */
export const socialLinks = (negocio) =>
  Object.entries(negocio?.redes || {})
    .map(([key, url]) => ({ key, label: SOCIAL_LABELS[key] || key, url: clean(url) }))
    .filter((l) => /^https:\/\/[^\s"'<>]+$/.test(l.url))
    .sort((a, b) => (SOCIAL_ORDER.indexOf(a.key) + 99) % 99 - (SOCIAL_ORDER.indexOf(b.key) + 99) % 99);

const SCHEMA_TYPE = /^[A-Z][A-Za-z]+$/;

/**
 * The schema.org type for the JSON-LD: the site's own choice when given, else
 * `negocio.schemaType` (written by the CMS from the chosen trade sub-types when the profile
 * is saved), else "LocalBusiness". A string, or an array such as ["VeterinaryCare", "LocalBusiness"].
 */
export const schemaTypeOf = (negocio, override) => {
  const valid = (t) => {
    if (typeof t === "string") return SCHEMA_TYPE.test(t) ? t : null;
    if (Array.isArray(t)) {
      const list = t.filter((x) => typeof x === "string" && SCHEMA_TYPE.test(x));
      return list.length > 1 ? list : list[0] || null;
    }
    return null;
  };
  return valid(override) || valid(negocio?.negocio?.schemaType) || "LocalBusiness";
};

/** The business's time zone for "open now": London for the UK, Lisbon otherwise. */
export const timeZoneFor = (negocio) => (negocio?.identidade?.pais === "UK" ? "Europe/London" : "Europe/Lisbon");

/** Today's date as YYYY-MM-DD in a time zone. */
export const todayIn = (timeZone, now = Date.now()) => {
  const p = {};
  for (const part of new Intl.DateTimeFormat("en-GB", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date(now))) p[part.type] = part.value;
  return `${p.year}-${p.month}-${p.day}`;
};

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Closures (`fechos`, dates as YYYY-MM-DD) that have not ended by `today`, soonest first. */
export const upcomingClosures = (fechos, today, limit = 3) =>
  (fechos || [])
    .filter((f) => f && ISO_DATE.test(f.de) && (ISO_DATE.test(f.ate) ? f.ate : f.de) >= today)
    .sort((a, b) => (a.de < b.de ? -1 : a.de > b.de ? 1 : 0))
    .slice(0, limit);

/** A closure's special hours (`horas`, F9) as valid [opens, closes] pairs; [] when closed all day. */
const specialRanges = (f) => (Array.isArray(f?.horas) ? f.horas : []).filter((r) => Array.isArray(r) && HHMM.test(r[0]) && (HHMM.test(r[1]) || r[1] === "24:00"));

/**
 * "24/12/2026", or "24/12/2026 a 26/12/2026" ("to" in English), then the special hours in
 * brackets when the closure has them (F9: "24/12/2026 (10:00–13:00)"), then ": reason".
 */
export const closureLabel = (f, lang = "pt") => {
  const d = (iso) => iso.split("-").reverse().join("/");
  const end = ISO_DATE.test(f?.ate) && f.ate !== f.de ? f.ate : null;
  let range = end ? `${d(f.de)}${lang === "en" ? " to " : " a "}${d(end)}` : d(f.de);
  const hours = specialRanges(f);
  if (hours.length) range += ` (${hours.map((r) => `${r[0]}–${r[1]}`).join(", ")})`;
  return clean(f?.motivo) ? `${range}: ${clean(f.motivo)}` : range;
};

/**
 * schema.org specialOpeningHoursSpecification for the closures (F9): a day closed is
 * opens = closes = "00:00" (Google's way of saying closed), special hours one entry per
 * range, each with validFrom and validThrough. With `today`, closures over by then are
 * left out.
 */
export const specialOpeningHoursSpec = (fechos, today) => {
  const out = [];
  for (const f of Array.isArray(fechos) ? fechos : []) {
    if (!f || !ISO_DATE.test(f.de)) continue;
    const end = ISO_DATE.test(f.ate) && f.ate >= f.de ? f.ate : f.de;
    if (today && end < today) continue;
    const ranges = specialRanges(f);
    if (!ranges.length) out.push({ "@type": "OpeningHoursSpecification", validFrom: f.de, validThrough: end, opens: "00:00", closes: "00:00" });
    for (const r of ranges) out.push({ "@type": "OpeningHoursSpecification", validFrom: f.de, validThrough: end, opens: r[0], closes: r[1] });
  }
  return out;
};

/**
 * Whether an hours set is open at `now` (a Date or a timestamp) in `timeZone`, closures
 * included. A range whose closing time is not after its opening time runs past midnight
 * ("22:00"–"02:00", or "09:00"–"00:00"). Self-contained on purpose: Hours.astro inlines its
 * source in a tiny script so a static page can show "Aberto agora" in the visitor's
 * browser. So: no outside names, no inner functions or callbacks (a bundler with keepNames
 * would wrap them in a helper the page does not have), plain loops only.
 */
export function isOpenAt(set, fechos, now, timeZone) {
  var p = {};
  var parts = new Intl.DateTimeFormat("en-GB", { timeZone: timeZone, year: "numeric", month: "2-digit", day: "2-digit", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date(now));
  for (var i = 0; i < parts.length; i++) p[parts[i].type] = parts[i].value;
  var keys = ["dom", "seg", "ter", "qua", "qui", "sex", "sab"];
  var wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday);
  if (wd < 0) return false;
  var mins = (Number(p.hour) % 24) * 60 + Number(p.minute);
  var today = p.year + "-" + p.month + "-" + p.day;
  var yesterday = new Date(Date.UTC(Number(p.year), Number(p.month) - 1, Number(p.day) - 1)).toISOString().slice(0, 10);
  var closedToday = false;
  var closedYesterday = false;
  var list = Array.isArray(fechos) ? fechos : [];
  for (var k = 0; k < list.length; k++) {
    var f = list[k];
    if (!f || typeof f.de !== "string") continue;
    var end = f.ate || f.de;
    if (today >= f.de && today <= end) closedToday = true;
    if (yesterday >= f.de && yesterday <= end) closedYesterday = true;
  }
  var re = /^([01]\d|2[0-3]):[0-5]\d$/;
  var days = set && set.dias ? set.dias : {};
  // Pass 0: today's ranges. Pass 1: yesterday's ranges that run past midnight.
  for (var pass = 0; pass < 2; pass++) {
    if (pass === 0 ? closedToday : closedYesterday) continue;
    var ranges = days[keys[pass === 0 ? wd : (wd + 6) % 7]];
    if (!Array.isArray(ranges)) continue;
    for (var n = 0; n < ranges.length; n++) {
      var a = ranges[n] && ranges[n][0];
      var b = ranges[n] && ranges[n][1];
      if (typeof a !== "string" || typeof b !== "string" || !re.test(a) || !re.test(b)) continue;
      var o = Number(a.slice(0, 2)) * 60 + Number(a.slice(3));
      var c = Number(b.slice(0, 2)) * 60 + Number(b.slice(3));
      if (pass === 0 ? (c > o ? mins >= o && mins < c : mins >= o) : c <= o && mins < c) return true;
    }
  }
  return false;
}

/** Whether any closure has special hours (`horas`, F9) rather than closing all day. */
export const hasSpecialHours = (fechos) => (Array.isArray(fechos) ? fechos : []).some((f) => f && Array.isArray(f.horas) && f.horas.length > 0);

/**
 * isOpenAt for closures with special hours (F9): a closure with `horas` replaces that day's
 * usual ranges instead of closing it. Same rules as isOpenAt (self-contained, plain loops).
 * Hours.astro and Today.astro inline this one only when some closure has `horas`, so pages
 * of sites without them stay byte for byte as before.
 */
export function isOpenAtSpecial(set, fechos, now, timeZone) {
  var p = {};
  var parts = new Intl.DateTimeFormat("en-GB", { timeZone: timeZone, year: "numeric", month: "2-digit", day: "2-digit", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date(now));
  for (var i = 0; i < parts.length; i++) p[parts[i].type] = parts[i].value;
  var keys = ["dom", "seg", "ter", "qua", "qui", "sex", "sab"];
  var wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday);
  if (wd < 0) return false;
  var mins = (Number(p.hour) % 24) * 60 + Number(p.minute);
  var today = p.year + "-" + p.month + "-" + p.day;
  var yesterday = new Date(Date.UTC(Number(p.year), Number(p.month) - 1, Number(p.day) - 1)).toISOString().slice(0, 10);
  var closedToday = false;
  var closedYesterday = false;
  // F9: a closure with special hours (`horas`) replaces the day's usual ranges.
  var specialToday = null;
  var specialYesterday = null;
  var list = Array.isArray(fechos) ? fechos : [];
  for (var k = 0; k < list.length; k++) {
    var f = list[k];
    if (!f || typeof f.de !== "string") continue;
    var end = f.ate || f.de;
    var special = Array.isArray(f.horas) && f.horas.length ? f.horas : null;
    if (today >= f.de && today <= end) { if (special) specialToday = special; else closedToday = true; }
    if (yesterday >= f.de && yesterday <= end) { if (special) specialYesterday = special; else closedYesterday = true; }
  }
  var re = /^([01]\d|2[0-3]):[0-5]\d$/;
  var days = set && set.dias ? set.dias : {};
  // Pass 0: today's ranges. Pass 1: yesterday's ranges that run past midnight.
  for (var pass = 0; pass < 2; pass++) {
    if (pass === 0 ? closedToday : closedYesterday) continue;
    var ranges = (pass === 0 ? specialToday : specialYesterday) || days[keys[pass === 0 ? wd : (wd + 6) % 7]];
    if (!Array.isArray(ranges)) continue;
    for (var n = 0; n < ranges.length; n++) {
      var a = ranges[n] && ranges[n][0];
      var b = ranges[n] && ranges[n][1];
      if (typeof a !== "string" || typeof b !== "string" || !re.test(a) || !re.test(b)) continue;
      var o = Number(a.slice(0, 2)) * 60 + Number(a.slice(3));
      var c = Number(b.slice(0, 2)) * 60 + Number(b.slice(3));
      if (pass === 0 ? (c > o ? mins >= o && mins < c : mins >= o) : c <= o && mins < c) return true;
    }
  }
  return false;
}

/** A Google Maps search link for a public address, or null. */
export const mapsHref = (addr) => {
  if (!addr || !addr.publica) return null;
  const q = [addr.rua, addr.codigoPostal, addr.localidade].map(clean).filter(Boolean).join(", ");
  return q ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}` : null;
};

/**
 * LocalBusiness JSON-LD as a string, safe to inline in a <script> (no "</").
 * options: { url, schemaType (a string, or an array such as ["VeterinaryCare", "LocalBusiness"]), logo, image, id, today }.
 * `today` (YYYY-MM-DD) leaves closures that are over out of specialOpeningHoursSpecification.
 * `id` is the node's "@id", so other JSON-LD on the page (WebPage, Service, BlogPosting)
 * can point at the business with { "@id": id }.
 * Without options.schemaType the type is `negocio.schemaType`, else "LocalBusiness" (schemaTypeOf).
 */
export const jsonLd = (negocio, options = {}) => {
  const id = negocio?.identidade || {};
  const c = negocio?.contactos || {};
  const addr = publicAddress(negocio);
  const data = {
    "@context": "https://schema.org",
    "@type": schemaTypeOf(negocio, options.schemaType),
    "@id": options.id ? String(options.id) : undefined,
    name: clean(id.nome) || undefined,
    legalName: clean(id.nomeLegal) || undefined,
    description: clean(id.descricao) || undefined,
    url: options.url ? String(options.url) : undefined,
    logo: options.logo || undefined,
    image: options.image || undefined,
    telephone: digits(c.telefone) || undefined,
    email: clean(c.email) || undefined,
    foundingDate: id.anoInicio ? String(id.anoInicio) : undefined,
    vatID: clean(negocio?.legal?.iva) || undefined,
    taxID: clean(negocio?.legal?.nif) || undefined,
    address: addr
      ? {
          "@type": "PostalAddress",
          streetAddress: clean(addr.rua) || undefined,
          postalCode: clean(addr.codigoPostal) || undefined,
          addressLocality: clean(addr.localidade),
          addressCountry: id.pais === "UK" ? "GB" : id.pais || undefined,
        }
      : undefined,
    geo: addr && typeof addr.lat === "number" && typeof addr.lng === "number" ? { "@type": "GeoCoordinates", latitude: addr.lat, longitude: addr.lng } : undefined,
    areaServed: (negocio?.areas || []).map(clean).filter(Boolean).map((name) => ({ "@type": "Place", name })),
    openingHoursSpecification: openingHoursSpec((negocio?.horarios || [])[0]),
    specialOpeningHoursSpecification: specialOpeningHoursSpec(negocio?.fechos, options.today),
    sameAs: sameAs(negocio?.redes),
    paymentAccepted: (negocio?.pagamentos || []).length ? negocio.pagamentos.join(", ") : undefined,
  };
  for (const k of Object.keys(data)) {
    const v = data[k];
    if (v === undefined || (Array.isArray(v) && v.length === 0)) delete data[k];
  }
  return JSON.stringify(data).replace(/</g, "\\u003c");
};

const FORMS = {
  unipessoal: "Sociedade Unipessoal por Quotas",
  lda: "Sociedade por Quotas",
  sa: "Sociedade Anónima",
};

/**
 * The legal footer as lines of text, in the order the law lists them. A site renders
 * them as it likes; `livroReclamacoes` tells it to show the official icon and link.
 * options.email adds the contact email (for a footer that does not show it elsewhere).
 */
export const legalLines = (negocio, options = {}) => {
  const id = negocio?.identidade || {};
  const l = negocio?.legal || {};
  const lines = [];
  const name = clean(id.nomeLegal) || clean(id.nome);
  if (name) lines.push(FORMS[id.formaJuridica] ? `${name}, ${FORMS[id.formaJuridica]}` : name);
  const addr = publicAddress(negocio);
  if (clean(l.sede)) lines.push(`Sede: ${clean(l.sede)}`);
  else if (addr) lines.push([addr.rua, addr.codigoPostal, addr.localidade].map(clean).filter(Boolean).join(", "));
  // F8: the direct contact email of DL 7/2004 art. 10, for footers that do not already show it.
  if (options.email && clean(negocio?.contactos?.email)) lines.push(`Email: ${clean(negocio.contactos.email)}`);
  if (clean(l.nif)) lines.push(`NIF ${clean(l.nif)}`);
  if (clean(l.registo)) lines.push(clean(l.registo));
  if (clean(l.capitalSocial)) lines.push(`Capital social: ${clean(l.capitalSocial)}`);
  if (clean(l.iva)) lines.push(`VAT ${clean(l.iva)}`);
  for (const [, ident] of Object.entries(l.identificadores || {})) {
    if (clean(ident?.numero)) lines.push(`${clean(ident.rotulo) || "Registo"} n.º ${clean(ident.numero)}`);
  }
  if (clean(l.entidadeAutorizadora)) lines.push(`Atividade autorizada por: ${clean(l.entidadeAutorizadora)}`);
  // F8: the professional body of a regulated profession (DL 7/2004 art. 10(3)): legal.ordem,
  // else the trade questionnaire's free-text answer (the select answers are codes).
  const ordem = clean(l.ordem) || clean(negocio?.respostas?.ordemProfissionalNome);
  if (ordem) lines.push(`Ordem ou associação profissional: ${ordem}`);
  if (clean(l.ral?.nome)) lines.push(`Resolução alternativa de litígios: ${clean(l.ral.nome)}${clean(l.ral.url) ? ` (${clean(l.ral.url)})` : ""}`);
  return { lines, livroReclamacoes: id.pais === "PT" && l.livroReclamacoes !== false };
};
