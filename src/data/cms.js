/**
 * Tags for Teialoom CMS's visual editor. Only a preview build (CMS_PREVIEW=1, built by
 * the CMS on its server) carries them; the live site's HTML is unchanged.
 *
 * `data-cms="<file>#<path>"` marks an element whose text is exactly that JSON value;
 * `data-cms-img` / `data-cms-alt` mark an image's src and alt.
 *
 * F19 (Idiomas, src/data/idiomas.js): on a page in another language the file is the
 * translated copy (src/content/i18n/<lang>/...). Only its words are the copy's: a text tag
 * (cms, and a photo's alt) points to the copy, while photos, focal points, lists, buttons,
 * settings, forms and element styles point back to the Portuguese original (sourceFileOf),
 * since those are the same in every language.
 */
import { elementHook } from "./appearance.js";
import { sourceFileOf } from "./idiomas.js";

export { sourceFileOf };

export const cmsOn = process.env.CMS_PREVIEW === "1";
export const HOME = "src/content/pages/home.json";
export const serviceFile = (slug) => `src/content/servicos/${slug}.json`;
// A text element a client styled in the visual editor (src/content/aparencia-elementos.json)
// also gets a short `data-s` hook, in every build, for the generated CSS to target. An
// element nobody styled gets nothing, so the live HTML only changes where styled.
export const cms = (file, path) => ({
  ...(cmsOn ? { "data-cms": `${file}#${path}` } : {}),
  ...elementHook(`${sourceFileOf(file)}#${path}`),
});
// Lists the visual editor can add to, reorder and trim (preview builds only):
// the container carries the list's key, each item its index.
export const cmsList = (file, path) => (cmsOn ? { "data-cms-list": `${sourceFileOf(file)}#${path}` } : {});
export const cmsItem = (index) => (cmsOn ? { "data-cms-item": String(index) } : {});
// Collections shown as cards on a page (preview builds only): the grid carries the
// collection's folder, each card its entry file, so the editor can add, duplicate,
// reorder and remove entries (Teialoom CMS 1.7.0).
export const cmsCollection = (folder) => (cmsOn ? { "data-cms-collection": folder } : {});
export const cmsEntry = (file) => (cmsOn ? { "data-cms-entry": file } : {});
export const TEXTOS = "src/content/textos.json";
export const SITE = "src/content/site.json";
// The photo's focal point (CMS F4, "Fotografias"): `<imageKey>Foco` next to the image key,
// "x% y%" (whole numbers 0-100), shown as the <img>'s object-position wherever the design
// crops the photo (object-fit: cover). Pass the object that holds the image key as the
// fourth argument: cmsImg(file, at("imagem"), at("alt"), item). Without the key nothing
// changes, live or in preview. In preview builds `data-cms-foco` tells the editor that this
// photo can have one.
export const FOCUS_SUFFIX = "Foco";
export const focusPosition = (value) => {
  if (typeof value !== "string") return null;
  const m = value.trim().match(/^(\d{1,3})% (\d{1,3})%$/);
  if (!m || Number(m[1]) > 100 || Number(m[2]) > 100) return null;
  const position = `${Number(m[1])}% ${Number(m[2])}%`;
  return position === "50% 50%" ? null : position;
};
export const imgFocus = (holder, src) => {
  const key = String(src ?? "").split(".").pop();
  const position = holder && typeof holder === "object" && key ? focusPosition(holder[`${key}${FOCUS_SUFFIX}`]) : null;
  return position ? { style: `object-position: ${position}` } : {};
};
export const cmsImg = (file, src, alt, holder) => ({
  ...(cmsOn ? { "data-cms-img": `${sourceFileOf(file)}#${src}`, ...(alt ? { "data-cms-alt": `${file}#${alt}` } : {}), ...(holder !== undefined ? { "data-cms-foco": "" } : {}) } : {}),
  ...imgFocus(holder, src),
});

// Optional slots (Teialoom CMS 1.10.0): a text or photo a designed section may have. An
// empty one renders nothing on the live site; a preview build renders an empty, tagged
// placeholder the editor shows as "click to add".
export const cmsOptional = (placeholder) => (cmsOn ? { "data-cms-optional": "", "data-cms-placeholder": placeholder } : {});
export const EMPTY_IMAGE = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'/%3E";
// The business profile (SITE-CONTRACT.md, 2c): an element drawn from src/content/negocio.json
// is not edited in place (the CMS's "O meu negócio" page is its source), so it gets no
// data-cms tag. Preview builds mark it with the profile path it shows instead, so the editor
// can send a click on it to that page. Live builds carry nothing.
export const cmsProfile = (path) => (cmsOn ? { "data-cms-profile": path } : {});

// F7 (Incorporações): a value the visual editor edits in a panel of its own instead of in
// place (a map, video or booking link, a review's rating and source, a Google place ID, a
// social link). The element carries data-cms-setting="<file>#<path>" and the panel's kind;
// the value itself sits in a hidden tagged span inside it (blocks/SettingValue.astro), so
// the draft accepts the key like any text. Live builds carry nothing.
// G5 (Ficheiros para descarregar): "ficheiro", a file uploaded in the panel (src/data/ficheiros.js).
export const SETTING_KINDS = ["mapa", "video", "marcacoes", "nota", "fonte", "place-id", "social", "ficheiro"];
export const cmsSetting = (file, path, kind) => (cmsOn ? { "data-cms-setting": `${sourceFileOf(file)}#${path}`, "data-cms-setting-kind": kind } : {});
