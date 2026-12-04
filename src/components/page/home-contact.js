/**
 * The home page's contacts section as the other pages (the service pages) draw it: the shown
 * one, else a hidden one (its texts), else none (empty texts), and the layout the home page
 * draws it with in a design (the section's own `layout`, else the design's).
 */
import { layoutFor as layoutOf } from "../../designs/layouts.js";

export function homeContact(seccoes, designLayouts) {
  const list = Array.isArray(seccoes) ? seccoes : [];
  const item =
    list.find((s) => s && s.tipo === "contactos" && s.oculta !== true) ??
    list.find((s) => s && s.tipo === "contactos") ?? { tipo: "contactos", id: "contactos" };
  return { item, layout: layoutOf(item, designLayouts) };
}
