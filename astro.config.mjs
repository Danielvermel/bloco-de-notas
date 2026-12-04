// @ts-check
import { defineConfig } from "astro/config";
import { satteri } from "@astrojs/markdown-satteri";
import { safeMarkdown } from "./src/lib/safe-markdown.js";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { recipeOf, templateOf, unknownTemplate } from "./src/templates/registry.js";
import { contactModule, layoutFor, layoutsModule } from "./src/designs/layouts.js";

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
      if (contact) {
        const item = seccoes.find((s) => s && s.tipo === "contactos" && s.oculta !== true) ?? seccoes.find((s) => s && s.tipo === "contactos");
        return contactModule(root, new Set([layoutFor(item ?? { tipo: "contactos" }, recipe.layouts)]));
      }
      const used = new Set(
        seccoes
          .filter((s) => s && s.oculta !== true)
          .map((s) => [s.tipo, layoutFor(s, recipe.layouts)])
          .filter(([, layout]) => layout)
          .map(([tipo, layout]) => `${tipo}/${layout}`),
      );
      return layoutsModule(root, used);
    },
  };
}

export default defineConfig({
  // Client-edited Markdown is made safe (src/lib/safe-markdown.js): no raw HTML, no
  // javascript: links. The processor is Astro's default (Sätteri) with that one plugin.
  markdown: {
    processor: satteri({ mdastPlugins: [safeMarkdown] }),
  },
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
      alias: { "@template": fileURLToPath(new URL(`./src/templates/${process.env.CMS_PREVIEW === "1" ? "all" : template}`, import.meta.url)) },
    },
    // Lightning CSS rewrites `backdrop-filter` down to the -webkit- alias
    // alone, which loses the sticky header's blur on Firefox. esbuild keeps
    // both declarations, for a few hundred bytes more before gzip.
    css: { transformer: "postcss" },
    build: { cssMinify: "esbuild", cssTarget: ["chrome100", "safari15", "firefox100", "edge100"] },
  },
});
