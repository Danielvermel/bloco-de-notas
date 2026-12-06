/**
 * Teialoom site kit: "Eventos" (section kind `eventos`, gap check G1). The business lists
 * its events (a concert, a workshop, a tasting, an open day): a name, the start day and
 * optional time, an optional end, the place, the price or "Entrada livre", a short text, a
 * photo and an optional link for tickets or registration on another site. Upcoming events
 * come first; past events leave the list by themselves, at build time and in the visitor's
 * browser (a tiny inline script hides the ones whose end passed since the build), and can
 * go to a collapsed "Eventos passados" list. Each event offers "Adicionar ao calendário"
 * (an .ics file and a Google Calendar link) and carries schema.org Event JSON-LD.
 *
 * No ticket sales, no registration form, nothing sent anywhere: the calendar file is built
 * in the page, and the ticket link is the business's own (a ticket site, a form, an email).
 *
 * Times are the business's (Europe/Lisbon; Europe/London for UK businesses), whatever the
 * visitor's time zone: "21:00" in the CMS is 21:00 in Lisbon.
 *
 * Plain JS with no imports, used by the component (blocks/Eventos.astro), by blocks.js (the
 * kind's checks) and by the CMS's tests (scripts/events-selftest.ts).
 *
 *   eventTimes(ev, tz)            { start, end, calEnd, allDay, ... } in epoch ms (null when the
 *                                 start day is missing or invalid)
 *   splitEvents(list, tz, now)    { upcoming, past }: upcoming soonest first, past latest first
 *   eventDateLabel(ev, year)      "sábado, 24 de dezembro" / "24 a 26 de dezembro de 2027"
 *   eventTimeLabel(ev)            "21:00", "21:00–23:30", ""
 *   eventIcs(ev, o)               the .ics text (RFC 5545, CRLF, folded lines)
 *   icsHref(text)                 a data: URL for it
 *   googleCalendarHref(ev, o)     a calendar.google.com "add event" link
 *   eventJsonLd(ev, o)            a schema.org Event object
 *   eventProblems(ev, where)      problems with one event's dates and times (short English lines)
 *   EVENTS_SCRIPT                 the inline script (once per live page)
 */

export const HHMM = /^([01]\d|2[0-3]):[0-5]\d$/;
export const YMD = /^(\d{4})-(\d{2})-(\d{2})$/;
// Without an end time, a timed event lasts this long in a calendar (Google's own default).
export const DEFAULT_MINUTES = 60;
export const WEEKDAYS = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];
export const MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
export const MONTHS_SHORT = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

const str = (v) => (typeof v === "string" ? v.trim() : "");
const DAY = 86400000;

/** { y, m, d } of a valid YYYY-MM-DD, else null. */
export const parseDay = (v) => {
  const m = YMD.exec(str(v));
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const t = new Date(Date.UTC(y, mo - 1, d));
  if (t.getUTCFullYear() !== y || t.getUTCMonth() !== mo - 1 || t.getUTCDate() !== d) return null;
  return { y, m: mo, d };
};

const pad = (n) => String(n).padStart(2, "0");
const dayKey = (p) => `${p.y}-${pad(p.m)}-${pad(p.d)}`;
const nextDay = (p) => {
  const t = new Date(Date.UTC(p.y, p.m - 1, p.d + 1));
  return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
};

/** The time zone's offset from UTC at an instant, in ms (Lisbon in summer: 3600000). */
export const zoneOffset = (utcMs, timeZone) => {
  const parts = {};
  for (const p of new Intl.DateTimeFormat("en-GB", { timeZone, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }).formatToParts(new Date(utcMs))) parts[p.type] = p.value;
  const asUtc = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day), Number(parts.hour) % 24, Number(parts.minute), Number(parts.second));
  return asUtc - Math.floor(utcMs / 1000) * 1000;
};

/** The instant (epoch ms) of a wall-clock day and time in a time zone. */
export const zonedTime = (p, hhmm, timeZone) => {
  const [h, mi] = HHMM.test(hhmm || "") ? hhmm.split(":").map(Number) : [0, 0];
  const guess = Date.UTC(p.y, p.m - 1, p.d, h, mi);
  let at = guess - zoneOffset(guess, timeZone);
  // Across a DST change the offset at the answer can differ from the guess's: once more.
  const again = guess - zoneOffset(at, timeZone);
  if (again !== at) at = again;
  return at;
};

/**
 * When an event starts and ends, in epoch ms:
 *   start    its start (midnight of its day without a time)
 *   end      when it is over and leaves the list: its end time; without one, the end of its
 *            last day (an evening concert stays listed until midnight)
 *   calEnd   its end in a calendar: the end time; a timed event without one lasts
 *            DEFAULT_MINUTES; an all-day event the whole of its last day
 *   allDay   no start time
 * An end time before the start time on the same day is the next morning (22:00 to 02:00).
 * An end day before the start day, or equal to it, is ignored. null without a valid start day.
 */
export const eventTimes = (ev, timeZone = "Europe/Lisbon") => {
  const first = parseDay(ev && ev.inicio);
  if (!first) return null;
  const hora = HHMM.test(str(ev.horaInicio)) ? str(ev.horaInicio) : "";
  const horaFim = hora && HHMM.test(str(ev.horaFim)) ? str(ev.horaFim) : "";
  let last = parseDay(ev.fim);
  if (last && dayKey(last) <= dayKey(first)) last = null;
  const allDay = !hora;
  const start = zonedTime(first, hora, timeZone);
  const endOfLast = zonedTime(nextDay(last || first), "", timeZone);
  let end = endOfLast;
  let calEnd = allDay ? endOfLast : last ? endOfLast : start + DEFAULT_MINUTES * 60000;
  if (horaFim) {
    let t = zonedTime(last || first, horaFim, timeZone);
    if (t <= start) t = zonedTime(nextDay(last || first), horaFim, timeZone);
    end = t;
    calEnd = t;
  }
  return { start, end, calEnd, allDay, first, last, hora, horaFim };
};

/**
 * The events split at `now`: upcoming (not over yet), soonest first; past, latest first.
 * Each entry is { ev, i, t } with i its place in the list (for the editor's keys) and t its
 * eventTimes. Events without a valid start day are left out.
 */
export const splitEvents = (list, timeZone = "Europe/Lisbon", now = Date.now()) => {
  const all = (Array.isArray(list) ? list : [])
    .map((ev, i) => ({ ev: ev || {}, i, t: eventTimes(ev, timeZone) }))
    .filter((x) => x.t);
  const upcoming = all.filter((x) => x.t.end > now).sort((a, b) => a.t.start - b.t.start || a.i - b.i);
  const past = all.filter((x) => x.t.end <= now).sort((a, b) => b.t.start - a.t.start || a.i - b.i);
  return { upcoming, past };
};

const weekday = (p) => WEEKDAYS[new Date(Date.UTC(p.y, p.m - 1, p.d)).getUTCDay()];

/**
 * The event's day or days in Portuguese. `year` is the year the page is built in: dates in
 * it leave the year out. "sábado, 24 de dezembro", "24 a 26 de dezembro de 2027",
 * "30 de dezembro de 2026 a 2 de janeiro de 2027". "" without a valid start day.
 */
export const eventDateLabel = (ev, year) => {
  const first = parseDay(ev && ev.inicio);
  if (!first) return "";
  let last = parseDay(ev.fim);
  if (last && dayKey(last) <= dayKey(first)) last = null;
  const y = (p) => (p.y === year ? "" : ` de ${p.y}`);
  if (!last) return `${weekday(first)}, ${first.d} de ${MONTHS[first.m - 1]}${y(first)}`;
  if (first.y === last.y && first.m === last.m) return `${first.d} a ${last.d} de ${MONTHS[last.m - 1]}${y(last)}`;
  if (first.y === last.y) return `${first.d} de ${MONTHS[first.m - 1]} a ${last.d} de ${MONTHS[last.m - 1]}${y(last)}`;
  return `${first.d} de ${MONTHS[first.m - 1]} de ${first.y} a ${last.d} de ${MONTHS[last.m - 1]} de ${last.y}`;
};

/** "21:00", "21:00–23:30" or "" (all day). */
export const eventTimeLabel = (ev) => {
  const hora = HHMM.test(str(ev && ev.horaInicio)) ? str(ev.horaInicio) : "";
  if (!hora) return "";
  const fim = HHMM.test(str(ev.horaFim)) ? str(ev.horaFim) : "";
  return fim && fim !== hora ? `${hora}–${fim}` : hora;
};

/** The machine-readable start for <time datetime>: "2026-12-24T21:00" or "2026-12-24". */
export const eventDatetime = (ev) => {
  const first = parseDay(ev && ev.inicio);
  if (!first) return "";
  const hora = HHMM.test(str(ev.horaInicio)) ? str(ev.horaInicio) : "";
  return hora ? `${dayKey(first)}T${hora}` : dayKey(first);
};

/** The price line: "Entrada livre" when free, else the owner's price, else "". */
export const priceLabel = (ev) => (ev && ev.entradaLivre === true ? "Entrada livre" : str(ev && ev.preco));

// ---- Calendar ----------------------------------------------------------------------------

const utcStamp = (ms) => new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const dateStamp = (p) => `${p.y}${pad(p.m)}${pad(p.d)}`;
const icsText = (v) => String(v).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

// RFC 5545 3.1: lines of at most 75 octets, continued with CRLF and a space.
const fold = (line) => {
  const out = [];
  let cur = "";
  let bytes = 0;
  for (const ch of line) {
    const c = ch.codePointAt(0);
    const n = c < 0x80 ? 1 : c < 0x800 ? 2 : c < 0x10000 ? 3 : 4;
    if (bytes + n > (out.length ? 74 : 75)) {
      out.push(cur);
      cur = "";
      bytes = 0;
    }
    cur += ch;
    bytes += n;
  }
  out.push(cur);
  return out.join("\r\n ");
};

/** The text of the event's description in a calendar: its short text and its link. */
const calendarDetails = (ev, pageUrl) => [str(ev.texto), priceLabel(ev), str(ev.linkEvento) || str(pageUrl)].filter(Boolean).join("\n\n");

/**
 * The .ics file of one event. o: { timeZone, uid, url (the page), location (fallback when
 * the event has no place), now (DTSTAMP) }. "" without a valid start day.
 */
export const eventIcs = (ev, o = {}) => {
  const t = eventTimes(ev, o.timeZone);
  if (!t) return "";
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Teialoom//Eventos//PT", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${String(o.uid || `${t.start}@teialoom`).replace(/[^A-Za-z0-9@._-]/g, "-")}`,
    `DTSTAMP:${utcStamp(o.now ?? Date.now())}`,
  ];
  if (t.allDay) {
    lines.push(`DTSTART;VALUE=DATE:${dateStamp(t.first)}`, `DTEND;VALUE=DATE:${dateStamp(nextDay(t.last || t.first))}`);
  } else {
    lines.push(`DTSTART:${utcStamp(t.start)}`, `DTEND:${utcStamp(t.calEnd)}`);
  }
  lines.push(`SUMMARY:${icsText(str(ev.nome) || "Evento")}`);
  const where = str(ev.local) || str(o.location);
  if (where) lines.push(`LOCATION:${icsText(where)}`);
  const details = calendarDetails(ev, o.url);
  if (details) lines.push(`DESCRIPTION:${icsText(details)}`);
  const url = str(ev.linkEvento) || str(o.url);
  if (/^https?:\/\//i.test(url)) lines.push(`URL:${url}`);
  lines.push("END:VEVENT", "END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
};

export const ICS_PREFIX = "data:text/calendar;charset=utf-8,";
/** A data: URL of an .ics text (the page's script swaps it for a blob: URL). */
export const icsHref = (text) => (text ? ICS_PREFIX + encodeURIComponent(text) : "");

/** A Google Calendar "add event" link for one event. o: { timeZone, url, location }. "" without a valid start day. */
export const googleCalendarHref = (ev, o = {}) => {
  const t = eventTimes(ev, o.timeZone);
  if (!t) return "";
  const dates = t.allDay ? `${dateStamp(t.first)}/${dateStamp(nextDay(t.last || t.first))}` : `${utcStamp(t.start)}/${utcStamp(t.calEnd)}`;
  const q = [["action", "TEMPLATE"], ["text", str(ev.nome) || "Evento"], ["dates", dates]];
  const details = calendarDetails(ev, o.url);
  if (details) q.push(["details", details]);
  const where = str(ev.local) || str(o.location);
  if (where) q.push(["location", where]);
  if (o.timeZone) q.push(["ctz", o.timeZone]);
  return `https://calendar.google.com/calendar/render?${q.map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join("&")}`;
};

// ---- schema.org --------------------------------------------------------------------------

const isoWithOffset = (ms, timeZone) => {
  const off = zoneOffset(ms, timeZone);
  const local = new Date(ms + off).toISOString().slice(0, 19);
  const sign = off < 0 ? "-" : "+";
  const a = Math.abs(off) / 60000;
  return `${local}${sign}${pad(Math.floor(a / 60))}:${pad(a % 60)}`;
};

// "12 €", "12,50 €", "desde 8€" -> "12", "12.50", "8"; text without a number -> "".
export const priceNumber = (v) => {
  const m = /(\d+(?:[.,]\d{1,2})?)/.exec(str(v).replace(/(\d)\.(\d{3})(?!\d)/g, "$1$2"));
  return m ? m[1].replace(",", ".") : "";
};

/**
 * The schema.org Event of one event. o: { timeZone, url (the page), site (absolute origin,
 * for photos), organizer ({ name, url }), place ({ name, address } of the business, used
 * when the event has no place of its own), currency }.
 */
export const eventJsonLd = (ev, o = {}) => {
  const t = eventTimes(ev, o.timeZone);
  if (!t) return null;
  const tz = o.timeZone || "Europe/Lisbon";
  const startDate = t.allDay ? dayKey(t.first) : isoWithOffset(t.start, tz);
  const hasEnd = t.horaFim || t.last;
  const endDate = !hasEnd ? undefined : t.allDay ? dayKey(t.last) : t.horaFim ? isoWithOffset(t.end, tz) : dayKey(t.last);
  const own = str(ev.local);
  const place = own ? { "@type": "Place", name: own, address: own } : o.place && o.place.address ? { "@type": "Place", name: o.place.name || o.place.address, address: o.place.address } : undefined;
  const photo = str(ev.imagem);
  const image = /^https?:\/\//i.test(photo) ? photo : photo.startsWith("/") && o.site ? `${String(o.site).replace(/\/$/, "")}${photo}` : "";
  const link = /^https?:\/\//i.test(str(ev.linkEvento)) ? str(ev.linkEvento) : "";
  const free = ev.entradaLivre === true;
  const price = free ? "0" : priceNumber(ev.preco);
  const offers = free || price ? { "@type": "Offer", price, priceCurrency: o.currency || "EUR", url: link || o.url || undefined, availability: "https://schema.org/InStock" } : undefined;
  const data = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: str(ev.nome) || "Evento",
    startDate,
    endDate,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: place,
    image: image ? [image] : undefined,
    description: str(ev.texto) || undefined,
    url: link || o.url || undefined,
    isAccessibleForFree: free ? true : undefined,
    offers,
    organizer: o.organizer && o.organizer.name ? { "@type": "Organization", name: o.organizer.name, url: o.organizer.url || undefined } : undefined,
  };
  return JSON.parse(JSON.stringify(data));
};

// ---- Checks ------------------------------------------------------------------------------

/** Problems with one event's days and times, as short English lines. */
export const eventProblems = (ev, where = "evento") => {
  const out = [];
  if (!ev || typeof ev !== "object") return out;
  const inicio = str(ev.inicio);
  if (inicio && !parseDay(inicio)) out.push(`${where}.inicio: not a day (YYYY-MM-DD)`);
  const fim = str(ev.fim);
  if (fim && !parseDay(fim)) out.push(`${where}.fim: not a day (YYYY-MM-DD)`);
  else if (fim && parseDay(inicio) && fim < inicio) out.push(`${where}.fim: before the start day`);
  for (const key of ["horaInicio", "horaFim"]) {
    const v = str(ev[key]);
    if (v && !HHMM.test(v)) out.push(`${where}.${key}: write the time as 21:00`);
  }
  if (str(ev.horaFim) && !str(ev.horaInicio)) out.push(`${where}.horaFim: needs a start time`);
  return out;
};

// ---- The page's script -------------------------------------------------------------------
// Once per live page with an Eventos section. It makes no request and stores nothing:
//   1. an upcoming event whose end (data-teia-ev-end, epoch ms) has passed since the build
//      moves to the section's "Eventos passados" list when it has one, else is hidden;
//      with none left, the empty-state text shows. Again when the tab comes back into view.
//   2. each .ics link's data: URL becomes a blob: URL (some browsers refuse to download
//      data: links). Without JavaScript the data: link stays and still works in most.
export const EVENTS_SCRIPT = `(function(){if(window.__teiaEv)return;window.__teiaEv=1;var P=${JSON.stringify(ICS_PREFIX)};
var tidy=function(){var now=Date.now();var secs=document.querySelectorAll("[data-teia-ev]");for(var s=0;s<secs.length;s++){var sec=secs[s];var items=sec.querySelectorAll("[data-teia-ev-end]");var past=sec.querySelector("[data-teia-ev-past]");var pastList=past?past.querySelector("[data-teia-ev-past-list]"):null;var left=0;
for(var i=0;i<items.length;i++){var it=items[i];if(Number(it.getAttribute("data-teia-ev-end"))>now){left++;continue;}it.removeAttribute("data-teia-ev-end");it.classList.add("is-past");if(pastList){pastList.insertBefore(it,pastList.firstChild);past.hidden=false;}else it.hidden=true;}
if(!left){var e=sec.querySelector("[data-teia-ev-empty]");if(e)e.hidden=false;var u=sec.querySelector("[data-teia-ev-list]");if(u)u.hidden=true;}}};
var blobs=function(){if(!window.Blob||!window.URL||!URL.createObjectURL)return;var links=document.querySelectorAll("a[data-teia-ics]");for(var i=0;i<links.length;i++){var a=links[i];var h=a.getAttribute("href")||"";if(h.indexOf(P)!==0)continue;try{var u=URL.createObjectURL(new Blob([decodeURIComponent(h.slice(P.length))],{type:"text/calendar;charset=utf-8"}));a.setAttribute("href",u);}catch(x){}}};
var run=function(){tidy();blobs();};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible")tidy();});
})();`;
