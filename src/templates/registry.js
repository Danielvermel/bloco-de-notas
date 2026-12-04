/**
 * Site templates: whole alternative designs over the same content.
 *
 * A look (./../data/looks.config.js) changes colours, fonts and shape over the same
 * markup; a template changes the markup itself: the header, the homepage's sections and
 * their order, the footer. Every template renders the same content (the same JSON, the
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
 * Each template folder provides:
 *   Home.astro     the homepage between <body> and the section library: header, main, footer
 *   Header.astro   the header of every other page (props: prefix, homeHref, mobileCta)
 *   Footer.astro   the footer of every other page (props: prefix, homeHref, rating)
 *
 * No Astro or Vite import here: astro.config.mjs loads this file directly.
 */

export const DEFAULT_TEMPLATE = "classico";

export const TEMPLATES = [
  {
    id: "classico",
    nome: { pt: "Clássico", en: "Classic" },
    descricao: {
      pt: "O desenho original: fotografia emoldurada ao lado do título, cartões de serviços e secções em fundo claro e verde-suave.",
      en: "The original design: a framed photo beside the headline, service cards and sections on light and soft green backgrounds.",
    },
  },
  {
    id: "editorial",
    nome: { pt: "Editorial", en: "Editorial" },
    descricao: {
      pt: "Calmo e tipográfico, como uma revista: um título grande no topo, muito espaço em branco, serviços em linhas alternadas de texto e imagem e um rodapé discreto.",
      en: "Calm and typographic, like a magazine: a large headline at the top, generous white space, services in alternating text and image rows and a quiet footer.",
    },
  },
  {
    id: "moderno",
    nome: { pt: "Moderno", en: "Modern" },
    descricao: {
      pt: "Forte e acolhedor: fotografia a toda a largura com o título por cima, serviços numa grelha de blocos, faixas de contacto bem visíveis e uma barra de contacto fixa no telemóvel.",
      en: "Bold and friendly: a full-width photo with the headline over it, services in a bento grid, prominent contact bands and a sticky contact bar on phones.",
    },
  },
];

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

/**
 * Adds the templates to a #cms-appearance manifest (preview builds only), beside the
 * looks: `looks.templates` (the choice), `looks.template.original` (the design as built,
 * for "Repor original") and, when aparencia.json has the key, `values.template` and
 * `defaults.template`.
 * Publishing changes existing keys only, so the key must be in the file to be offered.
 */
export const withTemplates = (manifest, aparencia) => ({
  ...manifest,
  defaults: {
    ...manifest.defaults,
    ...(typeof aparencia?.template === "string" ? { template: DEFAULT_TEMPLATE } : {}),
  },
  values: {
    ...manifest.values,
    ...(typeof aparencia?.template === "string" ? { template: aparencia.template } : {}),
  },
  looks: {
    ...manifest.looks,
    templates: TEMPLATES.map(({ id, nome, descricao }) => ({ id, nome, descricao })),
    template: { original: DEFAULT_TEMPLATE },
  },
});
