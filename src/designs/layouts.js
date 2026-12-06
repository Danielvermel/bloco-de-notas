/**
 * Bloco de Notas: the component that draws each layout of each core section kind
 * (src/data/page.js `layouts`), as paths from the site's root. A design names a layout
 * per kind (src/designs/<id>.js); a section's own `layout` overrides it. Trade and library
 * kinds have one layout, drawn by EXTRA (ExtraSection.astro).
 *
 * The components came from the three per-site templates (src/components for Clássico,
 * src/templates/editorial|moderno/sections), so each design keeps its look, and any
 * layout can be used in any design.
 *
 * astro.config.mjs turns this into the module `virtual:teia-layouts`: in a live build it
 * imports only the layouts the home page uses (so the page carries only their CSS and
 * scripts, and the Clássico build is the original's); in a CMS preview build and in
 * `astro dev`, all of them. Plain data, no imports: astro.config.mjs reads it directly.
 */
export const LAYOUT_COMPONENTS = {
  hero: {
    dividido: "src/components/Hero.astro",
    fotografia: "src/templates/moderno/sections/Hero.astro",
    titulo: "src/templates/editorial/sections/Hero.astro",
    cartao: "src/templates/moderno/sections/HeroCartao.astro",
  },
  numeros: {
    faixa: "src/components/Stats.astro",
    filete: "src/templates/editorial/sections/Stats.astro",
    blocos: "src/templates/moderno/sections/Stats.astro",
  },
  servicos: {
    cartoes: "src/components/Services.astro",
    linhas: "src/templates/editorial/sections/Services.astro",
    bento: "src/templates/moderno/sections/Services.astro",
  },
  "porque-nos": {
    cartoes: "src/components/WhyUs.astro",
    lista: "src/templates/editorial/sections/WhyUs.astro",
    painel: "src/templates/moderno/sections/WhyUs.astro",
  },
  galeria: {
    grelha: "src/components/Gallery.astro",
    mosaico: "src/templates/editorial/sections/Gallery.astro",
    faixa: "src/templates/moderno/sections/Gallery.astro",
    // Teialoom 2.32 (G4): the kit's slideshow and carousel, in every design.
    apresentacao: "src/components/sections/GaleriaApresentacao.astro",
    carrossel: "src/components/sections/GaleriaCarrossel.astro",
  },
  testemunhos: {
    cartoes: "src/components/Testimonials.astro",
    destaque: "src/templates/editorial/sections/Testimonials.astro",
    faixa: "src/templates/moderno/sections/Testimonials.astro",
  },
  blog: {
    cartoes: "src/components/LatestPosts.astro",
    lista: "src/templates/editorial/sections/Posts.astro",
    grelha: "src/templates/moderno/sections/Posts.astro",
  },
  perguntas: {
    acordeao: "src/components/Faq.astro",
    colunas: "src/templates/editorial/sections/Faq.astro",
    cartoes: "src/templates/moderno/sections/Faq.astro",
  },
  contactos: {
    colunas: "src/components/Contact.astro",
    banda: "src/templates/moderno/sections/Contact.astro",
    centrado: "src/templates/editorial/sections/Contact.astro",
  },
};

/** Trade and library kinds (one layout each). */
export const EXTRA = "src/components/ExtraSection.astro";

/**
 * The layout a section is drawn with (as page.js layoutOf, over LAYOUT_COMPONENTS): its own
 * when this site draws it, else the design's, else the kind's first. A layout only the kit's
 * designs draw (src/designs/kit/) thus falls back to the design's own in this site's designs.
 */
export const layoutFor = (item, designLayouts = {}) => {
  const ids = Object.keys(LAYOUT_COMPONENTS[item?.tipo] ?? {});
  if (!ids.length) return null;
  if (typeof item.layout === "string" && ids.includes(item.layout)) return item.layout;
  return ids.includes(designLayouts?.[item.tipo]) ? designLayouts[item.tipo] : ids[0];
};

/**
 * The source of `virtual:teia-layouts`: `LAYOUTS` ("<kind>/<layout>" -> component) and
 * `ExtraSection`. `only`, when given, is the set of "<kind>/<layout>" keys to import.
 * Imports go in a fixed order (every Clássico layout first, kinds in page order), so the
 * page's CSS keeps its order.
 */
export const layoutsModule = (root, only = null) => {
  const keys = [];
  const designsFirst = ["src/components/", "src/templates/editorial/", "src/templates/moderno/"];
  for (const prefix of designsFirst)
    for (const [tipo, layouts] of Object.entries(LAYOUT_COMPONENTS))
      for (const [id, file] of Object.entries(layouts)) if (file.startsWith(prefix)) keys.push([`${tipo}/${id}`, file]);
  const chosen = keys.filter(([k]) => !only || only.has(k));
  const lines = chosen.map(([, file], i) => `import L${i} from ${JSON.stringify(`${root}/${file}`)};`);
  lines.push(`import ExtraSection from ${JSON.stringify(`${root}/${EXTRA}`)};`);
  lines.push(`export const LAYOUTS = { ${chosen.map(([k], i) => `${JSON.stringify(k)}: L${i}`).join(", ")} };`);
  lines.push("export { ExtraSection };");
  return lines.join("\n");
};

/**
 * The source of `virtual:teia-contact`: `CONTACTS` (layout id -> component) for the
 * service pages, which draw the home page's contacts section in its layout
 * (src/components/page/HomeContact.astro). `only`, when given, is the set of layout ids to
 * import; the first layout (Contact.astro) always is, as the fallback.
 */
export const contactModule = (root, only = null) => {
  const entries = Object.entries(LAYOUT_COMPONENTS.contactos).filter(([id], i) => i === 0 || !only || only.has(id));
  return [
    ...entries.map(([, file], i) => `import C${i} from ${JSON.stringify(`${root}/${file}`)};`),
    `export const CONTACTS = { ${entries.map(([id], i) => `${JSON.stringify(id)}: C${i}`).join(", ")} };`,
  ].join("\n");
};
