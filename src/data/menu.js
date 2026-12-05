/**
 * Teialoom site kit: the menu and the footer links the client edits in the CMS ("Menu e
 * rodapé", SITE-CONTRACT 7b), from src/content/site.json:
 *
 *   "navegacao": {
 *     "itens": [
 *       { "texto": "Serviços", "destino": { "tipo": "pagina-seccao", "pagina": "/", "seccao": "servicos" } },
 *       { "texto": "Sobre", "subitens": [ { "texto": "Equipa", "destino": { … } }, … ] }
 *     ],
 *     "botao": { "texto": "Marcar", "destino": { "tipo": "whatsapp" } }
 *   },
 *   "rodape": {
 *     "colunas": [ { "titulo": "Empresa", "links": [ { "texto": "Sobre nós", "destino": { … } } ] } ],
 *     "texto": "Alvará n.º 12345"
 *   }
 *
 * Destinations are the buttons' (destinations.js). An item with `subitens` opens a sub-menu
 * (one level); its own destination, if any, is the sub-menu's first link. `botao` replaces
 * the header's buttons (textos.json cabecalho.botoes): an object draws that one button,
 * null draws none, no key keeps the buttons. No `navegacao` (or no file): the automatic
 * menu (Header.astro), so a site that never used the screen renders as before.
 *
 * The limits keep every header and footer style from overflowing; the CMS enforces the
 * same ones (lib/visual/menu.ts).
 *
 * F19 (Idiomas): on a page in another language the words are its translated site.json's
 * (src/content/i18n/<lang>/site.json, the Portuguese where it has none) and the links stay
 * in that language (destinations.js).
 */
import { resolveDestination } from "./destinations.js";
import { langOf, siteFor } from "./idiomas-site.js";

// No site.json is not an error: the glob is empty (siteFor gives {}).
const siteAt = (current) => siteFor(langOf(current)).data ?? {};

export const MENU_LIMITS = { items: 8, children: 8, columns: 4, links: 8, label: 40, title: 40, note: 300 };

const isObj = (v) => Boolean(v) && typeof v === "object" && !Array.isArray(v);
const text = (v, max) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, max);
const clean = (p) => String(p || "/").replace(/[?#].*$/, "").replace(/\.html$/, "").replace(/\/index$/, "").replace(/\/+$/, "") || "/";

// One link: { label, href, external, current } or null (no label or no destination).
const link = (raw, current, where) => {
  if (!isObj(raw)) return null;
  const label = text(raw.texto, MENU_LIMITS.label);
  if (!label || !isObj(raw.destino)) return null;
  const { href, external } = resolveDestination(raw.destino, current, where);
  return { label, href, external, current: !external && !href.includes("#") && clean(href) === clean(current) };
};

/**
 * The client's menu for the page at `current`, or null for the automatic one.
 * -> { items: [link | { label, own: link | null, current, children: [link] }], button: link | null | undefined }
 */
export function customMenu(current) {
  const nav = siteAt(current)?.navegacao;
  if (!isObj(nav) || !Array.isArray(nav.itens)) return null;
  const items = [];
  for (const [i, raw] of nav.itens.slice(0, MENU_LIMITS.items).entries()) {
    if (!isObj(raw)) continue;
    const where = `site.json#navegacao.itens.${i}`;
    const children = (Array.isArray(raw.subitens) ? raw.subitens : [])
      .slice(0, MENU_LIMITS.children)
      .map((s, j) => link(s, current, `${where}.subitens.${j}`))
      .filter(Boolean);
    const own = link(raw, current, where);
    if (children.length) {
      const label = text(raw.texto, MENU_LIMITS.label);
      if (!label) continue;
      // `own`: the item's own link, first in its sub-menu on wide screens and the group's
      // heading in the phone menu.
      items.push({ label, own, current: Boolean(own?.current) || children.some((c) => c.current), children });
    } else if (own) {
      items.push(own);
    }
  }
  let button;
  if (Object.prototype.hasOwnProperty.call(nav, "botao")) button = link(nav.botao, current, "site.json#navegacao.botao");
  return { items, button };
}

/** The client's footer links and note, or null. -> { columns: [{ title, links }], note } */
export function customFooter(current) {
  const r = siteAt(current)?.rodape;
  if (!isObj(r)) return null;
  const columns = (Array.isArray(r.colunas) ? r.colunas : [])
    .slice(0, MENU_LIMITS.columns)
    .filter(isObj)
    .map((c, i) => ({
      title: text(c.titulo, MENU_LIMITS.title),
      links: (Array.isArray(c.links) ? c.links : []).slice(0, MENU_LIMITS.links).map((l, j) => link(l, current, `site.json#rodape.colunas.${i}.links.${j}`)).filter(Boolean),
    }))
    .filter((c) => c.links.length > 0);
  const note = text(r.texto, MENU_LIMITS.note);
  if (!columns.length && !note) return null;
  return { columns, note };
}
