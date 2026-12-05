/**
 * Teialoom site kit: the client's pages of this build (src/content/pages/*.json with an
 * `endereco`, src/data/pages.js). One list for the page route, the sitemap and the button
 * destinations, so they agree. Problems are a warning in the build log, never a failure.
 */
import { cmsOn } from "./cms.js";
import { sitePages, sitemapPages } from "./pages.js";

const files = import.meta.glob("../content/pages/*.json", { eager: true, import: "default" });
const entries = Object.entries(files).map(([rel, data]) => [`src/content/pages/${rel.split("/").pop()}`, data]);

const built = sitePages(entries, { preview: cmsOn });
for (const p of built.problems) console.warn(`[paginas] ${p}`);

/** The pages this build draws (hidden ones only in a preview build). */
export const PAGES_BUILT = built.pages;
/** Every page that exists on the live site, hidden ones never. */
export const LIVE_PAGES = sitePages(entries).pages;
/** The pages the sitemap lists. */
export const SITEMAP_PAGES = sitemapPages(LIVE_PAGES);
