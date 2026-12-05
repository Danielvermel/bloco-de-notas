#!/usr/bin/env node
/**
 * Teialoom site kit: checks a site against SITE-CONTRACT.md before it goes to the CMS.
 *
 *   node scripts/verify-cms.mjs                 build twice into a temp folder, then check
 *   node scripts/verify-cms.mjs --live dist-a --preview dist-b    check two existing builds
 *
 * Builds the site normally and with CMS_PREVIEW=1 (`npx astro build --outDir ...`), then:
 *   1. the live build carries no CMS tags (any data-cms* attribute, data-cms-profile
 *      included, #cms-appearance and #cms-capabilities);
 *   2. the preview build carries tags, and every tagged value equals its JSON value:
 *      text (data-cms), image src and alt (data-cms-img / data-cms-alt), and the
 *      appearance manifest's values;
 *   3. a data-cms element holds only text (no child elements);
 *   4. every list (data-cms-list) and button group (data-cms-buttons) points at an array.
 *   5. when the site has src/content/negocio.json (the business profile, contract 2c): the
 *      file parses and has versao, identidade.nome and contactos; it is not in .pages.yml;
 *      every page of the live build carries exactly one LocalBusiness JSON-LD block, which
 *      parses (a page marked noindex by its robots meta may carry none; redirect pages are
 *      skipped); live pages carry no data-cms-profile; preview profile marks name a profile key.
 *   6. every section list (data-cms-sections, the page model) is an array whose items have
 *      unique ids, and every data-cms-section names one of them. A key segment "@<id>"
 *      selects the array item with that id (none or two is a failure).
 * Exits 1 on any failure. No dependencies; Node 18 or later.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, readdirSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const root = process.cwd();
const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : null;
};

let live = flag("--live");
let preview = flag("--preview");
if (!live || !preview) {
  const out = mkdtempSync(path.join(tmpdir(), "teia-verify-"));
  live = path.join(out, "live");
  preview = path.join(out, "preview");
  const env = { ...process.env, ASTRO_TELEMETRY_DISABLED: "1" };
  delete env.CMS_PREVIEW;
  console.log("Building the live site…");
  execFileSync("npx", ["astro", "build", "--outDir", live], { cwd: root, env, stdio: ["ignore", "ignore", "inherit"] });
  console.log("Building the CMS preview (CMS_PREVIEW=1)…");
  execFileSync("npx", ["astro", "build", "--outDir", preview], { cwd: root, env: { ...env, CMS_PREVIEW: "1" }, stdio: ["ignore", "ignore", "inherit"] });
}

const htmlFiles = (dir) => {
  const out = [];
  const walk = (d) => {
    for (const name of readdirSync(d)) {
      const full = path.join(d, name);
      if (statSync(full).isDirectory()) walk(full);
      else if (name.endsWith(".html")) out.push(full);
    }
  };
  walk(dir);
  return out;
};

const decode = (v) => v
  .replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos|nbsp|#39);/gi, (m, c) => {
    const l = c.toLowerCase();
    if (l === "amp") return "&";
    if (l === "lt") return "<";
    if (l === "gt") return ">";
    if (l === "quot") return '"';
    if (l === "apos" || l === "#39") return "'";
    if (l === "nbsp") return " ";
    const n = l.startsWith("#x") ? parseInt(l.slice(2), 16) : parseInt(l.slice(1), 10);
    return Number.isFinite(n) ? String.fromCodePoint(n) : m;
  });
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*"([^"]*)"`, "i"));
  return m ? decode(m[1]) : null;
};

const jsonCache = new Map();
const valueAt = (key) => {
  const hash = key.indexOf("#");
  const file = key.slice(0, hash);
  const segments = key.slice(hash + 1).split(".");
  if (!file.endsWith(".json")) return { error: `not a JSON file (${file})` };
  if (!jsonCache.has(file)) {
    try {
      jsonCache.set(file, JSON.parse(readFileSync(path.join(root, file), "utf8")));
    } catch {
      jsonCache.set(file, undefined);
    }
  }
  let node = jsonCache.get(file);
  if (node === undefined) return { error: `cannot read ${file}` };
  for (const s of segments) {
    // "@<id>" selects the item of an array whose id is <id> (the page model's section keys,
    // SITE-CONTRACT 6d): seccoes.@topo.titulo.
    if (Array.isArray(node) && s.startsWith("@")) {
      const found = node.filter((x) => x && typeof x === "object" && x.id === s.slice(1));
      if (found.length !== 1) return { error: found.length ? `two items with id "${s.slice(1)}"` : "path not in the file" };
      node = found[0];
      continue;
    }
    if (node === null || typeof node !== "object" || !(s in node)) return { error: "path not in the file" };
    node = node[s];
  }
  return { value: node };
};

const failures = [];
const fail = (file, message) => failures.push(`${path.relative(root, file)}: ${message}`);

// 1. Live HTML carries no CMS tags.
const TAGS = /\sdata-cms[\w-]*\s*=|id\s*=\s*"cms-(appearance|capabilities)"/;
for (const file of htmlFiles(live)) {
  const html = readFileSync(file, "utf8");
  const m = html.match(TAGS);
  if (m) fail(file, `live HTML carries a CMS tag (${m[0].trim()})`);
}

// 2-4. Preview tags match their JSON.
const counts = { text: 0, image: 0, alt: 0, list: 0, buttons: 0, appearance: 0, sections: 0 };
const seen = new Set();
const capabilities = new Set();
const check = (file, kind, key, actual) => {
  const id = `${kind}|${key}|${actual}`;
  if (seen.has(id)) return;
  seen.add(id);
  counts[kind]++;
  const r = valueAt(key);
  if (r.error) return fail(file, `${kind} ${key}: ${r.error}`);
  if (kind === "list" || kind === "buttons") {
    if (!Array.isArray(r.value)) fail(file, `${kind} ${key}: not an array in the file`);
    return;
  }
  const expected = typeof r.value === "number" ? String(r.value) : r.value;
  if (expected !== actual) fail(file, `${kind} ${key}: page has ${JSON.stringify(actual)}, file has ${JSON.stringify(r.value)}`);
};

let previewTags = 0;
for (const file of htmlFiles(preview)) {
  // The section library's templates ("__i__" keys) are not page content (SITE-CONTRACT 6c).
  const html = readFileSync(file, "utf8").replace(/<template\b[^>]*\bdata-cms-section-template\b[^>]*>[\s\S]*?<\/template>/gi, "");
  for (const m of html.matchAll(/<([a-zA-Z][\w:-]*)(\s[^>]*?\sdata-cms\s*=\s*"([^"]*)"[^>]*|\sdata-cms\s*=\s*"([^"]*)"[^>]*)>/g)) {
    previewTags++;
    const tag = m[1];
    const key = decode(m[3] ?? m[4]);
    const after = html.slice(m.index + m[0].length);
    const close = after.match(new RegExp(`^([^<]*)</${tag}\\s*>`));
    if (!close) {
      fail(file, `text ${key}: the element holds other markup (the contract allows plain text only)`);
      continue;
    }
    check(file, "text", key, decode(close[1]));
  }
  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    const img = attr(m[0], "data-cms-img");
    // An empty optional photo shows a placeholder in preview builds (cmsOptional).
    const emptyOptional = img && /\sdata-cms-optional[\s=>]/.test(m[0]) && valueAt(img).value === "";
    if (img) { previewTags++; check(file, "image", img, emptyOptional ? "" : attr(m[0], "src") ?? ""); }
    const alt = attr(m[0], "data-cms-alt");
    if (alt) check(file, "alt", alt, attr(m[0], "alt") ?? "");
  }
  for (const m of html.matchAll(/\sdata-cms-list\s*=\s*"([^"]*)"/g)) check(file, "list", decode(m[1]), "");
  for (const m of html.matchAll(/\sdata-cms-buttons\s*=\s*"([^"]*)"/g)) check(file, "buttons", decode(m[1]), "");
  // 6. The page model (SITE-CONTRACT 6d): the section list is an array of items with unique
  // ids, and every drawn section names one of them.
  for (const m of html.matchAll(/\sdata-cms-sections\s*=\s*"([^"]*)"/g)) {
    const key = decode(m[1]);
    const id = `sections|${key}`;
    if (seen.has(id)) continue;
    seen.add(id);
    counts.sections++;
    const r = valueAt(key);
    if (r.error || !Array.isArray(r.value)) { fail(file, `sections ${key}: ${r.error || "not an array in the file"}`); continue; }
    const ids = r.value.map((x) => x && x.id);
    const dupes = ids.filter((x, i) => ids.indexOf(x) !== i);
    if (dupes.length) fail(file, `sections ${key}: ids used twice (${[...new Set(dupes)].join(", ")})`);
    for (const s of html.matchAll(/\sdata-cms-section\s*=\s*"([^"]*)"/g)) {
      if (!ids.includes(decode(s[1]))) fail(file, `section "${decode(s[1])}" is not an item of ${key}`);
    }
  }
  const manifest = html.match(/<script\b[^>]*\bid\s*=\s*"cms-appearance"[^>]*>([\s\S]*?)<\/script>/i);
  if (manifest) {
    try {
      const data = JSON.parse(manifest[1]);
      for (const [p, v] of Object.entries(data.values || {})) {
        if (v === "" && valueAt(`${data.file}#${p}`).error) continue; // optional value not set
        check(file, "appearance", `${data.file}#${p}`, v);
      }
    } catch {
      fail(file, "the #cms-appearance manifest is not valid JSON");
    }
  }
  // What the site can do (contract 4b/6e): { version, features: { name: {…} } }.
  const caps = html.match(/<script\b[^>]*\bid\s*=\s*"cms-capabilities"[^>]*>([\s\S]*?)<\/script>/i);
  if (caps) {
    let list = null;
    try {
      list = JSON.parse(caps[1]);
    } catch {
      list = null;
    }
    const features = list && typeof list === "object" && !Array.isArray(list) ? list.features : null;
    if (!features || typeof features !== "object" || Array.isArray(features)) fail(file, "the #cms-capabilities manifest has no features object");
    else for (const c of Object.keys(features)) capabilities.add(c);
  }
}
// Notices (contract 2d): avisos.json, when there, parses and is an object.
const AVISOS = "src/content/avisos.json";
if (existsSync(path.join(root, AVISOS))) {
  try {
    const a = JSON.parse(readFileSync(path.join(root, AVISOS), "utf8"));
    if (!a || typeof a !== "object" || Array.isArray(a)) failures.push(`${AVISOS}: not a JSON object`);
  } catch {
    failures.push(`${AVISOS}: does not parse`);
  }
  if (!capabilities.has("avisos")) failures.push(`${AVISOS} is there but the preview's #cms-capabilities does not list "avisos" (src/data/capabilities.js)`);
}
// Legal pages (Teialoom F8): paginas-legais.json, when there, parses and is an object, and
// the preview lists "legal". No page links to the EU ODR platform (closed 20 July 2025).
const LEGAL_FILE = "src/content/paginas-legais.json";
if (existsSync(path.join(root, LEGAL_FILE))) {
  try {
    const l = JSON.parse(readFileSync(path.join(root, LEGAL_FILE), "utf8"));
    if (!l || typeof l !== "object" || Array.isArray(l)) failures.push(`${LEGAL_FILE}: not a JSON object`);
  } catch {
    failures.push(`${LEGAL_FILE}: does not parse`);
  }
  if (!capabilities.has("legal")) failures.push(`${LEGAL_FILE} is there but the preview's #cms-capabilities does not list "legal" (src/data/capabilities.js)`);
}
for (const file of htmlFiles(live)) {
  if (/ec\.europa\.eu\/consumers\/odr/i.test(readFileSync(file, "utf8"))) fail(file, "links to the EU ODR platform, closed on 20 July 2025: keep only the RAL information (Lei 144/2015 art. 18)");
}
if (previewTags === 0) failures.push("the preview build carries no data-cms tags: is CMS_PREVIEW=1 read by cms.js?");

// 5. The business profile (contract 2c), only when the site has adopted it.
const PROFILE = "src/content/negocio.json";
const profileCounts = { pages: 0, noindex: 0, marks: 0 };
if (existsSync(path.join(root, PROFILE))) {
  const profileFile = path.join(root, PROFILE);
  let negocio = null;
  try {
    negocio = JSON.parse(readFileSync(profileFile, "utf8"));
  } catch (e) {
    fail(profileFile, `does not parse (${e.message})`);
  }
  const isObj = (v) => Boolean(v) && typeof v === "object" && !Array.isArray(v);
  if (negocio) {
    if (typeof negocio.versao !== "number") fail(profileFile, "versao is missing or not a number");
    if (!isObj(negocio.identidade) || typeof negocio.identidade.nome !== "string") fail(profileFile, "identidade.nome is missing");
    if (!isObj(negocio.contactos)) fail(profileFile, "contactos is missing");
    const st = negocio.negocio?.schemaType;
    const okType = (t) => typeof t === "string" && /^[A-Z][A-Za-z]+$/.test(t);
    if (st !== undefined && !(okType(st) || (Array.isArray(st) && st.length > 0 && st.every(okType)))) fail(profileFile, `negocio.schemaType ${JSON.stringify(st)} is not a schema.org type or a list of them`);
  }
  // The CMS writes negocio.json from its "O meu negócio" page; a form save from .pages.yml
  // would drop every key it has no field for.
  for (const name of [".pages.yml", ".pages.yaml"]) {
    const config = path.join(root, name);
    if (existsSync(config) && /negocio\.json/.test(readFileSync(config, "utf8"))) fail(config, `lists ${PROFILE}; the profile is edited in "O meu negócio" only (contract 2c)`);
  }
  // The types that make a JSON-LD block the business's: LocalBusiness, the profile's own
  // type, or properties only a place has (opening hours, coordinates).
  const businessTypes = new Set(["LocalBusiness", ...[negocio?.negocio?.schemaType ?? []].flat()]);
  const isBusiness = (node) => {
    if (!isObj(node)) return false;
    const types = [node["@type"] ?? []].flat();
    return types.some((t) => businessTypes.has(t)) || "openingHoursSpecification" in node || "geo" in node;
  };
  const expectedName = typeof negocio?.identidade?.nome === "string" ? negocio.identidade.nome.trim() : "";
  for (const file of htmlFiles(live)) {
    const html = readFileSync(file, "utf8");
    if (/<meta\s+http-equiv\s*=\s*"refresh"/i.test(html)) continue; // a redirect page
    // A page kept out of search (robots noindex: a thank-you page, a 404) need not carry
    // the business's JSON-LD; it is still checked when it has some.
    const robots = [...html.matchAll(/<meta\b[^>]*>/gi)].map((m) => m[0]).find((t) => /^(robots|googlebot)$/i.test(attr(t, "name") ?? ""));
    const noindex = robots && /\bnoindex\b|\bnone\b/i.test(attr(robots, "content") ?? "");
    profileCounts.pages++;
    // A data-cms-profile mark in the live build is already reported by check 1 (data-cms*).
    const found = [];
    for (const m of html.matchAll(/<script\b[^>]*\btype\s*=\s*"application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
      let data;
      try {
        data = JSON.parse(m[1]);
      } catch {
        fail(file, "a JSON-LD block does not parse");
        continue;
      }
      const nodes = [data].flat().flatMap((d) => (isObj(d) && Array.isArray(d["@graph"]) ? d["@graph"] : [d]));
      found.push(...nodes.filter(isBusiness));
    }
    if (noindex && found.length === 0) profileCounts.noindex++;
    else if (found.length !== 1) fail(file, `carries ${found.length} LocalBusiness JSON-LD blocks; exactly one is wanted (JsonLd.astro, and no hand-written one)`);
    else if (expectedName && found[0].name !== expectedName) fail(file, `the LocalBusiness JSON-LD name ${JSON.stringify(found[0].name)} is not identidade.nome ${JSON.stringify(expectedName)}`);
  }
  const PROFILE_KEYS = new Set(["versao", "negocio", "identidade", "contactos", "moradas", "areas", "horarios", "fechos", "redes", "objetivo", "pagamentos", "marca", "servicos", "legal", "respostas"]);
  for (const file of htmlFiles(preview)) {
    const html = readFileSync(file, "utf8");
    for (const m of html.matchAll(/\sdata-cms-profile\s*=\s*"([^"]*)"/g)) {
      profileCounts.marks++;
      const key = decode(m[1]).split(".")[0];
      if (!PROFILE_KEYS.has(key)) fail(file, `data-cms-profile "${decode(m[1])}" is not a path in the business profile`);
    }
  }
}

console.log(`Checked: ${counts.text} text, ${counts.image} image, ${counts.alt} alt, ${counts.list} lists, ${counts.buttons} button groups, ${counts.appearance} appearance values, ${counts.sections} section lists.`);
if (existsSync(path.join(root, PROFILE))) console.log(`Business profile: ${profileCounts.pages} pages checked for exactly one LocalBusiness JSON-LD${profileCounts.noindex ? ` (${profileCounts.noindex} noindex without one, allowed)` : ""}, ${profileCounts.marks} profile marks in the preview.`);
if (failures.length) {
  console.log(`\n${failures.length} problem(s):`);
  for (const f of failures.slice(0, 50)) console.log(`  - ${f}`);
  if (failures.length > 50) console.log(`  … and ${failures.length - 50} more`);
  process.exit(1);
}
console.log("OK: the site meets the CMS contract's checks.");
