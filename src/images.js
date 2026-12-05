/**
 * Teialoom site kit: smaller copies of the blog's photos, made at build.
 *
 * Photos the client uploads in the CMS land in public/img as they are (a phone photo can be
 * 4000 px wide). For the blog's covers and the photos inside an article, a live build writes
 * WebP copies 480, 960 and 1600 px wide (never wider than the photo) and the page lists them
 * in `srcset`, so a phone downloads the small one. The original file stays where it was and
 * is still the `src`, so nothing breaks when a copy cannot be made.
 *
 * - `teiaImages()` (astro.config.mjs `integrations`) turns it on for `astro build` without
 *   CMS_PREVIEW (a preview build and `astro dev` use the photos as they are), and copies the
 *   copies made by this build into dist/_img/.
 * - `responsiveImage(src)` -> { src, srcset?, sizes?, width?, height?, large } for one
 *   site-relative photo ("/img/blog/x.jpg"). Used by the pages and by src/safe-markdown.js.
 * Needs sharp (installed with Astro). Without it, every photo is used as it is.
 */
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, utimesSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const WIDTHS = [480, 960, 1600];
const RASTER = /\.(jpe?g|png|webp|avif)$/i;
const OUT = "_img";
const cacheDir = () => path.join(process.cwd(), "node_modules", ".cache", "teia-img");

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

const memo = new Map();

export async function responsiveImage(src, { sizes = "100vw" } = {}) {
  const plain = { src, large: src };
  if (process.env.TEIA_IMAGES !== "1" || typeof src !== "string" || !src.startsWith("/") || src.startsWith("//") || !RASTER.test(src)) return plain;
  const key = `${src}|${sizes}`;
  if (!memo.has(key)) memo.set(key, make(src, sizes).catch(() => plain));
  return memo.get(key);
}

async function make(src, sizes) {
  const plain = { src, large: src };
  let file;
  try {
    file = path.join(process.cwd(), "public", decodeURI(src.split(/[?#]/)[0]));
  } catch {
    return plain;
  }
  if (!existsSync(file)) return plain;
  const sharp = await loadSharp();
  if (!sharp) return plain;
  const bytes = readFileSync(file);
  const meta = await sharp(bytes).metadata();
  const width = meta.autoOrient?.width ?? meta.width;
  const height = meta.autoOrient?.height ?? meta.height;
  if (!width || !height) return plain;
  const widths = WIDTHS.filter((w) => w < width);
  if (!widths.length) return { src, width, height, large: src };
  const hash = createHash("sha1").update(bytes).digest("hex").slice(0, 10);
  const base = path.basename(file).replace(/\.[^.]+$/, "").replace(/[^\w-]+/g, "-").slice(0, 60);
  mkdirSync(cacheDir(), { recursive: true });
  const now = new Date();
  const made = [];
  for (const w of widths) {
    const name = `${base}-${hash}-${w}.webp`;
    const target = path.join(cacheDir(), name);
    if (existsSync(target)) utimesSync(target, now, now); // used by this build: copied at the end
    else await sharp(bytes).rotate().resize({ width: w }).webp({ quality: 78, effort: 4 }).toFile(target);
    made.push({ w, url: `/${OUT}/${name}` });
  }
  const srcset = [...made.map((m) => `${m.url} ${m.w}w`), `${src} ${width}w`].join(", ");
  return { src, srcset, sizes, width, height, large: made[made.length - 1].url };
}

/** The Astro integration: on for live builds, and copies this build's copies into dist/_img/. */
export function teiaImages() {
  let started = 0;
  return {
    name: "teia-images",
    hooks: {
      "astro:config:setup": ({ command }) => {
        if (command === "build" && process.env.CMS_PREVIEW !== "1") process.env.TEIA_IMAGES = "1";
      },
      "astro:build:start": () => {
        started = Date.now() - 1000;
      },
      "astro:build:done": ({ dir }) => {
        if (process.env.TEIA_IMAGES !== "1" || !existsSync(cacheDir())) return;
        const out = path.join(fileURLToPath(dir), OUT);
        let copied = 0;
        for (const name of readdirSync(cacheDir())) {
          const from = path.join(cacheDir(), name);
          if (statSync(from).mtimeMs < started) continue;
          mkdirSync(out, { recursive: true });
          copyFileSync(from, path.join(out, name));
          copied++;
        }
        if (copied) console.log(`[teia-images] ${copied} smaller photo copies in /${OUT}/`);
      },
    },
  };
}
