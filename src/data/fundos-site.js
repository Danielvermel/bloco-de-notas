/**
 * Teialoom site kit: the files behind this build's section backgrounds (./fundos.js).
 * A background video must be a file in public/ of at most VIDEO_MAX_BYTES; anything else is
 * drawn as its poster, with a warning in the build log (never a failed build).
 *
 * `FUNDO_VIDEOS` are the videos the CMS offers (#cms-page-sections `fundos.video.files`): the
 * .mp4 and .webm files in public/video/ that are small enough.
 */
import { existsSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { VIDEO_EXT, VIDEO_MAX_BYTES, okUrl } from "./fundos.js";

const PUBLIC = path.join(process.cwd(), "public");
const VIDEO_DIR = "video";

const sizeOf = (url) => {
  if (!okUrl(url)) return null;
  const file = path.join(PUBLIC, decodeURIComponent(url.split(/[?#]/)[0]));
  if (!file.startsWith(PUBLIC + path.sep)) return null;
  try {
    const s = statSync(file);
    return s.isFile() ? s.size : null;
  } catch {
    return null;
  }
};

const warned = new Set();
/** Whether a background video may be drawn (warned once per file when it may not). */
export const videoOk = (url) => {
  const size = sizeOf(url);
  const ok = size !== null && size <= VIDEO_MAX_BYTES && VIDEO_EXT.test(url);
  if (!ok && !warned.has(url)) {
    warned.add(url);
    console.warn(`[fundos] ${url}: ${size === null ? "not a file in public/" : `larger than ${VIDEO_MAX_BYTES / 1048576} MB`}, the poster is shown instead`);
  }
  return ok;
};

const listVideos = () => {
  const dir = path.join(PUBLIC, VIDEO_DIR);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((name) => VIDEO_EXT.test(name))
    .sort()
    .flatMap((name) => {
      const url = `/${VIDEO_DIR}/${name}`;
      const bytes = sizeOf(url);
      return bytes !== null && bytes <= VIDEO_MAX_BYTES && okUrl(url) ? [{ url, nome: name.replace(VIDEO_EXT, ""), bytes }] : [];
    });
};

export const FUNDO_VIDEOS = listVideos();
