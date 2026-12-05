/**
 * Bloco de Notas' own designs (Clássico, Editorial, Moderno) and pages in other languages
 * (Teialoom F19, "Idiomas"; SITE-CONTRACT 6h). The kit's rules are src/data/idiomas.js, this
 * build's languages src/data/idiomas-site.js; this file gives Bloco's own components what
 * they read from site.js, in the language of the page at `path`:
 *
 *   blocoFor(path)   { lang, words, textos, TEXTOS, site, SITE, nav, footerNav, home, HOME_FILE,
 *                      link(item, prefix), href(h), homeHref(h) }
 *   serviceIn(lang, service)  a service with its translated copy's words
 *                      (src/content/i18n/<lang>/servicos/<slug>.json)
 *   servicesIn(lang)  every service so
 *
 * In Portuguese (every page of a site without src/content/idiomas.json) each value is the very
 * one site.js exports, so those pages are drawn exactly as before.
 */
import { footerNav as ptFooterNav, home, menusFrom, nav as ptNav, serviceData, serviceOf, services, site, textos as ptTextos } from "./site.js";
import { HOME, serviceFile, SITE, TEXTOS } from "./cms.js";
import { hrefIn, langOf, localize, siteFor, textosFor } from "./idiomas-site.js";

// The words Bloco's own pages write around the client's content (the kit's are uiWords).
export const BLOCO_WORDS = {
  pt: {
    homeLabel: "Bloco de Notas, página inicial", mainNav: "Navegação principal", openMenu: "Abrir menu de navegação",
    footerNav: "Navegação do rodapé", crumbs: "Localização", home: "Início", back: "← Voltar", backHome: "Voltar ao início",
    legalInfo: "Informação legal", about: "Sobre", minRead: "min de leitura", updatedOn: "Atualizado a", photo: "Foto",
    share: "Partilhar este artigo", copyLink: "Copiar link", copied: "Link copiado.", copyFailed: "Não foi possível copiar. Copie o endereço da barra do navegador.",
    ctaTitle: "Precisa de ajuda com o estudo?",
    ctaText: "No Bloco de Notas, em Vila Nova de Gaia, acompanhamos alunos do 1.º ao 9.º ano em grupos pequenos, com transporte e refeições. Marque uma visita, sem compromisso.",
    ctaButton: "Marcar uma visita", sources: "Fontes",
    sourcesNote: "Este artigo tem fins informativos e não substitui o aconselhamento da escola, do médico ou de outro profissional.",
    keepReading: "Continue a ler", allArticles: "Ver todos os artigos →", blogName: "Blog do Bloco de Notas",
  },
  en: {
    homeLabel: "Bloco de Notas, home page", mainNav: "Main navigation", openMenu: "Open the navigation menu",
    footerNav: "Footer navigation", crumbs: "Breadcrumb", home: "Home", back: "← Back", backHome: "Back to the home page",
    legalInfo: "Legal information", about: "About", minRead: "min read", updatedOn: "Updated on", photo: "Photo",
    share: "Share this article", copyLink: "Copy link", copied: "Link copied.", copyFailed: "Could not copy. Copy the address from the browser's address bar.",
    ctaTitle: "Need help with studying?",
    ctaText: "At Bloco de Notas, in Vila Nova de Gaia, we support pupils from year 1 to year 9 in small groups, with transport and meals. Book a visit, with no commitment.",
    ctaButton: "Book a visit", sources: "Sources",
    sourcesNote: "This article is for information only and does not replace the advice of the school, a doctor or another professional.",
    keepReading: "Keep reading", allArticles: "See all articles →", blogName: "Bloco de Notas blog",
  },
  es: {
    homeLabel: "Bloco de Notas, página de inicio", mainNav: "Navegación principal", openMenu: "Abrir el menú de navegación",
    footerNav: "Navegación del pie de página", crumbs: "Ruta", home: "Inicio", back: "← Volver", backHome: "Volver al inicio",
    legalInfo: "Información legal", about: "Sobre", minRead: "min de lectura", updatedOn: "Actualizado el", photo: "Foto",
    share: "Compartir este artículo", copyLink: "Copiar enlace", copied: "Enlace copiado.", copyFailed: "No se ha podido copiar. Copie la dirección de la barra del navegador.",
    ctaTitle: "¿Necesita ayuda con el estudio?",
    ctaText: "En Bloco de Notas, en Vila Nova de Gaia, acompañamos a alumnos de 1.º a 9.º curso en grupos pequeños, con transporte y comidas. Reserve una visita, sin compromiso.",
    ctaButton: "Reservar una visita", sources: "Fuentes",
    sourcesNote: "Este artículo es solo informativo y no sustituye el consejo de la escuela, del médico ni de otro profesional.",
    keepReading: "Sigue leyendo", allArticles: "Ver todos los artículos →", blogName: "Blog de Bloco de Notas",
  },
  fr: {
    homeLabel: "Bloco de Notas, page d’accueil", mainNav: "Navigation principale", openMenu: "Ouvrir le menu de navigation",
    footerNav: "Navigation du pied de page", crumbs: "Fil d’Ariane", home: "Accueil", back: "← Retour", backHome: "Retour à l’accueil",
    legalInfo: "Informations légales", about: "À propos :", minRead: "min de lecture", updatedOn: "Mis à jour le", photo: "Photo",
    share: "Partager cet article", copyLink: "Copier le lien", copied: "Lien copié.", copyFailed: "Impossible de copier. Copiez l’adresse depuis la barre du navigateur.",
    ctaTitle: "Besoin d’aide pour les études ?",
    ctaText: "Chez Bloco de Notas, à Vila Nova de Gaia, nous accompagnons les élèves de la 1re à la 9e année en petits groupes, avec transport et repas. Réservez une visite, sans engagement.",
    ctaButton: "Réserver une visite", sources: "Sources",
    sourcesNote: "Cet article est fourni à titre informatif et ne remplace pas l’avis de l’école, d’un médecin ou d’un autre professionnel.",
    keepReading: "Continuer la lecture", allArticles: "Voir tous les articles →", blogName: "Blog de Bloco de Notas",
  },
};

const cache = new Map();

/** What Bloco's own header, footer and pages read, in the language of the page at `path`. */
export const blocoFor = (path) => {
  const lang = langOf(path);
  if (cache.has(lang)) return cache.get(lang);
  const pt = lang === "pt";
  const { data: textos, file: TEXTOS_FILE } = pt ? { data: ptTextos, file: TEXTOS } : textosFor(lang);
  const details = pt ? null : siteFor(lang);
  const siteL = pt ? site : { ...site, shortName: details.data.shortName ?? site.shortName, tagline: details.data.tagline ?? site.tagline, footerText: details.data.footerText ?? site.footerText };
  const menus = pt ? { nav: ptNav, footerNav: ptFooterNav } : menusFrom(textos.menu || {});
  const page = pt ? { data: home, file: HOME } : localize(lang, HOME, home);
  const href = (h) => hrefIn(lang, h);
  const out = {
    lang,
    words: BLOCO_WORDS[lang] ?? BLOCO_WORDS.pt,
    textos,
    TEXTOS: TEXTOS_FILE,
    site: siteL,
    SITE: pt ? SITE : details.file,
    nav: menus.nav,
    footerNav: menus.footerNav,
    home: page.data,
    HOME_FILE: page.file,
    href,
    /** An automatic menu item's address: "#id" on the home page, "/#id" elsewhere, in this language. */
    link: (item, prefix = "") => href(item.href.startsWith("/") ? item.href : prefix + item.href),
    /** The brand link's address ("#topo" on the home page, "/" elsewhere), in this language. */
    homeHref: (h) => href(h),
  };
  cache.set(lang, out);
  return out;
};

const serviceCache = new Map();

/** A service in `lang`: its translated copy's words over the Portuguese file (the form option stays the Portuguese title). */
export const serviceIn = async (lang, service) => {
  if (lang === "pt") return service;
  const key = `${lang}/${service.slug}`;
  if (!serviceCache.has(key)) {
    const raw = serviceData.find((s) => s.slug === service.slug);
    const loc = raw ? localize(lang, serviceFile(service.slug), raw) : null;
    serviceCache.set(
      key,
      loc ? serviceOf(loc.data).then((s) => ({ ...s, file: loc.file, page: { ...s.page, interesse: service.page.interesse } })) : Promise.resolve(service),
    );
  }
  return serviceCache.get(key);
};

/** Every service in `lang`. */
export const servicesIn = (lang) => (lang === "pt" ? Promise.resolve(services) : Promise.all(services.map((s) => serviceIn(lang, s))));
