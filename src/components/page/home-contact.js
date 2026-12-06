/**
 * The home page's contacts section as the other pages (the service pages) draw it: the shown
 * one, else a hidden one (its texts), else none (empty texts), and the layout the home page
 * draws it with in a design (the section's own `layout`, else the design's). A linked
 * reusable block (src/data/blocos.js) counts as its block's section; `file` and `at` are
 * where its texts are tagged (the block file for a linked one, else `file`, the page's).
 */
import { layoutFor as layoutOf } from "../../designs/layouts.js";
import { sectionPath } from "../../data/page.js";
import { blockOf, blockPath } from "../../data/blocos.js";
import { withBlocks } from "../../data/blocos-site.js";

export function homeContact(seccoes, designLayouts, file) {
  const list = withBlocks(Array.isArray(seccoes) ? seccoes : []);
  const item =
    list.find((s) => s && s.tipo === "contactos" && s.oculta !== true) ??
    list.find((s) => s && s.tipo === "contactos") ?? { tipo: "contactos", id: "contactos" };
  const from = blockOf(item);
  return {
    item,
    layout: layoutOf(item, designLayouts),
    file: from ? from.file : file,
    at: from ? (rest) => blockPath(rest) : (rest) => sectionPath(item.id, rest),
  };
}
