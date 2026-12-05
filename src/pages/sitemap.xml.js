import { negocio, services, site } from "../data/site.js";
import { legalPagesFor } from "../data/legal.js";
import { getPublishedPosts } from "../data/blog.js";
import { SITEMAP_PAGES } from "../data/site-pages.js";

/**
 * Built from the published articles, so a new article lands here on its own, and the
 * client's own pages (src/data/site-pages.js, SITE-CONTRACT 6e) except hidden ones and
 * those marked "Esconder do Google" (noindex).
 */
export async function GET() {
  const posts = await getPublishedPosts();
  const entry = (loc, changefreq, priority, lastmod) =>
    `  <url>\n    <loc>${loc}</loc>\n${lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : ""}    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  const urls = [
    entry(`${site.url}/`, "monthly", "1.0"),
    ...services.map((s) => entry(`${site.url}/servicos/${s.slug}`, "monthly", "0.9")),
    ...SITEMAP_PAGES.map((p) => entry(`${site.url}${p.path}`, "monthly", "0.7")),
    entry(`${site.url}/blog`, "weekly", "0.8", posts[0]?.data.date.toISOString().slice(0, 10)),
    ...posts.map((p) => entry(`${site.url}/blog/${p.id}`, "yearly", "0.6", (p.data.updated ?? p.data.date).toISOString().slice(0, 10))),
    // The legal pages (src/pages/[...legal].astro): /privacidade first, as before.
    ...legalPagesFor(negocio).map((p) => entry(`${site.url}${p.path}`, "yearly", "0.3")),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
