/**
 * Small line icons for what a stay offers (Pousada's layouts: the hero's stay bar and the
 * room cards). Nothing here is a field of its own: an icon is picked from words already in
 * the text (a room that mentions "pátio" gets the courtyard icon, a chip that says
 * "Check-in 15h00" the key), so what a card shows never says more than its text.
 *
 * Pure, no imports. Each icon is the inner markup of a 24×24 stroked SVG.
 */

const P = (d) => `<path d="${d}"/>`;

export const ICONS = {
  chave: P("M14.5 9.5a4 4 0 1 0-3.9 3.1L4 19.2V21h3v-2h2v-2h2l1.6-1.6") + `<circle cx="15.5" cy="8.5" r="1"/>`,
  sair: P("M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10"),
  pessoas: `<circle cx="9" cy="8" r="3.2"/>` + P("M3.5 20c.6-3.5 2.8-5.5 5.5-5.5s4.9 2 5.5 5.5") + `<circle cx="17" cy="9" r="2.4"/>` + P("M16 14.6c2.4-.2 4 1.5 4.6 4.4"),
  lua: P("M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"),
  cama: P("M3 18v-7h18v7M3 15h18M3 18v2M21 18v2M6 11V7.5A1.5 1.5 0 0 1 7.5 6h9A1.5 1.5 0 0 1 18 7.5V11M8 11V9.5h3V11M13 11V9.5h3V11"),
  cafe: P("M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9zM16 10.5h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5c-.6.8-.6 1.7 0 2.5M12 3.5c-.6.8-.6 1.7 0 2.5"),
  ar: P("M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7"),
  wifi: P("M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.7 16a5 5 0 0 1 6.6 0") + `<circle cx="12" cy="19.3" r=".9"/>`,
  banho: P("M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-2zM6 12V5.5A2 2 0 0 1 9.5 4.3M7 19l-1 2M17 19l1 2"),
  cozinha: P("M7 3v7M5 3v4a2 2 0 0 0 4 0V3M7 10v11M16 21V3c-2 1-3 3.5-3 7h3"),
  varanda: P("M4 21V11M20 21V11M3 11h18M8 11v10M12 11v10M16 11v10M3 21h18M6 11V6a6 6 0 0 1 12 0v5"),
  arvore: `<circle cx="12" cy="9" r="5.5"/>` + P("M12 14.5V21M9 21h6M12 17l2.5-2"),
  piscina: P("M3 17c1.5 0 1.5 1 3 1s1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1M8 14V5a2 2 0 0 1 4 0M16 14V5a2 2 0 0 0-2-2M8 8h8M8 11h8"),
  vista: P("M2 18l6-8 4 5 3-4 7 7z") + `<circle cx="17" cy="6" r="2"/>`,
  carro: P("M4 16v-4l2-5h12l2 5v4M4 16h16v3h-3v-3M7 16v3H4v-3M4 12h16") + `<circle cx="8" cy="14" r=".6"/><circle cx="16" cy="14" r=".6"/>`,
  sol: `<circle cx="12" cy="12" r="4"/>` + P("M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"),
  vinho: P("M8 3h8l-.5 5a3.5 3.5 0 0 1-7 0L8 3zM12 11.5V20M8.5 20.5h7M8.3 6h7.4"),
  ponto: `<circle cx="12" cy="12" r="3"/>`,
};

// Words that name each icon, tried in order (lower case, accents kept and dropped).
const WORDS = [
  ["chave", ["check-in", "check in", "chegada", "entrada"]],
  ["sair", ["check-out", "check out", "saída", "saida", "partida"]],
  ["pessoas", ["hóspede", "hospede", "pessoas", "convidados", "lugares", "até quatro", "família", "familia"]],
  ["lua", ["noite", "estadia"]],
  ["cafe", ["pequeno-almoço", "pequeno almoço", "pequeno-almoco", "café", "breakfast"]],
  ["ar", ["ar condicionado", "ar-condicionado", "climatiza", "aquecimento", "lareira"]],
  ["wifi", ["wi-fi", "wifi", "internet"]],
  ["cozinha", ["kitchenette", "cozinha"]],
  ["banho", ["casa de banho", "banheira", "duche"]],
  ["varanda", ["varanda", "terraço", "terraco", "açoteia", "acoteia"]],
  ["arvore", ["pátio", "patio", "jardim", "laranjeira", "pomar", "horta"]],
  ["piscina", ["piscina"]],
  ["vista", ["vista", "serra", "ria", "rio", "mar"]],
  ["vinho", ["vinho", "vinha", "adega", "prova"]],
  ["carro", ["estacionamento", "garagem", "parque"]],
  ["sol", ["luz da manhã", "soalheir", "luminos", "sol"]],
  ["cama", ["cama", "suíte", "suite", "quarto"]],
];

// Short labels for the room cards' icon row.
const LABELS = {
  chave: "Check-in", sair: "Check-out", pessoas: "Hóspedes", lua: "Estadia", cafe: "Pequeno-almoço",
  ar: "Ar condicionado", wifi: "Wi-Fi", cozinha: "Cozinha", banho: "Casa de banho", varanda: "Varanda ou terraço",
  arvore: "Pátio ou jardim", piscina: "Piscina", vista: "Vista", vinho: "Vinho", carro: "Estacionamento",
  sol: "Luz natural", cama: "Cama", ponto: "",
};

const norm = (t) => String(t || "").toLowerCase();
const has = (text, word) => {
  // Whole words for the short ones ("rio", "mar", "sol"), anywhere for the rest.
  if (word.length > 4) return text.includes(word);
  return new RegExp(`(^|[^a-zà-ú])${word}([^a-zà-ú]|$)`).test(text);
};

/** The one icon that best fits a short text (a hero chip), or "ponto". */
export const iconFor = (text) => {
  const t = norm(text);
  for (const [icon, words] of WORDS) if (words.some((w) => has(t, w))) return icon;
  return "ponto";
};

/**
 * Up to `max` icons that longer texts mention, each { icon, label }: the texts in order
 * (a room's description first, then the section's introduction, which speaks for every
 * room), no icon twice.
 */
export const amenitiesIn = (texts, max = 5) => {
  const found = [];
  for (const text of [].concat(texts)) {
    const t = norm(text);
    for (const [icon, words] of WORDS) {
      if (found.length >= max) return found;
      if (["chave", "sair", "lua", "cama", "pessoas"].includes(icon) || found.some((f) => f.icon === icon)) continue;
      if (words.some((w) => has(t, w))) found.push({ icon, label: LABELS[icon] });
    }
  }
  return found;
};

/** A full inline SVG for an icon id. */
export const iconSvg = (icon, cls = "") =>
  `<svg class="${cls}" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${ICONS[icon] ?? ICONS.ponto}</svg>`;
