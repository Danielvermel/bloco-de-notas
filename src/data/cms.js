/**
 * Tags for Teialoom CMS's visual editor. Only a preview build (CMS_PREVIEW=1, built by
 * the CMS on its server) carries them; the live site's HTML is unchanged.
 *
 * `data-cms="<file>#<path>"` marks an element whose text is exactly that JSON value;
 * `data-cms-img` / `data-cms-alt` mark an image's src and alt.
 */
export const cmsOn = process.env.CMS_PREVIEW === "1";
export const HOME = "src/content/pages/home.json";
export const serviceFile = (slug) => `src/content/servicos/${slug}.json`;
export const cms = (file, path) => (cmsOn ? { "data-cms": `${file}#${path}` } : {});
export const cmsImg = (file, src, alt) =>
  cmsOn ? { "data-cms-img": `${file}#${src}`, ...(alt ? { "data-cms-alt": `${file}#${alt}` } : {}) } : {};
