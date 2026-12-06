/**
 * Teialoom site kit: reusable blocks ("Blocos reutilizáveis", SITE-CONTRACT 6j). A block is
 * one section saved once and used on many pages:
 *
 *   src/content/blocos/horario-de-verao.json
 *   { "nome": "Horário de verão",                 its name in the CMS ("Os meus blocos")
 *     "seccao": { "tipo": "texto", "titulo": "…", "texto": "…" } }   one section, no id
 *
 * A page uses it either as a copy (the section copied into its list, independent), or
 * linked, with an item of the `bloco` kind:
 *
 *   { "tipo": "bloco", "id": "horario", "ref": "horario-de-verao" }
 *
 * A linked item draws the block's section in its place, with the item's id (anchor, menu,
 * element styles), `oculta`, `animacao`, `mostrar` and `fundo` (when set), its texts tagged under the block file
 * (src/content/blocos/horario-de-verao.json#seccao.titulo), so editing them once changes
 * every page that uses the block. A linked item whose block is missing is left out, with a
 * warning in the build log.
 *
 * Pure: no content imports (src/data/blocos-site.js reads the files), so the CMS's tests
 * can read it.
 */

export const BLOCOS_DIR = "src/content/blocos";
export const BLOCK_KIND = "bloco";
export const BLOCK_PATH = "seccao";
export const REF_PATTERN = /^[a-z0-9][a-z0-9-]{0,60}$/;
export const MAX_BLOCKS = 60;
// A resolved item carries where it came from under this key (a symbol: never in JSON,
// never seen by the shape checks).
export const FROM_BLOCK = Symbol.for("teia.bloco");

/** The `bloco` kind as #cms-page-sections lists it (not one of page.js KINDS: it has no component). */
export const BLOCK_KIND_MANIFEST = {
  tipo: BLOCK_KIND,
  nome: { pt: "Bloco reutilizável", en: "Reusable block" },
  label: "Bloco reutilizável",
  description: "Uma secção guardada uma vez e usada em várias páginas.",
  thumb: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 72"><rect width="120" height="72" fill="#f4f7f6"/><rect x="14" y="14" width="92" height="44" rx="6" fill="none" stroke="#2b8a7a" stroke-width="3" stroke-dasharray="6 4"/><rect x="26" y="26" width="50" height="5" rx="2" fill="#1f4e47"/><rect x="26" y="38" width="68" height="4" rx="2" fill="#9fb8b2"/></svg>',
  block: null,
  required: false,
  max: null,
  core: false,
  reference: true,
  layouts: [],
  defaults: {},
};

const isObj = (v) => Boolean(v) && typeof v === "object" && !Array.isArray(v);

/** "src/content/blocos/x.json" -> "x"; null when it is not a block file. */
export const refOfFile = (file) => {
  const m = /^src\/content\/blocos\/([a-z0-9][a-z0-9-]{0,60})\.json$/.exec(String(file ?? ""));
  return m ? m[1] : null;
};

/** Problems with one block file, as short English lines (build log). [] when fine. */
export const blockProblems = (data, where = "block") => {
  if (!isObj(data)) return [`${where}: must be an object`];
  const problems = [];
  if (typeof data.nome !== "string" || !data.nome.trim()) problems.push(`${where}.nome: required`);
  if (!isObj(data.seccao)) problems.push(`${where}.seccao: must be one section`);
  else if (typeof data.seccao.tipo !== "string" || !data.seccao.tipo || data.seccao.tipo === BLOCK_KIND) problems.push(`${where}.seccao.tipo: must be a section kind (not "bloco")`);
  return problems;
};

/**
 * The blocks of a build from [file, data] pairs: { ref: { file, ref, nome, seccao } } and
 * the problems. A file with a problem is left out.
 */
export const readBlocks = (entries) => {
  const blocks = {};
  const problems = [];
  for (const [file, data] of entries) {
    const ref = refOfFile(file);
    if (!ref) {
      problems.push(`${file}: a block file name uses lower-case letters, digits and hyphens`);
      continue;
    }
    const p = blockProblems(data, file);
    if (p.length) {
      problems.push(...p);
      continue;
    }
    blocks[ref] = { file, ref, nome: data.nome, seccao: data.seccao };
  }
  return { blocks, problems };
};

export const isLinked = (item) => isObj(item) && item.tipo === BLOCK_KIND;

/**
 * A page's list with each linked item replaced by its block's section: the block's fields
 * and layout, the item's id and `oculta`, and FROM_BLOCK = { file, ref, path } so the
 * section's tags point at the block file. A linked item with no block (or a bad ref) is
 * left out and named in `problems`. Other items are kept as they are (the same objects).
 */
export const resolveBlocks = (seccoes, blocks = {}, where = "seccoes") => {
  const items = [];
  const problems = [];
  (Array.isArray(seccoes) ? seccoes : []).forEach((item, i) => {
    if (!isLinked(item)) {
      items.push(item);
      return;
    }
    const ref = typeof item.ref === "string" && REF_PATTERN.test(item.ref) ? item.ref : null;
    const block = ref ? blocks[ref] : null;
    if (!block) {
      problems.push(`${where}.${i}.ref: no block ${JSON.stringify(item.ref)} in ${BLOCOS_DIR}`);
      return;
    }
    const resolved = { ...block.seccao, id: item.id };
    delete resolved.oculta;
    if (item.oculta === true) resolved.oculta = true;
    // A use's own scroll animation (the Estrutura panel's choice) wins over the block's.
    if (typeof item.animacao === "string" && item.animacao) resolved.animacao = item.animacao;
    // So do its own "Mostrar em" and background (./fundos.js).
    if (typeof item.mostrar === "string" && item.mostrar) resolved.mostrar = item.mostrar;
    if (item.fundo && typeof item.fundo === "object" && !Array.isArray(item.fundo) && item.fundo.tipo) resolved.fundo = item.fundo;
    Object.defineProperty(resolved, FROM_BLOCK, { value: { file: block.file, ref: block.ref, nome: block.nome, path: BLOCK_PATH }, enumerable: false });
    items.push(resolved);
  });
  return { items, problems };
};

/** Where a resolved section came from ({ file, ref, nome, path }), or null for a section of the page's own. */
export const blockOf = (item) => (isObj(item) && item[FROM_BLOCK]) || null;

/** The tag path inside a block file: "seccao" + rest. */
export const blockPath = (rest = "") => `${BLOCK_PATH}${rest ? `.${rest}` : ""}`;

/** How many pages use each block, linked ({ ref: count }), from [file, seccoes] pairs. */
export const blockUses = (pages) => {
  const out = {};
  for (const [, seccoes] of pages) {
    const seen = new Set();
    for (const item of Array.isArray(seccoes) ? seccoes : []) if (isLinked(item) && typeof item.ref === "string") seen.add(item.ref);
    for (const ref of seen) out[ref] = (out[ref] ?? 0) + 1;
  }
  return out;
};
