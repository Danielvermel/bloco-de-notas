/**
 * Bloco de Notas content in the shape the kit's designs read (src/components/sections and
 * src/components/page, copied from the Teialoom site kit by its sync-designs script).
 *
 * The kit's services section lists its services in the section (`servicos`); this site's
 * are the services collection (src/content/servicos, one page each), so the kit's designs
 * get them from there. They are edited in Serviços, so a preview build leaves those cards
 * untagged (untagServices) and every tag on the page still points at a value in its file.
 */
import { services } from "../../data/site.js";

const SERVICES = services.map((s) => ({ titulo: s.title, texto: s.text, preco: "", urgente: false }));

const fromCollection = (s) => s && s.tipo === "servicos" && !Array.isArray(s.servicos);

/** The page's section list with each services section's cards filled from the collection. */
export const kitSections = (seccoes) => (Array.isArray(seccoes) ? seccoes : []).map((s) => (fromCollection(s) ? { ...s, servicos: SERVICES } : s));

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\-]/g, "\\$&");

/** A preview build's HTML with the services sections' card tags removed (headings keep theirs). */
export const untagServices = (html, seccoes) => {
  let out = String(html);
  for (const s of (Array.isArray(seccoes) ? seccoes : []).filter(fromCollection)) {
    const marker = `data-cms-section="${s.id}"`;
    const cardTag = new RegExp(`\\sdata-cms(?:-list|-img|-alt)?="[^"]*#seccoes\\.@${escape(s.id)}\\.(?:servicos|rotuloPreco|rotuloUrgente)(?:[.][^"]*)?"`, "g");
    let from = 0;
    for (;;) {
      const at = out.indexOf(marker, from);
      if (at < 0) break;
      const start = out.lastIndexOf("<", at);
      const end = out.indexOf("</section>", at);
      if (start < 0 || end < 0) break;
      const part = out.slice(start, end).replace(cardTag, "").replace(/\sdata-cms-item="[^"]*"/g, "");
      out = out.slice(0, start) + part + out.slice(end);
      from = start + part.length;
    }
  }
  return out;
};
