/**
 * Teialoom site kit: the designs (ROADMAP Phase 7, SITE-CONTRACT 8 "Whole designs").
 *
 * A design is a recipe, not a separate site: a layout per section kind (src/data/page.js),
 * a header and a footer style, a font pair, a palette, a shape and tags. Every design
 * draws the same content (the page's section list, the business profile, the same tag
 * keys), so switching design keeps text, photos and order. A fix to one layout reaches
 * every design that uses it.
 *
 * The site chooses one with `template` in src/content/aparencia.json. A live build draws
 * that design only. A CMS preview build (CMS_PREVIEW=1) draws every design, each inside
 * <div data-cms-template="<id>">, and shows the one <html data-template> names, so the
 * CMS's Design picker switches them live (as in Bloco de Notas).
 *
 * The palette and font pair are the design's own look: what the site starts with, and
 * what the CMS offers to apply when the admin switches design (the manifest's
 * `templates[].look`). The client's colours and fonts stay in aparencia.json and win.
 *
 * Bloco de Notas: its own three designs (Clássico, Editorial, Moderno) are drawn by its own
 * templates (src/templates/<id>/). The kit's other designs (src/designs/kit/, copied by
 * the kit's sync script, site-kit/scripts/sync-designs.mjs, which also brings the
 * components that draw them) follow, drawn by the kit's DesignPage (src/templates/kit/).
 * Their shape options are the kit's (KIT_FORMA), which the kit's CSS is written for.
 */
import classico from "./classico.js";
import editorial from "./editorial.js";
import moderno from "./moderno.js";
import { KIT_DESIGNS, KIT_FORMA, KIT_LOOKS } from "./kit/index.js";
import { CABECALHOS, DESIGN_CHECKS, RODAPES, TITULOS } from "./tokens.js";
import { KINDS, kindsManifest } from "../data/page.js";
import * as LOOKS_CONFIG from "../data/looks.config.js";
import { looksProblems } from "../data/looks.js";

export const OWN = [classico, editorial, moderno];
export const KIT = KIT_DESIGNS.filter((d) => !OWN.some((o) => o.id === d.id));
export const DESIGNS = [...OWN, ...KIT];
/** True for a design the kit's components draw (not one of this site's own templates). */
export const isKitDesign = (d) => KIT.includes(d);
export const DEFAULT_DESIGN = DESIGNS[0].id;
export { CABECALHOS, RODAPES, TITULOS };

const isPreview = () => process.env.CMS_PREVIEW === "1";
const str = (v) => (typeof v === "string" ? v : "");
const SHAPE_GROUPS = ["cantos", "botoes", "densidade"];

export const designById = (id) => DESIGNS.find((d) => d.id === id) ?? null;

/** The design a build draws: aparencia.template when it names one, else the first. */
export const designOf = (aparencia, designs = DESIGNS) => designs.find((d) => d.id === str(aparencia?.template)) ?? designs[0];

/** aparencia.template when it names no design (for a build warning), else null. */
export const unknownDesign = (aparencia, designs = DESIGNS) => {
  const v = str(aparencia?.template);
  return v && !designs.some((d) => d.id === v) ? v : null;
};

/** Spread on <html>: data-template, always (the design's CSS is scoped by it). */
export const templateAttrs = (aparencia) => ({ "data-template": designOf(aparencia).id });

/** The designs a page draws: all of them in a preview build, the chosen one in a live build. */
export const designsToDraw = (aparencia, preview = isPreview()) => (preview ? DESIGNS : [designOf(aparencia)]);

// ---------------------------------------------------------------------------
// CSS: each design's shape and heading style, as variables and a few rules under
// html[data-template="<id>"]. Live builds carry the chosen design's; preview builds all.

const declarations = (vars) => Object.entries(vars || {}).map(([k, v]) => `${k}:${v}`).join(";");

export const designCss = (aparencia, { preview = isPreview(), designs = DESIGNS, forma = LOOKS_CONFIG.FORMA } = {}) =>
  designsToDraw(aparencia, preview)
    .filter((d) => designs.includes(d))
    .map((d) => {
      const root = `html[data-template="${d.id}"]`;
      const options = [
        ...SHAPE_GROUPS.map((g) => forma[g]?.options?.[d.forma?.[g]]),
        TITULOS[d.forma?.titulos],
      ].filter(Boolean);
      const vars = options.map((o) => declarations(o.vars)).filter(Boolean).join(";");
      const css = options.map((o) => (o.css ? String(o.css).replaceAll("&", root) : "")).join("");
      return `${vars ? `${root}{${vars}}` : ""}${css}`;
    })
    .join("");

/**
 * The kit's designs' shape and heading CSS (designCss with the kit's shape options), for
 * the designs this build draws. Empty when it draws only this site's own designs, so their
 * builds are unchanged (their look is in their templates' CSS).
 */
export const kitDesignCss = (aparencia, preview = isPreview()) => designCss(aparencia, { preview, designs: KIT, forma: KIT_FORMA });

/** Preview builds only: show the design <html data-template> names, hide the others. */
export const switchCss = (designs = DESIGNS) =>
  "[data-cms-template]{display:contents}" + designs.map(({ id }) => `html:not([data-template="${id}"]) [data-cms-template="${id}"]{display:none}`).join("");

// ---------------------------------------------------------------------------
// Checks: every design is checked at build (validateDesigns); a problem stops the build,
// like a look that fails contrast.

const asLook = (d) => ({
  id: d.id,
  nome: d.nome,
  humor: d.tags?.moods ?? [],
  cores: d.cores,
  texto: d.letras,
  forma: Object.fromEntries(SHAPE_GROUPS.filter((g) => d.forma?.[g]).map((g) => [g, d.forma[g]])),
});

/** Every problem with a list of designs, as sentences. Pure, for the selftest. */
export function designProblems(designs, colorVars, contrastChecks = [], config = LOOKS_CONFIG) {
  const problems = [];
  const ids = new Set();
  for (const d of designs) {
    const label = `Design "${d?.id}"`;
    if (!d?.id || !/^[a-z][a-z0-9-]*$/.test(d.id) || ids.has(d.id)) problems.push(`${label}: the id is missing, not lower-case letters and hyphens, or used twice`);
    ids.add(d?.id);
    for (const k of ["nome", "descricao"]) if (!str(d?.[k]?.pt) || !str(d?.[k]?.en)) problems.push(`${label}: ${k} needs pt and en`);
    if (!CABECALHOS.some((c) => c.id === d?.cabecalho)) problems.push(`${label}: cabecalho "${d?.cabecalho}" is not one of ${CABECALHOS.map((c) => c.id).join(", ")}`);
    if (!RODAPES.some((c) => c.id === d?.rodape)) problems.push(`${label}: rodape "${d?.rodape}" is not one of ${RODAPES.map((c) => c.id).join(", ")}`);
    if (!TITULOS[d?.forma?.titulos]) problems.push(`${label}: forma.titulos "${d?.forma?.titulos}" is not one of ${Object.keys(TITULOS).join(", ")}`);
    if (!Array.isArray(d?.tags?.moods) || !d.tags.moods.length) problems.push(`${label}: tags.moods is empty`);
    if (!Array.isArray(d?.tags?.trades)) problems.push(`${label}: tags.trades must be a list of trade family ids`);
    for (const [tipo, layout] of Object.entries(d?.layouts ?? {})) {
      const kind = KINDS.find((k) => k.tipo === tipo);
      if (!kind) problems.push(`${label}: layouts.${tipo}: no such section kind`);
      else if (!kind.layouts.some((l) => l.id === layout)) problems.push(`${label}: layouts.${tipo}: "${layout}" is not one of ${kind.layouts.map((l) => l.id).join(", ")}`);
    }
  }
  // Fonts, moods, shape options and contrast: the looks engine's checks, with the designs
  // as looks and the pairs the layouts add (DESIGN_CHECKS).
  const looks = looksProblems(
    { ...config, LOOKS: designs.map(asLook), PALETAS: [], PARES: [], LOOK_CHECKS: [...(config.LOOK_CHECKS ?? []), ...DESIGN_CHECKS] },
    colorVars,
    contrastChecks,
  );
  return [...problems, ...looks.map((p) => p.replace(/^Look "/, 'Design "'))];
}

let checked = false;
/** Throws at build when a design fails a check. Runs once. */
export function validateDesigns(colorVars, contrastChecks) {
  if (checked) return;
  const problems = [
    ...designProblems(OWN, colorVars, contrastChecks),
    ...designProblems(KIT, colorVars, contrastChecks, { ...LOOKS_CONFIG, ...KIT_LOOKS }),
  ];
  if (problems.length) throw new Error(`Designs (src/designs):\n- ${problems.join("\n- ")}`);
  checked = true;
}

// ---------------------------------------------------------------------------
// The #cms-appearance manifest (preview builds only): the Design picker's list, the
// design as built, the chosen value, and the section kinds with their layouts.

const flatLook = (d) => ({
  ...Object.fromEntries(Object.entries(d.cores).map(([k, v]) => [`cores.${k}`, String(v).toUpperCase()])),
  "texto.titulos": d.letras.titulos,
  "texto.corpo": d.letras.corpo,
});

export const templatesManifest = (designs = DESIGNS) =>
  designs.map((d) => ({
    id: d.id,
    nome: d.nome,
    descricao: d.descricao,
    tags: d.tags,
    cabecalho: d.cabecalho,
    rodape: d.rodape,
    forma: d.forma,
    layouts: Object.fromEntries(KINDS.filter((k) => k.layouts.length > 1).map((k) => [k.tipo, d.layouts?.[k.tipo] ?? k.layouts[0].id])),
    look: { values: flatLook(d) },
  }));

/**
 * Adds the designs to a #cms-appearance manifest: `looks.templates` (the choice, with each
 * design's layouts and look), `looks.template.original`, `looks.kinds` (every section kind,
 * whether it is required, its maximum and its layouts) and, when aparencia.json has the
 * key, `values.template` and `defaults.template`. Publishing changes existing keys only,
 * so the key must be in the file to be offered.
 */
export const withTemplates = (manifest, aparencia) => ({
  ...manifest,
  defaults: { ...manifest.defaults, ...(typeof aparencia?.template === "string" ? { template: DEFAULT_DESIGN } : {}) },
  values: { ...manifest.values, ...(typeof aparencia?.template === "string" ? { template: designOf(aparencia).id } : {}) },
  looks: {
    ...manifest.looks,
    templates: templatesManifest(),
    template: { original: DEFAULT_DESIGN },
    kinds: kindsManifest().map(({ tipo, nome, required, max, core, layouts }) => ({ tipo, nome, required, max, core, layouts: layouts.map(({ id, nome: n }) => ({ id, nome: n })) })),
  },
});
