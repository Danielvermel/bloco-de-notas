/**
 * Teialoom site kit: the automatic share images, drawn at build (gap check G10; the layout
 * and rules are src/data/share-card.js, SITE-CONTRACT 2b).
 *
 * - `shareCardFor({ title, siteName, site, aparencia, logo })` (BaseLayout.astro) draws the
 *   page's 1200 × 630 PNG card with sharp (installed with Astro) into
 *   node_modules/.cache/teia-partilha/<hash>.png and returns { url: "/_partilha/<hash>.png",
 *   alt, width, height }; the same card is drawn once and kept between builds.
 * - `teiaShareCards()` (astro.config.mjs `integrations`) turns it on for `astro build` (live
 *   and preview builds alike) and copies this build's cards into dist/_partilha/.
 *
 * The words are set by Pango (sharp's text input) in the heading font when the build
 * machine has it installed, else its sans-serif. When a card cannot be drawn (`astro dev`,
 * no sharp, or a machine that cannot draw text at all: no fonts), `shareCardFor` returns
 * null and the page shares the site's default image instead (home.json seo.image, else the
 * kit's photo), as before G10.
 */
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, utimesSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { cardAlt, cardBackgroundSvg, cardInput, cardTitleSize, SHARE_CARD } from "./data/share-card.js";

const cacheDir = () => path.join(process.cwd(), "node_modules", ".cache", "teia-partilha");

let sharpModule;
const loadSharp = async () => {
  if (sharpModule === undefined) {
    try {
      sharpModule = (await import("sharp")).default;
    } catch {
      sharpModule = null;
    }
  }
  return sharpModule;
};

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Words as a transparent PNG: Pango markup in `color`, `family` at `size` px, wrapped at
// `width`. Returns { data, info } or null.
const words = async (sharp, { text, family, size, color, width, bold = true, align = "left", spacing = 0 }) => {
  if (!text) return null;
  const font = `${family}, Helvetica, Arial, DejaVu Sans, sans-serif ${bold ? "Bold " : ""}${size}`;
  try {
    return await sharp({ text: { text: `<span foreground="${color}">${esc(text)}</span>`, font, width, align, rgba: true, dpi: 72, spacing, wrap: "word" } })
      .png().toBuffer({ resolveWithObject: true });
  } catch {
    return null;
  }
};

// Can this machine draw text at all? (A build container without any font draws nothing.)
let textProbe;
const canDrawText = (sharp) => {
  if (!textProbe) {
    textProbe = (async () => {
      const out = await words(sharp, { text: "Ag", family: "sans-serif", size: 40, color: "#000000", width: 200 });
      if (!out || !out.info.width || !out.info.height) return false;
      const stats = await sharp(out.data).stats();
      return (stats.channels[3]?.max ?? 0) > 0;
    })().catch(() => false);
  }
  return textProbe;
};

const logoPng = async (sharp, logo) => {
  if (!logo) return null;
  const file = path.join(process.cwd(), "public", logo.replace(/^\/+/, ""));
  if (!existsSync(file)) return null;
  try {
    return await sharp(readFileSync(file), { density: 300 })
      .resize({ width: SHARE_CARD.logo.maxWidth, height: SHARE_CARD.logo.maxHeight, fit: "inside", withoutEnlargement: false })
      .png().toBuffer({ resolveWithObject: true });
  } catch {
    return null;
  }
};

/** Draws the card for `input` (src/data/share-card.js cardInput) and returns the PNG bytes. */
export async function drawShareCard(sharp, input) {
  const { width: W, pad, logo: L, title: T, band } = SHARE_CARD;
  const inner = W - pad * 2;
  const layers = [];
  const logo = await logoPng(sharp, input.logo);
  if (logo) layers.push({ input: logo.data, left: pad, top: L.top + Math.round((L.maxHeight - logo.info.height) / 2) });
  // The title: tried at its size, then smaller until it fits in three lines' height.
  let size = cardTitleSize(input.title);
  let title = null;
  while (input.title) {
    title = await words(sharp, { text: input.title, family: input.font, size, color: input.colors.titulos, width: inner, spacing: Math.round(size * (T.lineHeight - 1)) });
    if (!title || title.info.height <= T.maxHeight || size <= 36) break;
    size -= 6;
  }
  if (title) {
    const img = title.info.height > T.maxHeight ? await sharp(title.data).extract({ left: 0, top: 0, width: title.info.width, height: T.maxHeight }).png().toBuffer() : title.data;
    layers.push({ input: img, left: pad, top: T.top });
  }
  // The band: the name on the left, the address on the right.
  const host = await words(sharp, { text: input.host, family: "sans-serif", size: band.hostSize, color: input.colors.sobrePrincipal, width: Math.round(inner * 0.45), bold: false });
  const hostWidth = host ? host.info.width : 0;
  const name = await words(sharp, { text: input.name, family: input.font, size: band.nameSize, color: input.colors.sobrePrincipal, width: inner - hostWidth - (host ? 40 : 0) });
  for (const [w, left] of [[name, pad], [host, host ? W - pad - hostWidth : 0]]) {
    if (!w) continue;
    const h = Math.min(w.info.height, band.height - 20);
    const img = h < w.info.height ? await sharp(w.data).extract({ left: 0, top: 0, width: w.info.width, height: h }).png().toBuffer() : w.data;
    layers.push({ input: img, left, top: band.top + Math.round((band.height - h) / 2) });
  }
  return sharp(Buffer.from(cardBackgroundSvg(input))).composite(layers).png({ compressionLevel: 9 }).toBuffer();
}

/**
 * The page's automatic share card: { url, alt, width, height }, or null when this build
 * makes none (see the top of the file).
 */
export async function shareCardFor(options) {
  if (process.env.TEIA_SHARE_CARDS !== "1") return null;
  const sharp = await loadSharp();
  if (!sharp || !(await canDrawText(sharp))) return null;
  const input = cardInput(options);
  const hash = createHash("sha256").update(JSON.stringify(input)).update(input.logo ? String(statSafe(input.logo)) : "").digest("hex").slice(0, 16);
  const name = `${hash}.png`;
  const target = path.join(cacheDir(), name);
  try {
    if (existsSync(target)) {
      const now = new Date();
      utimesSync(target, now, now);
    } else {
      mkdirSync(cacheDir(), { recursive: true });
      writeFileSync(target, await drawShareCard(sharp, input));
    }
  } catch (error) {
    console.warn(`[teia-partilha] could not draw the share card for "${input.title || input.name}": ${error?.message || error}`);
    return null;
  }
  return { url: `/${SHARE_CARD.dir}/${name}`, alt: cardAlt(input), width: SHARE_CARD.width, height: SHARE_CARD.height };
}

// The logo's size and date, so a new logo file under the same name makes a new card.
const statSafe = (logo) => {
  try {
    const s = statSync(path.join(process.cwd(), "public", logo.replace(/^\/+/, "")));
    return `${s.size}:${s.mtimeMs}`;
  } catch {
    return "";
  }
};

/** The Astro integration: on for `astro build`, and copies this build's cards into dist/_partilha/. */
export function teiaShareCards() {
  let started = 0;
  return {
    name: "teia-share-cards",
    hooks: {
      "astro:config:setup": ({ command }) => {
        if (command === "build") process.env.TEIA_SHARE_CARDS = "1";
      },
      "astro:build:start": () => {
        started = Date.now() - 1000;
      },
      "astro:build:done": ({ dir }) => {
        if (process.env.TEIA_SHARE_CARDS !== "1" || !existsSync(cacheDir())) return;
        const out = path.join(fileURLToPath(dir), SHARE_CARD.dir);
        let copied = 0;
        for (const name of readdirSync(cacheDir())) {
          const from = path.join(cacheDir(), name);
          if (statSync(from).mtimeMs < started) continue;
          mkdirSync(out, { recursive: true });
          copyFileSync(from, path.join(out, name));
          copied++;
        }
        if (copied) console.log(`[teia-partilha] ${copied} share images in /${SHARE_CARD.dir}/`);
      },
    },
  };
}
