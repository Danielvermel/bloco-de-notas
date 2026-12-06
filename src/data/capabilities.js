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
 *   blocos     reusable blocks (src/data/blocos.js): saved sections in src/content/blocos/,
 *              copied into a page or linked (the `bloco` kind) so one edit shows everywhere
 *   modelos    the client's own page templates (src/data/modelos.js): saved by the CMS in
 *              src/content/modelos/, never read by the site (no page, no sitemap entry)
 *   ficheiros  G5: the "Ficheiros para descarregar" section kind (src/data/ficheiros.js): the
 *              folder, the types and the size cap the CMS's upload enforces
 *   links      G6: the "Página de links" at /links (src/data/links.js), site.json `links`,
 *              edited on the CMS's own screen, with its limits and destinations
 *   erro404    G9: the editable "Página não encontrada" (src/data/erro404.js), site.json
 *              `erro404`, edited from the CMS's Páginas screen; `search`: the site has a
 *              search page to link to (none yet)
 *   partilha   G10: the share image per page (seo.image and seo.imageAlt) and, when `cards`,
 *              the automatic 1200 × 630 card the build draws for pages without one
 *              (src/data/share-card.js; `cards` false: the site's default image instead)
 */
import { ADDRESS_MAX, PAGES_DIR, RESERVED_ADDRESSES, TITLE_MAX } from "./pages.js";
import { FORM_FIELD_TYPES, FORM_LIMITS, FORM_PRESETS, FORM_RESERVED_NAMES } from "./blocks.js";
import { templatesManifest } from "./page-templates.js";
import { MAX_RULES, REDIRECTS_FILE } from "./redirects.js";
import { legalCapability } from "./legal.js";
import { EMBED_KINDS, PROVIDERS, WHATSAPP_KEY } from "./embeds.js";
import { idiomasCapability } from "./idiomas.js";
import { BLOCOS_DIR, BLOCK_KIND, MAX_BLOCKS } from "./blocos.js";
import { modelosCapability } from "./modelos.js";
import { DOWNLOAD_DIR, DOWNLOAD_EXTENSIONS, DOWNLOAD_MAX_BYTES, DOWNLOAD_URL } from "./ficheiros.js";
import { LINKS_DESTINATIONS, LINKS_KEY, LINKS_LIMITS, LINKS_PATH } from "./links.js";
import { ERRO404_DESTINATIONS, ERRO404_KEY, ERRO404_LIMITS } from "./erro404.js";
import { SHARE_CARD } from "./share-card.js";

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
    // F9: announcement bar, pop-up, closure notices (src/content/avisos.json, Avisos.astro);
    // version 2: the promotional pop-up (photo, button destination, layouts, when it opens,
    // how often, which pages: src/data/avisos.js); version 3 (G7): a countdown in the bar
    // and the pop-up (src/data/contagem.js; the "contagem" section kind comes with the kit)
    avisos: { version: 3 },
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
    // Blocos reutilizáveis: src/content/blocos/<ref>.json, linked with the `bloco` kind
    blocos: { version: 1, folder: BLOCOS_DIR, kind: BLOCK_KIND, max: MAX_BLOCKS },
    // Modelos de página: the client's own templates for "Nova página" (src/content/modelos/)
    modelos: modelosCapability(),
    // G5 Ficheiros para descarregar: uploads to public/ficheiros (src/data/ficheiros.js)
    ficheiros: { version: 1, kind: "ficheiros", folder: DOWNLOAD_DIR, url: DOWNLOAD_URL, extensions: DOWNLOAD_EXTENSIONS, maxBytes: DOWNLOAD_MAX_BYTES },
    // G6 Página de links: /links from site.json `links` (src/data/links.js, src/pages/[ligacoes].astro)
    links: { version: 1, file: "src/content/site.json", key: LINKS_KEY, path: LINKS_PATH, limits: LINKS_LIMITS, destinations: LINKS_DESTINATIONS },
    // G9 Página não encontrada: site.json `erro404` (src/data/erro404.js, src/pages/404.astro)
    erro404: { version: 1, file: "src/content/site.json", key: ERRO404_KEY, path: "/404", limits: ERRO404_LIMITS, destinations: ERRO404_DESTINATIONS, search: false },
    // G10 Imagem de partilha: seo.image + seo.imageAlt per page, and the automatic card
    partilha: { version: 1, alt: true, cards: site.shareCards === true, width: SHARE_CARD.width, height: SHARE_CARD.height },
  },
});
