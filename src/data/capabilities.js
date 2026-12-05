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
 *   legal      the legal pages and cookies (F8, src/data/legal.js): the file, the template
 *              version and what the site uses, so the CMS shows the same base texts
 *   formularios  the "Formulário" section kind (F6): its field types, limits and ready-made
 *              forms, for the CMS's form editor, per-form settings and inbox filter
 *   incorporacoes  F7: map, video, booking, reviews and social section kinds (embeds.js
 *              rules, shared with the CMS) and the floating WhatsApp button (site.json)
 *   idiomas    F19: other languages (src/data/idiomas.js): idiomas.json, the folder of
 *              translated copies, the languages a site may add and those turned on
 *              (`site.idiomas`, passed in by CmsCapabilities.astro)
 */
import { ADDRESS_MAX, PAGES_DIR, RESERVED_ADDRESSES, TITLE_MAX } from "./pages.js";
import { FORM_FIELD_TYPES, FORM_LIMITS, FORM_PRESETS, FORM_RESERVED_NAMES } from "./blocks.js";
import { templatesManifest } from "./page-templates.js";
import { MAX_RULES, REDIRECTS_FILE } from "./redirects.js";
import { legalCapability } from "./legal.js";
import { EMBED_KINDS, PROVIDERS, WHATSAPP_KEY } from "./embeds.js";
import { idiomasCapability } from "./idiomas.js";

// `site.legalUsage`: what the build uses (src/data/legal-site.js USAGE, passed in by
// CmsCapabilities.astro, so this file stays plain JS the CMS's tests can import).
export const capabilities = (site = {}) => ({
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
    // F8: Páginas legais e cookies (src/data/legal.js, paginas-legais.json, SITE-CONTRACT 2e)
    legal: legalCapability(site.legalUsage),
    // F6: the "Formulário" section kind (blocks.js FORM_*, components/blocks/Formulario.astro)
    formularios: { version: 1, kind: "formulario", fieldTypes: FORM_FIELD_TYPES, limits: FORM_LIMITS, reserved: FORM_RESERVED_NAMES, presets: FORM_PRESETS },
    // F7 Incorporações: the section kinds (blocks.js) and the floating WhatsApp button
    // (src/content/site.json "whatsapp", WhatsAppFloat.astro); rules in src/data/embeds.js
    incorporacoes: {
      version: 1,
      kinds: ["mapa", "video", "marcacoes", "avaliacoes", "redes-sociais"],
      embeds: EMBED_KINDS,
      providers: PROVIDERS.map((p) => p.id),
      whatsapp: { file: "src/content/site.json", key: WHATSAPP_KEY },
    },
    // F19 Idiomas: English, Spanish, French; translated copies under src/content/i18n/<lang>/
    idiomas: idiomasCapability(site.idiomas),
  },
});
