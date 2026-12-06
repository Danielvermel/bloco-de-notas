// @ts-check
import { defineConfig } from "astro/config";
import { satteri } from "@astrojs/markdown-satteri";
import { safeMarkdown } from "./src/lib/safe-markdown.js";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { KIT_TEMPLATE_IDS, recipeOf, templateFolder, templateOf, unknownTemplate } from "./src/templates/registry.js";
import { KIT_FILES } from "./src/designs/kit/index.js";
import { contactModule, layoutFor, layoutsModule } from "./src/designs/layouts.js";
import { teiaRedirects } from "./src/redirects.js";
import { teiaShareCards } from "./src/share-cards.js";

// The site's template (src/templates/registry.js): aparencia.json `template`, read once
// per build. `@template` points at its folder, so only its components are built; a CMS
// preview build (CMS_PREVIEW=1) gets src/templates/all, every template, switched by CSS.
const aparencia = JSON.parse(readFileSync(new URL("./src/content/aparencia.json", import.meta.url), "utf8"));
const template = templateOf(aparencia);
if (unknownTemplate(aparencia)) console.warn(`[templates] aparencia.json names an unknown template "${unknownTemplate(aparencia)}"; building "${template}".`);

// `virtual:teia-layouts` (src/designs/layouts.js): the components that draw the home page's
// sections. A live build imports only the layouts the page uses, in the design the build
// draws, so it carries only their CSS and scripts; a preview build and `astro dev` import
// every layout (every design is drawn, and the CMS may switch a section's layout).
// `virtual:teia-contact`: the contacts section's layouts for the service pages, which draw
// the home page's contacts section as the home page does (src/components/page/HomeContact.astro).
const LAYOUTS_ID = "virtual:teia-layouts";
const CONTACT_ID = "virtual:teia-contact";
const root = fileURLToPath(new URL(".", import.meta.url)).replace(/\/$/, "");
function teiaLayouts() {
  let all = true;
  return {
    name: "teia-layouts",
    config(_, { command }) {
      all = command !== "build" || process.env.CMS_PREVIEW === "1";
    },
    resolveId: (id) => (id === LAYOUTS_ID || id === CONTACT_ID ? `\0${id}` : undefined),
    load(id) {
      if (id !== `\0${LAYOUTS_ID}` && id !== `\0${CONTACT_ID}`) return undefined;
      const contact = id === `\0${CONTACT_ID}`;
      if (all) return contact ? contactModule(root) : layoutsModule(root);
      const home = JSON.parse(readFileSync(new URL("./src/content/pages/home.json", import.meta.url), "utf8"));
      const seccoes = Array.isArray(home.seccoes) ? home.seccoes : [];
      const recipe = recipeOf(template);
      // Blocos reutilizáveis (src/data/blocos.js): a linked item is drawn as its block's section.
      const blocosDir = new URL("./src/content/blocos/", import.meta.url);
      const blocos = Object.fromEntries(
        (existsSync(blocosDir) ? readdirSync(blocosDir) : [])
          .filter((f) => f.endsWith(".json"))
          .flatMap((f) => {
            try {
              const data = JSON.parse(readFileSync(new URL(f, blocosDir), "utf8"));
              return data?.seccao && typeof data.seccao === "object" ? [[f.replace(/\.json$/, ""), data.seccao]] : [];
            } catch {
              return [];
            }
          }),
      );
      const resolved = (s) => (s && s.tipo === "bloco" ? (blocos[s.ref] ? { ...blocos[s.ref], oculta: s.oculta } : null) : s);
      if (contact) {
        const list = seccoes.map(resolved);
        const item = list.find((s) => s && s.tipo === "contactos" && s.oculta !== true) ?? list.find((s) => s && s.tipo === "contactos");
        return contactModule(root, new Set([layoutFor(item ?? { tipo: "contactos" }, recipe.layouts)]));
      }
      // The client's own pages (src/content/pages/*.json with an `endereco`, src/data/pages.js)
      // are drawn with the same layouts: theirs are imported too. A site without such pages
      // imports exactly the home page's.
      const pagesDir = new URL("./src/content/pages/", import.meta.url);
      const pageSeccoes = readdirSync(pagesDir)
        .filter((f) => f.endsWith(".json") && f !== "home.json")
        .flatMap((f) => {
          try {
            const data = JSON.parse(readFileSync(new URL(f, pagesDir), "utf8"));
            return typeof data?.endereco === "string" && data.escondida !== true && Array.isArray(data.seccoes) ? data.seccoes : [];
          } catch {
            return [];
          }
        });
      const used = new Set(
        [...seccoes, ...pageSeccoes]
          .map(resolved)
          .filter((s) => s && s.oculta !== true)
          .map((s) => [s.tipo, layoutFor(s, recipe.layouts)])
          .filter(([, layout]) => layout)
          .map(([tipo, layout]) => `${tipo}/${layout}`),
      );
      return layoutsModule(root, used);
    },
  };
}

// The kit's designs' stylesheets (src/designs/kit/index.js KIT_FILES: the components and
// styles the kit's sync-designs script copied) apply only while <html data-template> names
// one of the kit's designs. A preview build carries every design's CSS on one page, and the
// kit's base styles (body, .btn, .site-header, ...) would otherwise restyle this site's own
// designs. The guard is :where(), so it adds no specificity and the kit's CSS cascades as in
// the kit. A build of this site's own design imports none of these files, so it is unchanged.
// Kit 2.32's gallery slideshow, carousel and lightbox are drawn in this site's designs too
// (src/designs/layouts.js; the lightbox for project photos): their class names are their own
// (.k-gs, .k-lb, .teia-lb) and they use only the variables every design defines, so their
// CSS is not scoped.
const UNSCOPED = new Set([
  "src/components/sections/LightboxLink.astro",
  "src/components/sections/GaleriaApresentacao.astro",
  "src/components/sections/GaleriaCarrossel.astro",
  "src/styles/layouts/galeria-strip.css",
]);
function kitScope() {
  const files = new Set(KIT_FILES.filter((f) => /\.(css|astro)$/.test(f) && !UNSCOPED.has(f)).map((f) => `${root}/${f}`));
  const on = KIT_TEMPLATE_IDS.map((id) => `[data-template="${id}"]`).join(",");
  const scope = (sel) => {
    const s = sel.trim();
    // Idempotent: Vite may run the plugin over a stylesheet more than once.
    if (s.includes(`:where(${on})`) || s.includes(`:where(html:is(${on}))`)) return s;
    if (/^(html|:root)(?![\w-])/.test(s)) return s.replace(/^(html|:root)/, `$1:where(${on})`);
    return `:where(html:is(${on})) ${s}`;
  };
  return {
    postcssPlugin: "teia-kit-scope",
    Once(css) {
      const from = String(css.source?.input?.file || "").split("?")[0];
      if (!files.has(from) || !on) return;
      css.walkRules((rule) => {
        if (rule.parent?.type === "atrule" && /keyframes$/i.test(rule.parent.name)) return;
        rule.selectors = rule.selectors.map(scope);
      });
    },
  };
}
kitScope.postcss = true;

export default defineConfig({
  // Client-edited Markdown is made safe (src/lib/safe-markdown.js): no raw HTML, no
  // javascript: links. The processor is Astro's default (Sätteri) with that one plugin.
  markdown: {
    processor: satteri({ mdastPlugins: [safeMarkdown] }),
  },
  // The client's redirects (src/content/redirecionamentos.json, SITE-CONTRACT 6e) as
  // dist/_redirects and a fallback page at each old address (src/redirects.js). No rules,
  // nothing written. And the automatic share images of pages without one of their own
  // (src/share-cards.js, Teialoom 2.33 G10), drawn at build into dist/_partilha/.
  integrations: [teiaRedirects(), teiaShareCards()],
  site: "https://blocodenotas.com.pt",
  build: {
    // Emit dist/privacidade.html, not dist/privacidade/index.html. Cloudflare's
    // `html_handling = "auto-trailing-slash"` serves that file at the
    // extensionless /privacidade, which is the canonical URL (see wrangler.toml).
    format: "file",
    // The old pages shipped their CSS inline in <head>; keep that so the
    // first paint stays free of a render-blocking stylesheet request.
    inlineStylesheets: "always",
  },
  vite: {
    plugins: [teiaLayouts()],
    resolve: {
      alias: { "@template": fileURLToPath(new URL(`./src/templates/${process.env.CMS_PREVIEW === "1" ? "all" : templateFolder(template)}`, import.meta.url)) },
    },
    // Lightning CSS rewrites `backdrop-filter` down to the -webkit- alias
    // alone, which loses the sticky header's blur on Firefox. esbuild keeps
    // both declarations, for a few hundred bytes more before gzip.
    css: { transformer: "postcss", postcss: { plugins: [kitScope()] } },
    build: { cssMinify: "esbuild", cssTarget: ["chrome100", "safari15", "firefox100", "edge100"] },
  },
});
