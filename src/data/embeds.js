/**
 * Teialoom site kit: the rules of F7 "Incorporações" (wix-class plan, principles 4 and 5).
 * Plain JS with no imports: the kit's components and the CMS (lib/embeds) use the same
 * file, so a link the CMS accepts is a link the site draws, and nothing else is.
 *
 *   parseEmbed(kind, input)    a pasted link (or a provider's <iframe> code, of which only the
 *                              src is kept) -> { ok, provider, mode, src, href } or { ok: false,
 *                              code, provider? }. Kinds: "mapa", "video", "marcacoes".
 *   detectProvider(input)      the allowlisted provider a link belongs to, whatever the kind
 *   googleMapsForAddress(q)    a Google Maps embed for an address (the map with no link)
 *   reviewWriteHref(placeId)   Google's "write a review" link for a place ID
 *   socialOf(url)              { id, name, url } for a social network profile link, or null
 *   normalizeWhatsapp(raw)     the floating WhatsApp button's settings, cleaned, with problems
 *   whatsappFor(settings, fallbackNumber, path)  what a page draws: { href, label, side } or null
 *
 * No client HTML is ever drawn: the site builds every iframe src itself from a link that
 * matched a provider's host and path patterns below. A third-party iframe loads only after
 * the visitor clicks (a facade with the provider's name and a note on its cookies), so a
 * site with embeds still sets no cookies until then and needs no banner.
 */

// ---- Providers ---------------------------------------------------------------------------
// mode "iframe": drawn in the page after a click; "link": a button that opens the provider's
// own page (the provider does not allow being framed, or asks sites to link to it).
// `company` is who sets the cookies, for the facade's note.
export const EMBED_KINDS = ["mapa", "video", "marcacoes"];

export const PROVIDERS = [
  { id: "google-maps", kind: "mapa", name: "Google Maps", company: "Google", mode: "iframe", example: "https://www.google.com/maps/place/…" },
  { id: "openstreetmap", kind: "mapa", name: "OpenStreetMap", company: "OpenStreetMap", mode: "iframe", example: "https://www.openstreetmap.org/#map=17/41.12/-8.61" },
  { id: "youtube", kind: "video", name: "YouTube", company: "Google", mode: "iframe", example: "https://www.youtube.com/watch?v=…" },
  { id: "vimeo", kind: "video", name: "Vimeo", company: "Vimeo", mode: "iframe", example: "https://vimeo.com/123456789" },
  { id: "calendly", kind: "marcacoes", name: "Calendly", company: "Calendly", mode: "iframe", example: "https://calendly.com/o-seu-nome" },
  { id: "cal-com", kind: "marcacoes", name: "Cal.com", company: "Cal.com", mode: "iframe", example: "https://cal.com/o-seu-nome" },
  { id: "google-calendar", kind: "marcacoes", name: "Google Calendar", company: "Google", mode: "iframe", example: "https://calendar.google.com/calendar/appointments/schedules/…" },
  { id: "fresha", kind: "marcacoes", name: "Fresha", company: "Fresha", mode: "link", example: "https://www.fresha.com/a/…" },
  { id: "treatwell", kind: "marcacoes", name: "Treatwell", company: "Treatwell", mode: "link", example: "https://www.treatwell.pt/estabelecimento/…" },
  { id: "booksy", kind: "marcacoes", name: "Booksy", company: "Booksy", mode: "link", example: "https://booksy.com/pt-pt/…" },
  { id: "simplybook", kind: "marcacoes", name: "SimplyBook.me", company: "SimplyBook.me", mode: "iframe", example: "https://o-seu-negocio.simplybook.me" },
  { id: "thefork", kind: "marcacoes", name: "TheFork", company: "TheFork", mode: "link", example: "https://www.thefork.pt/restaurante/…" },
  { id: "doctoralia", kind: "marcacoes", name: "Doctoralia", company: "Doctoralia", mode: "link", example: "https://www.doctoralia.pt/…" },
];

export const providerById = (id) => PROVIDERS.find((p) => p.id === id) || null;
export const providersOf = (kind) => PROVIDERS.filter((p) => p.kind === kind);

// Problem codes parseEmbed answers (the CMS words them; the build log prints the code):
//   empty, not-a-link, not-https, unknown-site, wrong-kind, short-link, incomplete
export const EMBED_CODES = ["empty", "not-a-link", "not-https", "unknown-site", "wrong-kind", "short-link", "incomplete"];

const str = (v) => (typeof v === "string" ? v : "");
const MAX_INPUT = 2000;
// A path segment: letters, digits, . _ ~ - and percent-escapes of letters only (accents), never
// an escaped quote, bracket, space or slash.
const SEG = { test: (s) => /^(?:[A-Za-z0-9._~-]|%[89A-Fa-f][0-9A-Fa-f])+$/.test(s) };

// The src of a pasted <iframe …> (Google Maps' "Incorporar um mapa" gives one), else the text.
const unwrap = (input) => {
  const s = str(input).trim().slice(0, MAX_INPUT * 4);
  const m = s.match(/<iframe\b[^>]*\ssrc\s*=\s*("([^"]*)"|'([^']*)')/i);
  const raw = m ? (m[2] ?? m[3] ?? "") : s;
  return raw.replace(/&amp;/g, "&").trim();
};

const toUrl = (input) => {
  let s = unwrap(input);
  if (!s) return { error: "empty" };
  if (s.length > MAX_INPUT || /\s/.test(s)) return { error: "not-a-link" };
  if (/^\/\//.test(s)) s = `https:${s}`;
  // "www.youtube.com/…" without the scheme, as people often paste it.
  if (!/^[a-z][a-z0-9+.-]*:/i.test(s) && /^[a-z0-9-]+(\.[a-z0-9-]+)+(\/|$)/i.test(s)) s = `https://${s}`;
  let url;
  try {
    url = new URL(s);
  } catch {
    return { error: "not-a-link" };
  }
  if (url.protocol === "http:") url.protocol = "https:";
  if (url.protocol !== "https:") return { error: "not-https" };
  if (url.username || url.password || url.port) return { error: "not-a-link" };
  return { url, host: url.hostname.toLowerCase().replace(/\.$/, "") };
};

const segments = (url) => url.pathname.split("/").filter(Boolean);
const num = (v) => (typeof v === "string" && /^-?\d{1,3}(\.\d+)?$/.test(v) ? Number(v) : NaN);
const round = (n) => Math.round(n * 1e6) / 1e6;

// ---- One matcher per provider: host test, then the link -> { src?, href } or an error code.
const GOOGLE_HOST = /^(www\.|maps\.)?google\.(com|pt|co\.uk|es|fr|de|it|nl|be|ch|ie|at)$/;

const googleMapsQueryEmbed = (q, zoom) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(q)}${zoom ? `&z=${zoom}` : ""}&output=embed&hl=pt-PT`;

export const googleMapsForAddress = (q) => {
  const text = str(q).trim().replace(/\s+/g, " ").slice(0, 300);
  return text ? googleMapsQueryEmbed(text, 16) : "";
};

const MATCHERS = {
  "google-maps": {
    host: (h) => GOOGLE_HOST.test(h) || h === "maps.app.goo.gl" || h === "goo.gl",
    parse(url, host) {
      if (host === "maps.app.goo.gl" || host === "goo.gl") return { error: "short-link" };
      const segs = segments(url);
      if (segs[0] !== "maps" && host !== "maps.google.com" && host !== "maps.google.pt") return { error: "incomplete" };
      const rest = segs[0] === "maps" ? segs.slice(1) : segs;
      // The embed code's own address: kept as it is (only the pb parameter).
      if (rest[0] === "embed") {
        const pb = url.searchParams.get("pb");
        if (!pb || !/^[A-Za-z0-9!._~%*:,+-]+$/.test(pb)) return { error: "incomplete" };
        return { src: `https://www.google.com/maps/embed?pb=${pb}`, href: "" };
      }
      const zoomOf = (s) => {
        const m = /@-?\d+(\.\d+)?,-?\d+(\.\d+)?,(\d{1,2}(\.\d+)?)z/.exec(s || "");
        return m ? Math.min(21, Math.max(3, Math.round(Number(m[3])))) : 0;
      };
      const at = rest.find((s) => s.startsWith("@"));
      let q = "";
      if ((rest[0] === "place" || rest[0] === "search") && rest[1] && !rest[1].startsWith("@")) q = decodeURIComponent(rest[1].replace(/\+/g, " "));
      if (!q) q = url.searchParams.get("q") || url.searchParams.get("query") || url.searchParams.get("destination") || "";
      if (!q && at) {
        const m = /^@(-?\d+(\.\d+)?),(-?\d+(\.\d+)?)/.exec(at);
        if (m) q = `${m[1]},${m[3]}`;
      }
      q = q.trim().slice(0, 300);
      if (!q) return { error: "incomplete" };
      return { src: googleMapsQueryEmbed(q, zoomOf(at) || 16), href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}` };
    },
  },
  openstreetmap: {
    host: (h) => h === "www.openstreetmap.org" || h === "openstreetmap.org" || h === "osm.org",
    parse(url) {
      const segs = segments(url);
      if (segs[0] === "export" && segs[1] === "embed.html") {
        const bbox = (url.searchParams.get("bbox") || "").split(",").map(num);
        if (bbox.length !== 4 || bbox.some(Number.isNaN)) return { error: "incomplete" };
        const marker = (url.searchParams.get("marker") || "").split(",").map(num);
        const layer = /^[a-z]{3,20}$/.test(url.searchParams.get("layer") || "") ? url.searchParams.get("layer") : "mapnik";
        const hasMarker = marker.length === 2 && !marker.some(Number.isNaN);
        const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox.map(round).join("%2C")}&layer=${layer}${hasMarker ? `&marker=${marker.map(round).join("%2C")}` : ""}`;
        const lat = hasMarker ? marker[0] : (bbox[1] + bbox[3]) / 2;
        const lon = hasMarker ? marker[1] : (bbox[0] + bbox[2]) / 2;
        return { src, href: `https://www.openstreetmap.org/?mlat=${round(lat)}&mlon=${round(lon)}#map=17/${round(lat)}/${round(lon)}` };
      }
      const hash = /map=(\d{1,2})\/(-?\d{1,3}(?:\.\d+)?)\/(-?\d{1,3}(?:\.\d+)?)/.exec(url.hash || "");
      const mlat = num(url.searchParams.get("mlat") || "");
      const mlon = num(url.searchParams.get("mlon") || "");
      const zoom = hash ? Math.min(19, Math.max(3, Number(hash[1]))) : 17;
      const lat = !Number.isNaN(mlat) ? mlat : hash ? Number(hash[2]) : NaN;
      const lon = !Number.isNaN(mlon) ? mlon : hash ? Number(hash[3]) : NaN;
      if (Number.isNaN(lat) || Number.isNaN(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) return { error: "incomplete" };
      const d = (360 / 2 ** zoom) * 1.6;
      const bbox = [lon - d, lat - d / 2, lon + d, lat + d / 2].map(round);
      return {
        src: `https://www.openstreetmap.org/export/embed.html?bbox=${bbox.join("%2C")}&layer=mapnik&marker=${round(lat)}%2C${round(lon)}`,
        href: `https://www.openstreetmap.org/?mlat=${round(lat)}&mlon=${round(lon)}#map=${zoom}/${round(lat)}/${round(lon)}`,
      };
    },
  },
  youtube: {
    host: (h) => /^(www\.|m\.)?youtube\.com$/.test(h) || h === "youtu.be" || /^(www\.)?youtube-nocookie\.com$/.test(h),
    parse(url, host) {
      const segs = segments(url);
      let id = "";
      if (host === "youtu.be") id = segs[0] || "";
      else if (segs[0] === "watch") id = url.searchParams.get("v") || "";
      else if (["embed", "shorts", "live", "v"].includes(segs[0])) id = segs[1] || "";
      if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return { error: "incomplete" };
      const t = url.searchParams.get("t") || url.searchParams.get("start") || "";
      const m = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/.exec(t);
      const start = t && m ? Number(m[1] || 0) * 3600 + Number(m[2] || 0) * 60 + Number(m[3] || 0) : 0;
      return {
        src: `https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=1${start ? `&start=${start}` : ""}`,
        href: `https://www.youtube.com/watch?v=${id}${start ? `&t=${start}s` : ""}`,
      };
    },
  },
  vimeo: {
    host: (h) => /^(www\.|player\.)?vimeo\.com$/.test(h),
    parse(url, host) {
      const segs = segments(url);
      let id = "";
      let hash = url.searchParams.get("h") || "";
      if (host === "player.vimeo.com") id = segs[0] === "video" ? segs[1] || "" : "";
      else {
        const i = segs.findIndex((s) => /^\d{5,12}$/.test(s));
        if (i >= 0) {
          id = segs[i];
          if (!hash && /^[0-9a-f]{6,20}$/i.test(segs[i + 1] || "")) hash = segs[i + 1];
        }
      }
      if (!/^\d{5,12}$/.test(id)) return { error: "incomplete" };
      if (hash && !/^[0-9a-f]{6,20}$/i.test(hash)) hash = "";
      return {
        src: `https://player.vimeo.com/video/${id}?dnt=1&autoplay=1${hash ? `&h=${hash}` : ""}`,
        href: `https://vimeo.com/${id}${hash ? `/${hash}` : ""}`,
      };
    },
  },
  calendly: {
    host: (h) => /^(www\.)?calendly\.com$/.test(h),
    parse(url) {
      const segs = segments(url).slice(0, 2);
      if (!segs.length || !segs.every((s) => SEG.test(s))) return { error: "incomplete" };
      const path = segs.join("/");
      return { src: `https://calendly.com/${path}?hide_gdpr_banner=1`, href: `https://calendly.com/${path}` };
    },
  },
  "cal-com": {
    host: (h) => /^(www\.|app\.)?cal\.com$/.test(h) || /^(www\.)?cal\.eu$/.test(h),
    parse(url, host) {
      const segs = segments(url).filter((s) => s !== "embed").slice(0, 3);
      if (!segs.length || !segs.every((s) => SEG.test(s))) return { error: "incomplete" };
      const origin = host.endsWith("cal.eu") ? "https://cal.eu" : "https://cal.com";
      const path = segs.join("/");
      return { src: `${origin}/${path}/embed?embedType=inline`, href: `${origin}/${path}` };
    },
  },
  "google-calendar": {
    host: (h) => h === "calendar.google.com" || h === "calendar.app.google",
    parse(url, host) {
      if (host === "calendar.app.google") {
        const segs = segments(url);
        if (segs.length !== 1 || !/^[A-Za-z0-9_-]{6,64}$/.test(segs[0])) return { error: "incomplete" };
        return { href: `https://calendar.app.google/${segs[0]}`, linkOnly: true };
      }
      const segs = segments(url);
      const i = segs.indexOf("schedules");
      if (segs[0] !== "calendar" || segs[i - 1] !== "appointments" || i < 0) return { error: "incomplete" };
      const id = segs[i + 1] || "";
      if (!/^[A-Za-z0-9_-]{10,200}$/.test(id)) return { error: "incomplete" };
      const base = `https://calendar.google.com/calendar/appointments/schedules/${id}`;
      return { src: `${base}?gv=true`, href: base };
    },
  },
  fresha: {
    host: (h) => /^(www\.)?fresha\.com$/.test(h),
    parse: (url) => pathLink(url, 1),
  },
  treatwell: {
    host: (h) => /^(www\.)?treatwell\.(pt|es|co\.uk|fr|de|it|nl|be|at|ch|ie|lt|gr)$/.test(h),
    parse: (url) => pathLink(url, 1),
  },
  booksy: {
    host: (h) => /^(www\.)?booksy\.com$/.test(h),
    parse: (url) => pathLink(url, 2),
  },
  simplybook: {
    host: (h) => /^[a-z0-9-]{2,63}\.simplybook\.(me|it|pro|net|asia|cc|us|vip)$/.test(h) && !/^(www|app|help|blog|news)\./.test(h),
    parse(url, host) {
      return { src: `https://${host}/v2/?widget-type=iframe`, href: `https://${host}/v2/` };
    },
  },
  thefork: {
    host: (h) => /^(www\.)?(thefork\.(pt|com|fr|es|it|co\.uk|ch|be|nl|se|dk|at|com\.au|com\.br)|lafourchette\.com|eltenedor\.es)$/.test(h),
    parse: (url) => pathLink(url, 1),
  },
  doctoralia: {
    host: (h) => /^(www\.)?doctoralia\.(pt|es|com\.br|it|com\.mx|cl|co|com\.pe|com\.ar)$/.test(h),
    parse: (url) => pathLink(url, 1),
  },
};

// A link-only provider: a page of the provider with at least `min` path segments, query kept
// only for the parameters people's booking links carry (none are needed), fragment dropped.
function pathLink(url, min) {
  const segs = segments(url);
  if (segs.length < min || !segs.every((s) => SEG.test(s))) return { error: "incomplete" };
  return { href: `https://${url.hostname.toLowerCase()}/${segs.join("/")}` };
}

/** The provider a link belongs to, whatever the kind; null when none of the allowlist. */
export const detectProvider = (input) => {
  const u = toUrl(input);
  if (u.error) return null;
  return PROVIDERS.find((p) => MATCHERS[p.id].host(u.host)) || null;
};

/**
 * A link for a kind's block -> { ok: true, provider, mode, src, href } (src only for
 * mode "iframe") or { ok: false, code, provider } (provider when the link is a known one,
 * e.g. a YouTube link pasted in a map, code "wrong-kind").
 */
export const parseEmbed = (kind, input) => {
  const u = toUrl(input);
  if (u.error) return { ok: false, code: u.error, provider: null };
  const provider = PROVIDERS.find((p) => MATCHERS[p.id].host(u.host)) || null;
  if (!provider) return { ok: false, code: "unknown-site", provider: null };
  if (provider.kind !== kind) return { ok: false, code: "wrong-kind", provider };
  const r = MATCHERS[provider.id].parse(u.url, u.host);
  if (r.error) return { ok: false, code: r.error, provider };
  const mode = r.linkOnly || provider.mode === "link" || !r.src ? "link" : "iframe";
  return { ok: true, provider, mode, src: mode === "iframe" ? r.src : "", href: r.href || "" };
};

/** "" when a stored link is fine for the kind (or empty and allowed), else its problem code. */
export const embedProblem = (kind, value, { optional = false } = {}) => {
  if (optional && str(value).trim() === "") return "";
  const r = parseEmbed(kind, value);
  return r.ok ? "" : r.code;
};

// ---- Reviews (Omnibus: say whether and how reviews are checked) ---------------------------
export const REVIEW_SOURCES = [
  { id: "google", name: "Google" },
  { id: "facebook", name: "Facebook" },
  { id: "tripadvisor", name: "TripAdvisor" },
  { id: "outra", name: "Outra" },
];
export const REVIEW_RATINGS = ["1", "2", "3", "4", "5"];
export const reviewSource = (id) => REVIEW_SOURCES.find((s) => s.id === id) || REVIEW_SOURCES[REVIEW_SOURCES.length - 1];

// A Google place ID ("ChIJ…" for most places). Kept loose: Google's IDs vary in length.
export const PLACE_ID = /^[A-Za-z0-9_-]{16,300}$/;
export const reviewWriteHref = (placeId) => {
  const id = str(placeId).trim();
  return PLACE_ID.test(id) ? `https://search.google.com/local/writereview?placeid=${id}` : "";
};

const joinNames = (names) => (names.length <= 1 ? names.join("") : `${names.slice(0, -1).join(", ")} e ${names[names.length - 1]}`);

/**
 * The automatic "Como verificamos as avaliações" text, from the sources the reviews come from
 * (DL 57/2008 as amended by DL 109-G/2021): used when the section's own note is empty.
 */
export const automaticReviewNote = (reviews) => {
  const ids = [...new Set((Array.isArray(reviews) ? reviews : []).map((r) => reviewSource(r && r.fonte).id))];
  const named = ids.filter((id) => id !== "outra").map((id) => reviewSource(id).name);
  const first = named.length
    ? `As avaliações desta página foram copiadas sem alterações de ${joinNames(named)}, onde podem ser consultadas${ids.includes("outra") ? "; as restantes chegaram-nos diretamente de clientes" : ""}.`
    : "As avaliações desta página chegaram-nos diretamente de clientes e são mostradas sem alterações.";
  return `${first} Não confirmamos se cada autor usou os nossos serviços e não oferecemos nada em troca de avaliações.`;
};

/** The average of the ratings, one decimal, and how many; null when none. */
export const reviewSummary = (reviews) => {
  const notes = (Array.isArray(reviews) ? reviews : []).map((r) => Number(r && r.nota)).filter((n) => n >= 1 && n <= 5);
  if (!notes.length) return null;
  const avg = Math.round((notes.reduce((a, b) => a + b, 0) / notes.length) * 10) / 10;
  return { average: avg, count: notes.length, text: String(avg).replace(".", ",") };
};

// ---- Social networks (links only: no feeds, nothing loaded from the networks) -------------
export const SOCIAL_NETWORKS = [
  { id: "instagram", name: "Instagram", host: /^(www\.)?instagram\.com$/ },
  { id: "facebook", name: "Facebook", host: /^(www\.|m\.|business\.)?facebook\.com$|^fb\.me$/ },
  { id: "tiktok", name: "TikTok", host: /^(www\.)?tiktok\.com$/ },
  { id: "youtube", name: "YouTube", host: /^(www\.|m\.)?youtube\.com$/ },
  { id: "linkedin", name: "LinkedIn", host: /^([a-z]{2,3}\.|www\.)?linkedin\.com$/ },
  { id: "x", name: "X", host: /^(www\.)?(x|twitter)\.com$/ },
  { id: "pinterest", name: "Pinterest", host: /^([a-z]{2}\.|www\.)?pinterest\.(com|pt)$/ },
  { id: "threads", name: "Threads", host: /^(www\.)?threads\.(net|com)$/ },
  { id: "google", name: "Google", host: /^(g\.page|maps\.app\.goo\.gl|(www\.)?google\.(com|pt))$/ },
  { id: "tripadvisor", name: "TripAdvisor", host: /^(www\.)?tripadvisor\.(pt|com|co\.uk|es|fr)$/ },
];

/** A social profile link -> { id, name, url }; null for anything else (or a bare home page). */
export const socialOf = (input) => {
  const u = toUrl(input);
  if (u.error) return null;
  const net = SOCIAL_NETWORKS.find((n) => n.host.test(u.host));
  if (!net) return null;
  if (u.url.pathname.replace(/\/+$/, "") === "" && !/^(g\.page|maps\.app\.goo\.gl|fb\.me)$/.test(u.host)) return null;
  u.url.hash = "";
  return { id: net.id, name: net.name, url: u.url.href };
};

// ---- The floating WhatsApp button (src/content/site.json `whatsapp`) ----------------------
//   { ativo, numero, mensagem, rotulo, posicao: "direita"|"esquerda",
//     paginas: [{ endereco: "/servicos" | "/blog/*", mensagem, esconder }] }
// `numero` empty uses the business profile's WhatsApp (else its phone). A page's own
// `mensagem` replaces the general one; `esconder` leaves the button off that page.
export const WHATSAPP_KEY = "whatsapp";
export const WHATSAPP_SIDES = ["direita", "esquerda"];
export const WHATSAPP_LIMITS = { message: 300, label: 24, pages: 40, address: 120 };
export const WHATSAPP_DEFAULT = { ativo: false, numero: "", mensagem: "", rotulo: "", posicao: "direita", paginas: [] };

/** A phone as WhatsApp wants it (digits, with the country code), or "". 9 digits are Portuguese. */
export const whatsappNumber = (phone) => {
  let d = str(phone).replace(/[\s().-]/g, "");
  if (d.startsWith("+")) d = d.slice(1);
  else if (d.startsWith("00")) d = d.slice(2);
  else if (/^9\d{8}$/.test(d) || /^2\d{8}$/.test(d)) d = `351${d}`;
  return /^\d{8,15}$/.test(d) ? d : "";
};

const ADDRESS = /^\/[a-z0-9\-/]*(\/\*)?$/;
export const cleanPath = (p) => (str(p).replace(/[?#].*$/, "").replace(/\.html$/, "").replace(/\/index$/, "").replace(/\/+$/, "") || "/");

/** The settings cleaned to the shape above, and what was wrong as { path, code } (codes: number, message, label, side, address, pages). */
export const normalizeWhatsapp = (raw) => {
  const r = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  const problems = [];
  const text = (v, max, path, code) => {
    const s = str(v).replace(/\s+/g, " ").trim();
    if (s.length > max) problems.push({ path, code });
    return s.slice(0, max);
  };
  const numero = str(r.numero).trim();
  if (numero && !whatsappNumber(numero)) problems.push({ path: "numero", code: "number" });
  const posicao = WHATSAPP_SIDES.includes(r.posicao) ? r.posicao : "direita";
  if (r.posicao !== undefined && !WHATSAPP_SIDES.includes(r.posicao)) problems.push({ path: "posicao", code: "side" });
  const list = Array.isArray(r.paginas) ? r.paginas : [];
  if (list.length > WHATSAPP_LIMITS.pages) problems.push({ path: "paginas", code: "pages" });
  const seen = new Set();
  const paginas = [];
  list.slice(0, WHATSAPP_LIMITS.pages).forEach((p, i) => {
    const o = p && typeof p === "object" ? p : {};
    const endereco = str(o.endereco).trim().toLowerCase();
    const clean = endereco.endsWith("/*") ? `${cleanPath(endereco.slice(0, -2))}/*`.replace("//*", "/*") : cleanPath(endereco);
    if (!endereco || endereco.length > WHATSAPP_LIMITS.address || !ADDRESS.test(endereco) || endereco.includes("..")) {
      problems.push({ path: `paginas.${i}.endereco`, code: "address" });
      return;
    }
    if (seen.has(clean)) return;
    seen.add(clean);
    paginas.push({ endereco: clean, mensagem: text(o.mensagem, WHATSAPP_LIMITS.message, `paginas.${i}.mensagem`, "message"), esconder: o.esconder === true });
  });
  const value = {
    ativo: r.ativo === true,
    numero: whatsappNumber(numero) ? numero : "",
    mensagem: text(r.mensagem, WHATSAPP_LIMITS.message, "mensagem", "message"),
    rotulo: text(r.rotulo, WHATSAPP_LIMITS.label, "rotulo", "label"),
    posicao,
    paginas,
  };
  return { value, problems };
};

/** The page rule for a path: an exact address first, then the longest "/x/*". */
export const whatsappPageRule = (paginas, path) => {
  const here = cleanPath(path);
  const list = Array.isArray(paginas) ? paginas : [];
  const exact = list.find((p) => p.endereco === here);
  if (exact) return exact;
  return list
    .filter((p) => p.endereco.endsWith("/*") && (here === p.endereco.slice(0, -2) || here.startsWith(p.endereco.slice(0, -1)) || p.endereco === "/*"))
    .sort((a, b) => b.endereco.length - a.endereco.length)[0] || null;
};

/** What the page at `path` draws: { href, label, side, number } or null (off, hidden here, or no number). */
export const whatsappFor = (settings, fallbackNumber, path) => {
  if (!settings || typeof settings !== "object" || settings.ativo !== true) return null;
  const { value } = normalizeWhatsapp(settings);
  const number = whatsappNumber(value.numero) || whatsappNumber(fallbackNumber);
  if (!number) return null;
  const rule = whatsappPageRule(value.paginas, path);
  if (rule && rule.esconder) return null;
  const message = (rule && rule.mensagem) || value.mensagem;
  return {
    href: `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ""}`,
    label: value.rotulo || "WhatsApp",
    side: value.posicao,
    number,
  };
};
