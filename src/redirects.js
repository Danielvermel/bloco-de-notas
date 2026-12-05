/**
 * Teialoom site kit: writes the client's redirects (src/data/redirects.js) into a build.
 *
 * `teiaRedirects()` (astro.config.mjs `integrations`), after `astro build`:
 *   - appends one "de para 301" line per rule to dist/_redirects (a site's own
 *     public/_redirects, copied there by Astro, stays first);
 *   - in a live build, writes a small page at each old address that has no page of its own
 *     (meta refresh, link, canonical, noindex). A preview build skips these pages, so the
 *     CMS's page list does not show them.
 * A rule from an address the build drew a page for is left out (it would hide the page).
 * No file, no rules: nothing is written.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync, appendFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { fallbackFileFor, fallbackHtml, redirectsText, REDIRECTS_FILE, usableRules } from "./data/redirects.js";

const readRules = (root) => {
  const file = path.join(root, REDIRECTS_FILE);
  if (!existsSync(file)) return null;
  try {
    return JSON.parse(readFileSync(file, "utf8").replace(/^﻿/, ""));
  } catch {
    console.warn(`[redirecionamentos] ${REDIRECTS_FILE} is not valid JSON; no redirects written.`);
    return null;
  }
};

export function teiaRedirects() {
  let root = process.cwd();
  let site = "";
  return {
    name: "teia-redirects",
    hooks: {
      "astro:config:done": ({ config }) => {
        root = fileURLToPath(config.root);
        site = config.site ? String(config.site).replace(/\/$/, "") : "";
      },
      "astro:build:done": ({ dir }) => {
        const data = readRules(root);
        if (!data) return;
        const dist = path.resolve(fileURLToPath(dir));
        const raw = Array.isArray(data.regras) ? data.regras : [];
        // The old addresses the build already drew a page for.
        const live = raw.map((r) => r?.de).filter((de) => {
          const rel = fallbackFileFor(de);
          return rel && (existsSync(path.join(dist, rel)) || existsSync(path.join(dist, rel.replace(/\.html$/, ""), "index.html")));
        });
        const { rules, problems } = usableRules(data, ["/", ...live]);
        for (const p of problems) console.warn(`[redirecionamentos] ${p}`);
        if (!rules.length) return;
        const target = path.join(dist, "_redirects");
        const before = existsSync(target) ? readFileSync(target, "utf8") : "";
        appendFileSync(target, `${before && !before.endsWith("\n") ? "\n" : ""}${redirectsText(rules)}`);
        if (process.env.CMS_PREVIEW === "1") return;
        for (const rule of rules) {
          const rel = fallbackFileFor(rule.de);
          if (!rel) continue;
          const full = path.join(dist, rel);
          if (!full.startsWith(dist + path.sep) || existsSync(full)) continue;
          mkdirSync(path.dirname(full), { recursive: true });
          writeFileSync(full, fallbackHtml(rule.para, site));
        }
      },
    },
  };
}
