/**
 * Teialoom site kit: the reusable blocks of this build (src/content/blocos/*.json,
 * src/data/blocos.js). `withBlocks(seccoes)` is a page's list with its linked items drawn
 * from their blocks: DesignPage, PageManifest and the button destinations use it, so a
 * linked section is drawn, listed and linkable like any other. Problems are a warning in
 * the build log, never a failure.
 */
import { readBlocks, resolveBlocks } from "./blocos.js";

const files = import.meta.glob("../content/blocos/*.json", { eager: true, import: "default" });
const entries = Object.entries(files).map(([rel, data]) => [`src/content/blocos/${rel.split("/").pop()}`, data]);

const read = readBlocks(entries);
for (const p of read.problems) console.warn(`[blocos] ${p}`);

/** { ref: { file, ref, nome, seccao } } */
export const BLOCOS = read.blocks;

const warned = new Set();
/** A page's list with its linked items resolved (missing blocks left out, warned once). */
export const withBlocks = (seccoes, where = "seccoes") => {
  const { items, problems } = resolveBlocks(seccoes, BLOCOS, where);
  for (const p of problems) {
    if (warned.has(p)) continue;
    warned.add(p);
    console.warn(`[blocos] ${p}`);
  }
  return items;
};
