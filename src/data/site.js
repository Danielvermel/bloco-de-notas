/**
 * The site's content, built from the JSON the CMS edits: src/content/negocio.json (the
 * business profile: name, contacts, address, hours, social links; edited in the CMS's
 * "O meu negócio" page, SITE-CONTRACT 2c), src/content/site.json (the rest of the site's
 * details), src/content/pages/home.json (homepage) and src/content/servicos/<slug>.json
 * (one per service).
 *
 * Anything exported here is rendered into the page *and* into the structured
 * data (JSON-LD), so the two cannot drift apart: the FAQ block and the
 * FAQPage schema are generated from the same `faq` array.
 *
 * Values derived from another field (phone links, the opening hours line,
 * testimonial initials, image sizes) are computed here, so a client edits
 * one field and never types a number only the browser needs.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { imageMetadata } from "astro/assets/utils";
import details from "../content/site.json";
import negocio from "../content/negocio.json";
import home from "../content/pages/home.json";
import textos from "../content/textos.json";
import { hoursRows, telHref, whatsappHref } from "./negocio.js";
import { withBlocks } from "./blocos-site.js";
import aparencia from "../content/aparencia.json";
import { cardTitleOf } from "./share-card.js";
import { shareCardFor } from "../share-cards.js";

/** Site-wide interface texts (menu, buttons, footer, form labels...), src/content/textos.json. */
export { textos };

/** The business profile (src/content/negocio.json), for the kit's components. */
export { negocio };

/** Intrinsic size of a file in public/, read at build time so nobody types it. */
async function publicSize(src) {
  const { width, height } = await imageMetadata(readFileSync(join(process.cwd(), "public", src)), src);
  return { w: width, h: height };
}

/**
 * The same for a photo a section shows: { w, h }, or {} when the path is not a file in
 * public/ (empty, a data: placeholder), so the page draws it without width and height.
 */
export async function sizeOf(src) {
  if (typeof src !== "string" || !src.startsWith("/") || src.startsWith("//")) return {};
  try {
    return await publicSize(src);
  } catch {
    return {};
  }
}

// "07:30" -> "7h30", the way the page prints times.
const hm = (t) => t.replace(/^0/, "").replace(":", "h");

const contactos = negocio.contactos ?? {};
const address = negocio.moradas?.[0] ?? {};
const phone = String(contactos.telefone ?? "").trim();
const phoneE164 = phone.replace(/[^\d+]/g, "");
// The first hours set, days with the same hours grouped (negocio.js), open days only.
const openRows = hoursRows(negocio.horarios?.[0]).filter((r) => r.times);
const SHORT_DAYS = { seg: "Seg", ter: "Ter", qua: "Qua", qui: "Qui", sex: "Sex", sab: "Sáb", dom: "Dom" };
const LONG_DAYS = { seg: "segunda", ter: "terça", qua: "quarta", qui: "quinta", sex: "sexta", sab: "sábado", dom: "domingo" };
const WEEKDAYS = ["seg", "ter", "qua", "qui", "sex"];
const ranges = (times) => times.split(", ").map((r) => r.split("–").map(hm));
// "Seg–Sex · 7h30–19h00", as the contact section and the service pages print it.
const hoursShort = openRows
  .map((r) => {
    const days = r.days.length > 1 ? `${SHORT_DAYS[r.days[0]]}–${SHORT_DAYS[r.days.at(-1)]}` : SHORT_DAYS[r.days[0]];
    return `${days} · ${ranges(r.times).map(([a, b]) => `${a}–${b}`).join(", ")}`;
  })
  .join(" · ");
// "segunda a sexta-feira, das 7h30 às 19h00", as llms.txt writes it.
const dayLong = (d, last) => (last && WEEKDAYS.includes(d) ? `${LONG_DAYS[d]}-feira` : LONG_DAYS[d]);
const hoursLong = openRows
  .map((r) => {
    const days = r.days.length > 1 ? `${dayLong(r.days[0], false)} a ${dayLong(r.days.at(-1), true)}` : dayLong(r.days[0], true);
    return `${days}, ${ranges(r.times).map(([a, b]) => `das ${a} às ${b}`).join(" e ")}`;
  })
  .join("; ");

export const site = {
  url: "https://blocodenotas.com.pt",
  name: negocio.identidade?.nome,
  shortName: details.shortName,
  tagline: details.tagline,
  phone,
  phoneHref: telHref(phone),
  phoneE164,
  // As said on the phone: "+351 910 533 646" -> "910 533 646".
  phoneSpoken: phone.replace(/^\+351\s*/, ""),
  whatsapp: whatsappHref(contactos.whatsapp || phone),
  email: contactos.email,
  street: address.rua,
  locality: address.localidade,
  postalCode: address.codigoPostal,
  country: negocio.identidade?.pais ?? "PT",
  mapsLink: details.mapsLink,
  // The Google Maps listing, where the reviews are shown (the profile's Google link).
  reviewsLink: negocio.redes?.google || details.mapsLink,
  // Not in the CMS: the street map (scripts/build-street-map.mjs) is drawn
  // around these, so moving them means rebuilding the map too. The profile's
  // address carries the same point for the business's JSON-LD.
  lat: 41.1065368,
  lng: -8.6017534,
  hours: hoursShort,
  hoursLong,
  rating: details.rating,
  ratingValue: details.rating.replace(",", "."),
  // The one place the number of Google reviews is written.
  reviewCount: details.reviewCount,
  instagram: negocio.redes?.instagram,
  facebook: negocio.redes?.facebook,
  footerText: details.footerText,
  ogImage: "/img/og-image.jpg",
  developer: { name: "teialoom.com", url: "https://teialoom.com" },
};

/**
 * The image a share on WhatsApp, Facebook or LinkedIn shows (og:image and twitter:image,
 * Teialoom 2.33 G10, SITE-CONTRACT 2b), in this order:
 *   1. the page's own share image, chosen in the CMS's SEO panel (with its description);
 *   2. the site's chosen share image (home.json seo.image), so a site that picked one keeps it;
 *   3. the automatic 1200 × 630 card the build draws in the site's colours, with the page's
 *      title (`title`, without " · Bloco de Notas") and the logo (src/share-cards.js);
 *   4. site.ogImage, when no card is drawn (`astro dev`, a machine without fonts).
 * The size of a chosen image is read from the file, so og:image:width/height stay true; the
 * default keeps the 1200 x 630 the pages have always declared for it.
 * Returns { src, w?, h?, alt, type? } (type "image/png" for a card).
 */
export async function shareImageOf(src, { title = "", alt = "" } = {}) {
  const sized = async (s) => (/^https?:\/\//.test(s) ? {} : await publicSize(s).catch(() => ({})));
  if (src) return { src, ...(await sized(src)), alt: String(alt || "").trim() };
  const chosen = String(home.seo?.image || "").trim();
  if (chosen) return { src: chosen, ...(await sized(chosen)), alt: String(home.seo?.imageAlt || "").trim() };
  const card = await shareCardFor({
    title: cardTitleOf(cardTitleOf(title, site.name), site.shortName),
    siteName: site.name,
    site: site.url,
    aparencia,
    logo: typeof negocio.marca?.logo === "string" && negocio.marca.logo ? negocio.marca.logo : "/img/logo.png",
  });
  if (card) return { src: card.url, w: card.width, h: card.height, alt: card.alt, type: "image/png" };
  return { src: site.ogImage, w: 1200, h: 630, alt: "" };
}

/** The homepage's Google title and description and its share card (home.json `seo`). */
export const homeSeo = { ...home.seo, share: await shareImageOf(home.seo.image, { title: home.seo.title, alt: home.seo.imageAlt }) };

/**
 * The home page's sections (home.json `seccoes`, the page model: SITE-CONTRACT 6d) that the
 * live site shows, in order: not hidden, with an id. The page draws them through
 * src/components/page/Sections.astro (src/data/page.js checks them); this is for what other
 * pages and files take from them (the menu, the service pages' testimonial and contact
 * section, llms.txt, the FAQ's JSON-LD).
 */
const seccoes = withBlocks(Array.isArray(home.seccoes) ? home.seccoes : []);
export const homeSections = seccoes.filter((s) => s && typeof s.id === "string" && s.oculta !== true);
/** The first shown section of a kind, or undefined. */
export const homeSection = (tipo) => homeSections.find((s) => s.tipo === tipo);

// The menus link to the first shown home section of a kind, by its id; a kind the page
// does not show (hidden or removed) has no link. `key` is the label's path in textos.json,
// for the CMS's visual editor.
const toKind = (tipo, label, key) => {
  const section = homeSection(tipo);
  return section ? [{ href: `#${section.id}`, label, key }] : [];
};
/**
 * The header's and the footer's automatic menus from the menu words (textos.json `menu`, or
 * a translated copy's: F19, src/data/idiomas-bloco.js).
 * No "Contactos" link: the header's "Contacte-nos" button already goes there,
 * and the footer has its own Contactos column. The FAQ stays reachable from
 * the footer only, to keep the top menu short.
 */
export const menusFrom = (menu) => {
  const BLOG = { href: "/blog", label: menu.blog, key: "menu.blog" };
  const MAIN = [
    ...toKind("servicos", menu.servicos, "menu.servicos"),
    ...toKind("porque-nos", menu.porqueNos, "menu.porqueNos"),
    ...toKind("galeria", menu.espaco, "menu.espaco"),
  ];
  return { nav: [...MAIN, BLOG], footerNav: [...MAIN, ...toKind("perguntas", menu.faq, "menu.faq"), BLOG] };
};
export const { nav, footerNav } = menusFrom(textos.menu);

/** The home page's content file (seo, seccoes). */
export { home };

/**
 * Phosphor Icons (duotone), inlined so the page makes no icon-font request.
 * Kept in code, not in the CMS: an SVG path is not something to edit in a
 * form. A service added in the CMS without an icon here gets the first one.
 */
const icons = {
  "apoio-ao-estudo":
    '<path d="M48,72h64V184H48ZM190.64,38.39a8,8,0,0,0-9.5-6.21l-46.81,10a8.07,8.07,0,0,0-6.15,9.57L139.79,107l62.46-13.42Z" opacity="0.2"/><path d="M231.65,194.55,198.46,36.75a16,16,0,0,0-19-12.39L132.65,34.42a16.08,16.08,0,0,0-12.3,19l33.19,157.8A16,16,0,0,0,169.16,224a16.25,16.25,0,0,0,3.38-.36l46.81-10.06A16.09,16.09,0,0,0,231.65,194.55ZM136,50.15c0-.06,0-.09,0-.09l46.8-10,3.33,15.87L139.33,66Zm6.62,31.47,46.82-10.05,3.34,15.9L146,97.53Zm6.64,31.57,46.82-10.06,13.3,63.24-46.82,10.06ZM216,197.94l-46.8,10-3.33-15.87L212.67,182,216,197.85C216,197.91,216,197.94,216,197.94ZM104,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V48A16,16,0,0,0,104,32ZM56,48h48V64H56Zm0,32h48v96H56Zm48,128H56V192h48v16Z"/>',
  "explicacoes":
    '<path d="M192,80v96H104a32,32,0,1,0-32-32H64V80Z" opacity="0.2"/><path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H53.39a8,8,0,0,0,7.23-4.57,48,48,0,0,1,86.76,0,8,8,0,0,0,7.23,4.57H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM80,144a24,24,0,1,1,24,24A24,24,0,0,1,80,144Zm136,56H159.43a64.39,64.39,0,0,0-28.83-26.16,40,40,0,1,0-53.2,0A64.39,64.39,0,0,0,48.57,200H40V56H216ZM56,96V80a8,8,0,0,1,8-8H192a8,8,0,0,1,8,8v96a8,8,0,0,1-8,8H176a8,8,0,0,1,0-16h8V88H72v8a8,8,0,0,1-16,0Z"/>',
  "transporte-e-refeicoes":
    '<path d="M248,112v64a8,8,0,0,1-8,8H216a24,24,0,0,0-48,0H104a24,24,0,0,0-48,0H32a8,8,0,0,1-8-8V112Z" opacity="0.2"/><path d="M254.07,106.79,208.53,53.73A16,16,0,0,0,196.26,48H32A16,16,0,0,0,16,64V176a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V112A8,8,0,0,0,254.07,106.79ZM230.59,104H176V64h20.26ZM104,104V64h56v40ZM88,64v40H32V64ZM80,200a16,16,0,1,1,16-16A16,16,0,0,1,80,200Zm112,0a16,16,0,1,1,16-16A16,16,0,0,1,192,200Zm31-24a32,32,0,0,0-62,0H111a32,32,0,0,0-62,0H32V120H240v56Z"/>',
  "atividades-de-verao":
    '<path d="M192,144a64.33,64.33,0,0,1-2,16H66a64,64,0,1,1,126-16Z" opacity="0.2"/><path d="M240,152H199.55a73.54,73.54,0,0,0,.45-8,72,72,0,0,0-144,0,73.54,73.54,0,0,0,.45,8H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16ZM72,144a56,56,0,1,1,111.41,8H72.59A56.13,56.13,0,0,1,72,144Zm144,56a8,8,0,0,1-8,8H48a8,8,0,0,1,0-16H208A8,8,0,0,1,216,200ZM72.84,43.58a8,8,0,0,1,14.32-7.16l8,16a8,8,0,0,1-14.32,7.16Zm-56,48.84a8,8,0,0,1,10.74-3.57l16,8a8,8,0,0,1-7.16,14.31l-16-8A8,8,0,0,1,16.84,92.42Zm192,15.16a8,8,0,0,1,3.58-10.73l16-8a8,8,0,1,1,7.16,14.31l-16,8a8,8,0,0,1-10.74-3.58Zm-48-55.16,8-16a8,8,0,0,1,14.32,7.16l-8,16a8,8,0,1,1-14.32-7.16Z"/>',
};

/**
 * One file per service in src/content/servicos/, sorted by `order`. The file
 * name is the slug, so the page lives at /servicos/<file-name>. Each entry
 * carries the homepage card (title, text, yellow) and its page (`page`).
 */
const serviceFiles = import.meta.glob("../content/servicos/*.json", { eager: true, import: "default" });

/** The raw files with their slug, in order (F19 overlays a translated copy's words on these). */
export const serviceData = Object.entries(serviceFiles)
  .map(([file, data]) => ({ ...data, slug: file.split("/").pop().replace(/\.json$/, "") }))
  .sort((a, b) => a.order - b.order);

/** A service file (with its slug) as the pages draw it. */
export const serviceOf = async (s) => ({
  title: s.title,
  slug: s.slug,
  text: s.text,
  yellow: s.yellow,
  icon: icons[s.slug] ?? Object.values(icons)[0],
  page: {
    title: s.seoTitle,
    description: s.description,
    share: await shareImageOf(s.shareImage, { title: s.seoTitle }),
    h1: s.h1,
    lede: s.lede,
    image: { ...s.image, ...(await publicSize(s.image.src)) },
    pointsTitle: s.pointsTitle,
    points: s.points,
    // 1-based in the CMS ("the first testimonial"), an index here.
    testimonial: s.testimonial ? s.testimonial - 1 : undefined,
    escolas: s.escolas?.length ? s.escolas : undefined,
    // The form's options are the service titles, so this always matches one.
    interesse: s.title,
    faq: s.faq,
  },
});

export const services = await Promise.all(serviceData.map(serviceOf));

// Avatar initials from first and last name: "Carla ... de Jesus" -> "CJ".
export const initialsOf = (name) => {
  const words = String(name ?? "").trim().split(/\s+/).filter(Boolean);
  if (!words.length) return "";
  return (words[0][0] + (words.length > 1 ? words.at(-1)[0] : "")).toUpperCase();
};

/**
 * The testimonials of the home page's first testimonials section, for the service pages
 * (servicos/<slug>.json `testimonial` is 1-based): { texto, nome, ... }, with the section's
 * id for the keys (seccoes.@<id>.testemunhos.<n>.texto).
 */
const testimonialsSection = homeSection("testemunhos");
export const testimonialsId = testimonialsSection?.id;
export const testimonials = (testimonialsSection?.testemunhos ?? []).map((t) => ({ ...t, initials: initialsOf(t.nome) }));

/** The questions of the home page's first questions section (llms.txt, the FAQ's JSON-LD). */
export const faqSection = homeSection("perguntas");
export const faq = faqSection?.itens ?? [];

export const interesses = [...services.map((s) => s.title), "Marcar uma visita", "Outro"];

export const formEndpoint = "https://formspree.io/f/mojgwwdk";
