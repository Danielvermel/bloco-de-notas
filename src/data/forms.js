/**
 * Teialoom site kit: where the site's forms send what visitors write (the quote form of
 * the section library, "Pedido de orçamento").
 *
 * Edit for the site. FORM_ACTION is an https:// or root-relative URL that accepts a
 * multipart/form-data POST: a form service, or, once it exists, the CMS's leads inbox
 * (ROADMAP Phase 4). The form sends: nome, telefone, email, localidade, servico,
 * mensagem, fotos (files), formulario ("pedido-orcamento"), seccao (the section's
 * anchor) and website (a honeypot: when it is filled, the post is spam). The receiver
 * must validate and drop spam itself; the page's checks only help visitors.
 *
 * Left empty, the form opens the visitor's email program addressed to site.json `email`
 * (mailto:, plain text) and leaves out the photo field, since mailto cannot carry files.
 */
import { formEndpoint } from "./site.js";

// Bloco de Notas: the same Formspree form as the Contactos section's form (site.js
// formEndpoint), so every request reaches the same inbox; `formulario` and `seccao` tell
// them apart.
export const FORM_ACTION = formEndpoint;

// The privacy policy the kit's designs link to from their footer and the quote form.
export const PRIVACY_URL = "/privacidade";

// The email subject when a form falls back to the visitor's email program (no FORM_ACTION).
export const MAIL_SUBJECT = "Pedido de informações";

// Optional Cloudflare Turnstile site key for the "Formulário" sections (SITE-CONTRACT,
// Forms). Empty: nothing is added.
export const TURNSTILE_SITE_KEY = "";
