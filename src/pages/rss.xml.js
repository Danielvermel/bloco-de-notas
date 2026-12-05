import { site } from "../data/site.js";
import { getPublishedPosts } from "../data/blog.js";

/**
 * /rss.xml: the blog as an RSS 2.0 feed, for feed readers and newsletter tools.
 * Built like sitemap.xml from the published articles (a future-dated one stays out
 * until a build runs on its date), so a new article is in the feed on its own.
 */
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c]);

const TYPES = { webp: "image/webp", jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", avif: "image/avif" };

export async function GET() {
  const posts = await getPublishedPosts();
  const items = posts.map((p) => {
    const url = `${site.url}/blog/${p.id}`;
    const d = p.data;
    const type = TYPES[String(d.image).split(".").pop().toLowerCase()];
    return [
      "    <item>",
      `      <title>${esc(d.title)}</title>`,
      `      <link>${esc(url)}</link>`,
      `      <guid isPermaLink="true">${esc(url)}</guid>`,
      `      <pubDate>${d.date.toUTCString()}</pubDate>`,
      `      <description>${esc(d.description)}</description>`,
      d.keyword ? `      <category>${esc(d.keyword)}</category>` : "",
      d.image && type ? `      <media:content url="${esc(site.url + d.image)}" medium="image" type="${type}" />` : "",
      "    </item>",
    ]
      .filter(Boolean)
      .join("\n");
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>Blog do Bloco de Notas</title>
    <link>${esc(`${site.url}/blog`)}</link>
    <atom:link href="${esc(`${site.url}/rss.xml`)}" rel="self" type="application/rss+xml" />
    <description>Conselhos práticos para pais e alunos do 1.º ao 9.º ano, sempre com fontes.</description>
    <language>pt-PT</language>
${posts[0] ? `    <lastBuildDate>${posts[0].data.date.toUTCString()}</lastBuildDate>\n` : ""}${items.join("\n")}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
