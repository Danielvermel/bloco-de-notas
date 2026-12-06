/**
 * Teialoom site kit: the client's own page templates ("Modelos de página", SITE-CONTRACT 6i).
 * Plain JS with no imports, so the CMS's tests can import it.
 *
 * The CMS saves a page's sections as a template, one JSON file per template:
 *
 *   src/content/modelos/pagina-de-servico.json
 *   { "versao": 1, "nome": "Página de serviço", "fotos": true, "textos": true,
 *     "origem": "Serviços", "seccoes": [ …the page model's sections (page.js)… ] }
 *
 * and offers it in "Nova página" next to the kit's own templates (page-templates.js). The
 * site itself never reads the folder: no route, no sitemap entry, no menu link, no button
 * destination (site-pages.js reads src/content/pages/*.json only). A template becomes a page
 * only when the CMS copies it into a new page file, with fresh section ids.
 */

export const MODELOS_DIR = "src/content/modelos";
/** How many templates a site may keep. */
export const MAX_MODELOS = 30;

/** The `modelos` feature of #cms-capabilities (capabilities.js). */
export const modelosCapability = () => ({ version: 1, folder: MODELOS_DIR, max: MAX_MODELOS });
