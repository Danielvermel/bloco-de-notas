/**
 * Teialoom F12 (Banco de imagens): this build's photo credits (src/data/credits.js), read
 * once: the credits in src/content/creditos.json whose photo is still under public/. Empty
 * without the file, so a site that never used a free photo has no /creditos page or link.
 */
import { existsSync } from "node:fs";
import path from "node:path";
import { creditsShown, normalizeCredits } from "./credits.js";

const files = import.meta.glob("../content/creditos.json", { eager: true, import: "default" });
const publicDir = path.join(process.cwd(), "public");

export const CREDITS = creditsShown(
  normalizeCredits(Object.values(files)[0]),
  (foto) => existsSync(path.join(publicDir, ...foto.split("/").filter(Boolean))),
);
