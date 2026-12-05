import { services, site } from "./site.js";

/**
 * Structured data (JSON-LD) shared by every page.
 *
 * The business itself is one LocalBusiness block per page, built from the business
 * profile (src/content/negocio.json) by the kit's JsonLd component in BaseLayout, with
 * the stable @id below (SITE-CONTRACT 2c: exactly one, and no hand-written one). Each
 * page then publishes one @graph: the website, the page itself and whatever the page is
 * about, all pointing at the business by that @id instead of restating it. Every fact
 * here comes from `site.js` and is printed on the page: no rating, review count or price
 * is put in the markup.
 *
 * `AggregateRating` is left out on purpose even though the homepage prints
 * the Google rating: Google treats a business rating itself as
 * "self-serving" and ignores it, and the reviews live on Google, not here.
 */

export const ids = {
  business: `${site.url}/#business`,
  website: `${site.url}/#website`,
};

export const website = {
  "@type": "WebSite",
  "@id": ids.website,
  url: `${site.url}/`,
  name: site.name,
  inLanguage: "pt-PT",
  publisher: { "@id": ids.business },
};

/** The page itself. `url` is the canonical URL. */
export const webPage = ({ url, name, description, type = "WebPage", breadcrumb = false, extra = {}, inLanguage = "pt-PT" }) => ({
  "@type": type,
  "@id": `${url}#webpage`,
  url,
  name,
  description,
  // F19: a page in another language passes its own (languageOf(lang).hreflang).
  inLanguage,
  isPartOf: { "@id": ids.website },
  about: { "@id": ids.business },
  ...(breadcrumb ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
  ...extra,
});

/** `trail` is [[name, url], ...], starting at the homepage. */
export const breadcrumbList = (url, trail) => ({
  "@type": "BreadcrumbList",
  "@id": `${url}#breadcrumb`,
  itemListElement: trail.map(([name, item], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item,
  })),
});

/** A service's own page, and the @id its Service node carries everywhere. */
export const serviceUrl = (slug) => `${site.url}/servicos/${slug}`;

/** One Service per card in the homepage's Serviços section, worded as printed. */
export const serviceNode = (s) => ({
  "@type": "Service",
  "@id": `${serviceUrl(s.slug)}#servico`,
  name: s.title,
  description: s.text,
  url: serviceUrl(s.slug),
  provider: { "@id": ids.business },
  areaServed: { "@type": "City", name: site.locality },
});

export const serviceNodes = () => services.map(serviceNode);

export const graph = (...nodes) => ({ "@context": "https://schema.org", "@graph": nodes });
