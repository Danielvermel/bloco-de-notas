/**
 * The legal props of Bloco's own footers (Clássico, Editorial, Moderno) for LegalFooter
 * (Teialoom F8, SITE-CONTRACT 2e): the links to the legal pages except the privacy policy,
 * which each footer already links in its bottom row with its own editable label
 * (textos.json rodape.privacidade); "Preferências de cookies" when a cookie in
 * paginas-legais.json waits for consent; else, with `semCookiesNota`, "Este site não usa
 * cookies". The kit's designs get the same from components/page/Footer.astro.
 */
import { legalFooterLinks, legalPagesFor, needsConsent } from "../../data/legal.js";
import { LEGAL, NEGOCIO } from "../../data/legal-site.js";

const has = legalPagesFor(NEGOCIO).length > 0;
const consent = has && needsConsent(LEGAL);

export const footerLegal = {
  pages: has ? legalFooterLinks(NEGOCIO).filter((l) => l.href !== "/privacidade") : [],
  consent,
  noCookies: has && !consent && LEGAL.semCookiesNota ? "/cookies" : undefined,
};
