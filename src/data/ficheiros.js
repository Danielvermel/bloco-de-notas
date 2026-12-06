/**
 * Teialoom site kit: "Ficheiros para descarregar" (section kind `ficheiros`; gap check G5).
 * The rules for the files a client puts on the site (a menu, a price list, a brochure): where
 * they live, which types and how big, what a safe file name is, and how a file is recognised
 * by its first bytes. Plain JS with no imports, used by the kit (blocks.js, Ficheiros.astro)
 * and by the CMS (lib/ficheiros/rules.ts, the upload route and Publish), so both agree.
 *
 * A file is uploaded in the CMS, kept in the draft and written by Publish to
 * public/ficheiros/<name>; the section stores its address, "/ficheiros/<name>".
 */

export const DOWNLOAD_DIR = "public/ficheiros";
export const DOWNLOAD_URL = "/ficheiros";
// 10 MB: enough for a menu or a brochure; a bigger file is slow on a phone.
export const DOWNLOAD_MAX_BYTES = 10 * 1024 * 1024;
export const DOWNLOAD_NAME_MAX = 80;

// The types a client may upload. `icon` picks the glyph the section draws; `nome` is what the
// visitor reads next to the size.
export const DOWNLOAD_TYPES = [
  { ext: "pdf", nome: "PDF", icon: "pdf", mime: "application/pdf" },
  { ext: "docx", nome: "Word", icon: "doc", mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" },
  { ext: "xlsx", nome: "Excel", icon: "sheet", mime: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" },
  { ext: "zip", nome: "ZIP", icon: "zip", mime: "application/zip" },
  { ext: "jpg", nome: "JPG", icon: "image", mime: "image/jpeg" },
  { ext: "jpeg", nome: "JPG", icon: "image", mime: "image/jpeg" },
  { ext: "png", nome: "PNG", icon: "image", mime: "image/png" },
  { ext: "webp", nome: "WebP", icon: "image", mime: "image/webp" },
];
export const DOWNLOAD_EXTENSIONS = DOWNLOAD_TYPES.map((t) => t.ext);

const str = (v) => (typeof v === "string" ? v : "");
const extOf = (name) => {
  const m = str(name).toLowerCase().match(/\.([a-z0-9]+)$/);
  return m ? m[1] : "";
};

/** The type of a file name or address ("/ficheiros/ementa.pdf"), or null. */
export const downloadTypeOf = (name) => DOWNLOAD_TYPES.find((t) => t.ext === extOf(name)) || null;

// A file name: lower-case letters, digits and hyphens, then one allowed extension.
const NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*\.[a-z0-9]+$/;

/** Is this the name of a file in the folder (no folders, no dots, an allowed type)? */
export const isDownloadName = (name) => {
  const n = str(name);
  return n.length <= DOWNLOAD_NAME_MAX && NAME.test(n) && Boolean(downloadTypeOf(n));
};

/**
 * Why an address cannot be a section's file: "" when it is fine (or empty), else a short code:
 *   "folder"  not under /ficheiros/        "type"  not an allowed type
 *   "name"    not a safe file name
 */
export const downloadPathProblem = (value) => {
  const v = str(value).trim();
  if (!v) return "";
  if (!v.startsWith(`${DOWNLOAD_URL}/`)) return "folder";
  const name = v.slice(DOWNLOAD_URL.length + 1);
  if (!downloadTypeOf(name)) return "type";
  if (!isDownloadName(name)) return "name";
  return "";
};

/** The repository path of an address: "/ficheiros/a.pdf" -> "public/ficheiros/a.pdf"; null if not one. */
export const downloadRepoPath = (url) => (downloadPathProblem(url) === "" && str(url).trim() ? `${DOWNLOAD_DIR}/${str(url).trim().slice(DOWNLOAD_URL.length + 1)}` : null);

/** The address of a repository path: "public/ficheiros/a.pdf" -> "/ficheiros/a.pdf"; null if not one. */
export const downloadUrlOf = (repoPath) => {
  const p = str(repoPath);
  if (!p.startsWith(`${DOWNLOAD_DIR}/`)) return null;
  const name = p.slice(DOWNLOAD_DIR.length + 1);
  return isDownloadName(name) ? `${DOWNLOAD_URL}/${name}` : null;
};

/**
 * A safe file name from the one the client's computer gave: accents dropped, lower case,
 * anything else a hyphen, at most DOWNLOAD_NAME_MAX characters with the extension, which
 * is the type's (jpeg -> jpg). `suffix` (a few characters of the file's hash) keeps two
 * different files of the same name apart. "" when the type is not allowed.
 */
export const safeDownloadName = (original, suffix = "") => {
  const type = downloadTypeOf(original);
  if (!type) return "";
  const ext = type.ext === "jpeg" ? "jpg" : type.ext;
  const base = str(original)
    .replace(/\.[^.]*$/, "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const tail = str(suffix).toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 12);
  const room = DOWNLOAD_NAME_MAX - ext.length - 1 - (tail ? tail.length + 1 : 0);
  const head = (base || "ficheiro").slice(0, Math.max(1, room)).replace(/-+$/, "") || "ficheiro";
  return `${head}${tail ? `-${tail}` : ""}.${ext}`;
};

/**
 * The type a file's first bytes say it is ("pdf", "zip", "jpg", "png", "webp"), or null.
 * DOCX and XLSX are ZIP files: they read as "zip" and are told apart by their extension.
 */
export const sniffDownload = (bytes) => {
  const b = bytes && typeof bytes.length === "number" ? bytes : [];
  const at = (i) => (i < b.length ? b[i] : -1);
  const ascii = (i, s) => [...s].every((c, j) => at(i + j) === c.charCodeAt(0));
  if (ascii(0, "%PDF-")) return "pdf";
  if (at(0) === 0x50 && at(1) === 0x4b && (at(2) === 0x03 || at(2) === 0x05) && (at(3) === 0x04 || at(3) === 0x06)) return "zip";
  if (at(0) === 0xff && at(1) === 0xd8 && at(2) === 0xff) return "jpg";
  if (at(0) === 0x89 && ascii(1, "PNG\r\n\u001a\n")) return "png";
  if (ascii(0, "RIFF") && ascii(8, "WEBP")) return "webp";
  return null;
};

/** Why these bytes cannot be uploaded as this file name: "" when fine, else a code ("type", "content", "size", "empty"). */
export const downloadBytesProblem = (name, bytes, max = DOWNLOAD_MAX_BYTES) => {
  const type = downloadTypeOf(name);
  if (!type) return "type";
  const size = bytes && typeof bytes.length === "number" ? bytes.length : 0;
  if (!size) return "empty";
  if (size > max) return "size";
  const sniffed = sniffDownload(bytes);
  const expected = type.ext === "jpeg" ? "jpg" : type.ext === "docx" || type.ext === "xlsx" ? "zip" : type.ext;
  return sniffed === expected ? "" : "content";
};

/** A size as a visitor reads it, in Portuguese: "820 KB", "1,4 MB". "" for nothing. */
export const formatSize = (bytes) => {
  const n = Number(bytes);
  if (!Number.isFinite(n) || n <= 0) return "";
  if (n < 1024 * 1024) return `${Math.max(1, Math.round(n / 1024))} KB`;
  const mb = n / (1024 * 1024);
  return `${(mb < 10 ? mb.toFixed(1) : String(Math.round(mb))).replace(".", ",")} MB`;
};

/** How a file opens: PDFs and photos in a new tab (the browser shows them); the rest download. */
export const opensInTab = (name) => {
  const t = downloadTypeOf(name);
  return Boolean(t && (t.icon === "pdf" || t.icon === "image"));
};
