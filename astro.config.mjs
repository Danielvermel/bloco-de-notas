// @ts-check
import { defineConfig } from "astro/config";
import { satteri } from "@astrojs/markdown-satteri";
import { safeMarkdown } from "./src/lib/safe-markdown.js";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { templateOf, unknownTemplate } from "./src/templates/registry.js";

// The site's template (src/templates/registry.js): aparencia.json `template`, read once
// per build. `@template` points at its folder, so only its components are built; a CMS
// preview build (CMS_PREVIEW=1) gets src/templates/all, every template, switched by CSS.
const aparencia = JSON.parse(readFileSync(new URL("./src/content/aparencia.json", import.meta.url), "utf8"));
const template = templateOf(aparencia);
if (unknownTemplate(aparencia)) console.warn(`[templates] aparencia.json names an unknown template "${unknownTemplate(aparencia)}"; building "${template}".`);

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
