/**
 * Teialoom site kit: redirects (Wix-class F3, SITE-CONTRACT 6e). The client's old addresses
 * and renamed pages, in src/content/redirecionamentos.json:
 *
 *   { "regras": [ { "de": "/antigo", "para": "/novo" }, { "de": "/loja", "para": "https://…" } ] }
 *
 * A live build turns them into
 *   - dist/_redirects, one "de para 301" line each (Cloudflare Pages and Netlify read it);
 *   - a small page at each old address that sends the visitor on (meta refresh, a link and
 *     rel=canonical), for hosts that do not read _redirects or let a file win over it.
 * src/redirects.js does the writing; this file is pure, so the CMS's tests read it.
 *
 * Rules that cannot work are left out with a warning in the build log, never a failure: a
 * bad address, a rule from an address a page of the site uses (it would hide the page), a
 * loop, or a second rule for the same address.
 */

export const REDIRECTS_FILE = "src/content/redirecionamentos.json";
export const MAX_RULES = 200;
const PATH_RE = /^\/[A-Za-z0-9._~\-/%]*$/;
const MAX_LEN = 200;

/** "/antigo/" -> "/antigo", "/" stays "/". Not a site path: null. */
export const cleanPath = (value) => {
  if (typeof value !== "string") return null;
  const v = value.trim();
  if (!v.startsWith("/") || v.length > MAX_LEN || v.includes("//") || !PATH_RE.test(v)) return null;
  if (v.split("/").some((s) => s === "." || s === "..")) return null;
  return v.length > 1 ? v.replace(/\/+$/, "") : v;
};

/** A destination: a site path (with an optional #anchor) or an https:// address. Else null. */
export const cleanTarget = (value) => {
  if (typeof value !== "string") return null;
  const v = value.trim();
  if (/^https:\/\/[^\s"'<>\\]+$/i.test(v) && v.length <= 500) return v;
  const [p, hash, ...rest] = v.split("#");
  if (rest.length) return null;
  const path = cleanPath(p);
  if (!path) return null;
  if (hash !== undefined && !/^[a-z][a-z0-9-]*$/.test(hash)) return null;
  return hash !== undefined ? `${path}#${hash}` : path;
};

/** Why a rule cannot be used (a short English line), or null. */
export const ruleProblem = (rule) => {
  if (!rule || typeof rule !== "object") return "not a rule";
  const de = cleanPath(rule.de);
  if (!de || de === "/") return `bad old address ${JSON.stringify(rule.de)}`;
  const para = cleanTarget(rule.para);
  if (!para) return `bad destination ${JSON.stringify(rule.para)}`;
  if (para.split("#")[0] === de) return `${de} points at itself`;
  return null;
};

/**
 * The rules a build uses: [{ de, para }], cleaned. `livePaths` are the site's own pages
 * ("/", "/blog", "/sobre-nos"…): a rule from one of them is left out.
 */
export const usableRules = (data, livePaths = []) => {
  const raw = data && Array.isArray(data.regras) ? data.regras : [];
  const live = new Set(livePaths.map((p) => cleanPath(p) ?? p));
  const rules = [];
  const problems = [];
  const seen = new Set();
  raw.slice(0, MAX_RULES).forEach((rule, i) => {
    const problem = ruleProblem(rule);
    if (problem) return problems.push(`regras.${i}: ${problem}`);
    const de = cleanPath(rule.de);
    const para = cleanTarget(rule.para);
    if (live.has(de)) return problems.push(`regras.${i}: ${de} is a page of the site; the rule would hide it`);
    if (seen.has(de)) return problems.push(`regras.${i}: a second rule for ${de}`);
    seen.add(de);
    rules.push({ de, para });
  });
  if (raw.length > MAX_RULES) problems.push(`regras: only the first ${MAX_RULES} rules are used`);
  // A chain that comes back to where it started would bounce forever: drop its rules.
  const to = new Map(rules.map((r) => [r.de, r.para.split("#")[0]]));
  const looping = new Set();
  for (const start of to.keys()) {
    const visited = new Set([start]);
    let at = to.get(start);
    while (at && to.has(at)) {
      if (visited.has(at)) {
        looping.add(start);
        break;
      }
      visited.add(at);
      at = to.get(at);
    }
  }
  for (const de of looping) problems.push(`regras: ${de} is part of a loop`);
  return { rules: rules.filter((r) => !looping.has(r.de)), problems };
};

/** The _redirects file: one "de para 301" line per rule. */
export const redirectsText = (rules) => rules.map((r) => `${r.de} ${r.para} 301`).join("\n") + (rules.length ? "\n" : "");

/** The dist file that answers an old address in a build.format "file" site, or null (/x.php). */
export const fallbackFileFor = (de) => {
  const p = cleanPath(de);
  if (!p || p === "/") return null;
  const rel = p.slice(1);
  if (/\.html?$/i.test(rel)) return rel.replace(/\.htm$/i, ".html");
  if (/\.[a-z0-9]{1,5}$/i.test(rel.split("/").pop())) return null;
  return `${rel}.html`;
};

const escapeHtml = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** The page left at an old address: sends the visitor on at once, tells Google where it went. */
export const fallbackHtml = (para, site = "") => {
  const href = para.startsWith("/") ? `${site}${para}` : para;
  const safe = escapeHtml(href);
  return `<!doctype html>
<html lang="pt-PT">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Esta página mudou de endereço</title>
<meta name="robots" content="noindex, follow">
<link rel="canonical" href="${safe}">
<meta http-equiv="refresh" content="0; url=${safe}">
</head>
<body>
<p>Esta página mudou de endereço. <a href="${safe}">Continuar para a nova página</a>.</p>
</body>
</html>
`;
};
