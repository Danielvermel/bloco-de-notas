/**
 * Teialoom site kit: what this site lets the CMS do (Wix-class plan, principle 1;
 * SITE-CONTRACT 6e). A preview build carries it on every page as
 *
 *   <script type="application/json" id="cms-capabilities">
 *   { "version": 1, "features": { "<feature>": { …what the CMS needs for it… } } }
 *
 * and the CMS shows a screen only when its feature is listed. A site without the manifest
 * (built before it) sees none of the new screens. Add a feature here when the site gains
 * one; keep each feature's object small and versioned on its own.
 *
 *   pages      the client's own pages (src/data/pages.js): the folder, the reserved
 *              addresses and the "Nova página" templates (src/data/page-templates.js)
 *   redirects  src/content/redirecionamentos.json (src/data/redirects.js)
 *   noindex    "Esconder do Google" per page (pages' `noindex`, left out of the sitemap)
 *   photos     the photo library (Fotografias: crop, focal point, icon from the logo)
 */
import { ADDRESS_MAX, PAGES_DIR, RESERVED_ADDRESSES, TITLE_MAX } from "./pages.js";
import { templatesManifest } from "./page-templates.js";
import { MAX_RULES, REDIRECTS_FILE } from "./redirects.js";

export const capabilities = () => ({
  version: 1,
  features: {
    pages: {
      version: 1,
      folder: PAGES_DIR,
      home: `${PAGES_DIR}/home.json`,
      addressMax: ADDRESS_MAX,
      titleMax: TITLE_MAX,
      reserved: RESERVED_ADDRESSES,
      templates: templatesManifest(),
    },
    redirects: { version: 1, file: REDIRECTS_FILE, max: MAX_RULES },
    noindex: { version: 1 },
    // F9: announcement bar, pop-up, closure notices (src/content/avisos.json, Avisos.astro)
    avisos: { version: 1 },
    // F2: navegacao and rodape in src/content/site.json (src/data/menu.js, SITE-CONTRACT 7b)
    menu: { version: 1 },
    // F4: the photo library (Fotografias); the focal point and site icon markers are
    // data-cms-foco and data-cms-favicon (SITE-CONTRACT, "Photos")
    photos: { version: 1 },
  },
});
