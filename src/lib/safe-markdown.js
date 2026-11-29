/**
 * Blog posts are written by the client in Teialoom CMS (Markdown, never MDX), so the
 * Markdown is made safe before it becomes HTML: raw HTML is shown as text (no scripts,
 * iframes or event handlers), and links and images may only use http(s), mailto, tel or
 * site-relative addresses (no javascript: or data: URLs). Today's posts contain none of
 * that, so their pages do not change.
 */
const SAFE = /^(https?:|mailto:|tel:|\/|#|\.\.?\/)/i;
const hasScheme = /^[a-z][a-z0-9+.-]*:/i;
const isSafeUrl = (url) => {
  const u = String(url ?? "").trim();
  return u === "" || SAFE.test(u) || !hasScheme.test(u);
};

export const safeMarkdown = {
  name: "teia-safe-markdown",
  html(node, ctx) {
    ctx.replaceNode(node, { type: "text", value: node.value });
  },
  link(node, ctx) {
    if (!isSafeUrl(node.url)) ctx.setProperty(node, "url", "#");
  },
  image(node, ctx) {
    if (!isSafeUrl(node.url)) ctx.setProperty(node, "url", "");
  },
  definition(node, ctx) {
    if (!isSafeUrl(node.url)) ctx.setProperty(node, "url", "#");
  },
};
