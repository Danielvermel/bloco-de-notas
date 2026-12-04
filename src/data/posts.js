/**
 * The blog's posts in the shape the kit's designs read (src/components/sections/Blog.astro):
 * { slug, title, description, date (Date), image, imageAlt, file }, newest first. Like
 * blog.js, an article dated in the future stays hidden until a build runs on or after its
 * date. Bloco de Notas' own designs read the collection through blog.js instead.
 */
const modules = import.meta.glob("../content/blog/*.md", { eager: true });
const now = new Date();

export const POSTS = Object.entries(modules)
  .map(([path, mod]) => {
    const slug = path.split("/").pop().replace(/\.md$/, "");
    const fm = mod.frontmatter || {};
    return {
      slug,
      file: `src/content/blog/${slug}.md`,
      title: String(fm.title || slug),
      description: String(fm.description || ""),
      date: new Date(fm.date || 0),
      image: typeof fm.image === "string" ? fm.image : "",
      imageAlt: typeof fm.imageAlt === "string" ? fm.imageAlt : "",
    };
  })
  .filter((p) => p.date <= now)
  .sort((a, b) => b.date - a.date);

const dateFormat = new Intl.DateTimeFormat("pt-PT", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Lisbon" });
/** "18 de novembro de 2026" */
export const dateLabel = (d) => (Number.isNaN(d?.getTime?.()) ? "" : dateFormat.format(d));
export const isoDate = (d) => (Number.isNaN(d?.getTime?.()) ? "" : d.toISOString().slice(0, 10));
