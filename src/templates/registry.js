/**
 * Site templates: whole alternative designs over the same content.
 *
 * A look (./../data/looks.config.js) changes colours, fonts and shape over the same
 * markup; a template changes the markup itself: the header, the layout each homepage
 * section is drawn with, the footer. Every template renders the same content (the same JSON, the
 * same cms() keys, the same JSON-LD), so the CMS's visual editor works in each.
 *
 * The client's choice is `template` in src/content/aparencia.json (absent or unknown
 * means "classico", the original design). astro.config.mjs reads it once per build and
 * points the `@template` alias at src/templates/<id>/, so a page imports
 * `@template/Home.astro`, `@template/Header.astro`, `@template/Footer.astro` and only the
 * chosen template's components (and their CSS) end up in the build. Changing the
 * template therefore needs a rebuild, in the preview as on the live site.
 *
 * CMS preview builds (CMS_PREVIEW=1) are different: the CMS switches templates live by
 * setting `data-template` on <html>, so `@template` points at src/templates/all/, which
 * renders every template, each inside <div data-cms-template="<id>">, and shows only the
 * one <html data-template> names. Template CSS is scoped under html[data-template="<id>"]
 * so the three can share a page. The live build carries only the chosen template, and
 * `data-template` only when it is not classico (so the classico build is unchanged).
 *
 * The homepage's sections are the page model's list (home.json `seccoes`, SITE-CONTRACT 6d),
 * each drawn with a layout (src/designs/layouts.js) the design's recipe chooses
 * (src/designs/<id>.js) unless the section names its own. Each template folder provides:
 *   Home.astro     the homepage between <body> and the manifests: header, main, footer
 *   Header.astro   the header of every other page (props: prefix, homeHref, mobileCta)
 *   Footer.astro   the footer of every other page (props: prefix, homeHref, rating)
 *   Page.astro     a page of the client's own (src/pages/[pagina].astro, SITE-CONTRACT 6e):
 *                  header, the page's sections, footer (props: file, seccoes)
 *
 * The headers and footers draw the client's menu and footer links (site.json `navegacao`
 * and `rodape`, src/data/menu.js) when there are any (src/templates/shared/ClientNav.astro,
 * OwnMenuAssets.astro, ClientFooterCols.astro); without them, the automatic menu.
 *
 * The kit's designs (src/designs/kit/, copied from the Teialoom site kit by its
 * sync-designs script) have no folder of their own: they share src/templates/kit/, which
 * draws the page with the kit's components (DesignPage) in the design aparencia.json names.
 *
 * No Astro or Vite import here: astro.config.mjs loads this file (and the recipes) directly.
 */

import classico from "../designs/classico.js";
import editorial from "../designs/editorial.js";
import moderno from "../designs/moderno.js";
import { KIT_DESIGNS } from "../designs/kit/index.js";

export const DEFAULT_TEMPLATE = "classico";

// The designs as recipes (src/designs/<id>.js, SITE-CONTRACT 8 "Designs as recipes"): their
// ids, names and descriptions, and each one's layout per section kind. This site's own
// first, then the kit's.
const OWN_RECIPES = [classico, editorial, moderno];
export const KIT_RECIPES = KIT_DESIGNS.filter((d) => !OWN_RECIPES.some((o) => o.id === d.id));
export const RECIPES = [...OWN_RECIPES, ...KIT_RECIPES];
export const TEMPLATES = RECIPES.map(({ id, nome, descricao }) => ({ id, nome, descricao }));
/** The ids of the kit's designs (drawn by src/templates/kit/). */
export const KIT_TEMPLATE_IDS = KIT_RECIPES.map((d) => d.id);

/** The folder of src/templates/ a design's pages come from: its own, or the kit's. */
export const templateFolder = (id) => (KIT_TEMPLATE_IDS.includes(id) ? "kit" : id);

const IDS = new Set(TEMPLATES.map((t) => t.id));

/** The template a build uses: aparencia.template when it is one of TEMPLATES, else classico. */
export const templateOf = (aparencia) => {
  const value = typeof aparencia?.template === "string" ? aparencia.template : "";
  return IDS.has(value) ? value : DEFAULT_TEMPLATE;
};

/** True when aparencia names a template that does not exist (for a build warning). */
export const unknownTemplate = (aparencia) => {
  const value = typeof aparencia?.template === "string" ? aparencia.template : "";
  return value !== "" && !IDS.has(value) ? value : null;
};

/** Spread on <html>: data-template in preview builds, and in live builds when not classico. */
export const templateAttrs = (aparencia, preview = process.env.CMS_PREVIEW === "1") => {
  const id = templateOf(aparencia);
  return preview || id !== DEFAULT_TEMPLATE ? { "data-template": id } : {};
};

/** The recipe of a template id (templateOf). */
export const recipeOf = (id) => RECIPES.find((r) => r.id === id) ?? RECIPES[0];
