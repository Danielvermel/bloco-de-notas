/**
 * Simple line icons for community activities and neighbourhood services (Bairro's notice
 * board, servicos "mural"). Like amenidades.js, nothing here is a field: the icon is picked
 * from words already in a card's title, then its text, so a card about the bread oven gets
 * the loaf and a card about volunteering the raised hand. A card that names nothing known
 * gets a star.
 *
 * Pure, no imports. Each icon is the inner markup of a 24×24 stroked SVG.
 */

const P = (d) => `<path d="${d}"/>`;

export const ICONS = {
  pao: P("M4 13c0-4 3.6-7 8-7s8 3 8 7v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4zM8.5 9.5l1.5 3M12 9l.5 3.5M15.5 9.5L14 12.5"),
  maos: P("M7 11V6.5a1.5 1.5 0 0 1 3 0V11M10 10V5a1.5 1.5 0 0 1 3 0v5M13 10V6a1.5 1.5 0 0 1 3 0v6M16 9.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-.5A6.5 6.5 0 0 1 5 15.5L4 13a1.5 1.5 0 0 1 2.6-1.5L7 12"),
  musica: P("M9 18V5l11-2v13") + `<circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>`,
  casa: P("M3.5 11L12 4l8.5 7M6 9.5V20h12V9.5M12 17.5s-3-1.8-3-3.8a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8c0 2-3 3.8-3 3.8z"),
  caminho: P("M7 20c0-3 3-4 3-7s-3-4-3-7M15 20c0-2 2-3 2-5M16 9c0-1.5-1-2.5-1-4") + `<circle cx="17" cy="12" r=".6"/>`,
  cartao: P("M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5v-11zM13 10h5M13 13.5h4") + `<circle cx="8.5" cy="10.5" r="2"/>` + P("M5.5 16c.5-1.6 1.6-2.5 3-2.5s2.5.9 3 2.5"),
  mao: P("M12 21v-3M8 14V5.5a1.5 1.5 0 0 1 3 0V12M11 11V3.5a1.5 1.5 0 0 1 3 0V11M14 11V5a1.5 1.5 0 0 1 3 0v8a6 6 0 0 1-6 6h-.3A5.7 5.7 0 0 1 5 13.3V10a1.5 1.5 0 0 1 3 0"),
  coracao: P("M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"),
  saco: P("M5 8h14l-1 12H6L5 8zM9 10V6a3 3 0 0 1 6 0v4"),
  vassoura: P("M14 3l-3.5 9M7 12h7.5l2 8h-11.5l2-8zM9 16v4M12 16v4"),
  ferramenta: P("M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3l7.5-7.5a4 4 0 0 1-2-2zM6 4l3 3M4 6l2-2"),
  livro: P("M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.5v-15zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v15h5.5a1.5 1.5 0 0 1 1.5 1.5v-15z"),
  bola: `<circle cx="12" cy="12" r="8.5"/>` + P("M12 7.5l3.5 2.5-1.3 4h-4.4l-1.3-4zM12 3.5v4M20 10l-4.5 0M17 19l-2.8-5M7 19l2.8-5M4 10l4.5 0"),
  estrela: P("M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z"),
};

// Words that name each icon, tried in order (lower case; accents are matched as typed and
// without them).
const WORDS = [
  ["pao", ["pão", "forno", "padaria", "massa", "bolo", "refeição", "refeições", "almoço", "jantar", "merenda", "cozinha"]],
  ["musica", ["cante", "canto", "coro", "música", "banda", "fado", "dança", "ensaio"]],
  ["caminho", ["caminhada", "caminhadas", "passeio", "percurso", "trilho", "montado"]],
  ["cartao", ["sócio", "sócios", "quota", "inscrição", "membro"]],
  ["mao", ["voluntário", "voluntária", "voluntariado", "ajudar", "dar uma mão"]],
  ["coracao", ["donativo", "donativos", "doar", "doação", "solidári"]],
  ["casa", ["vizinho", "vizinhos", "companhia", "visita", "visitas", "apoio domiciliário", "idosos"]],
  ["vassoura", ["limpeza", "limpezas", "limpar", "engomar", "lavandaria"]],
  ["ferramenta", ["reparação", "reparações", "arranjos", "obras", "manutenção"]],
  ["saco", ["peça", "peças", "loja", "venda", "mercado", "feira", "cabaz"]],
  ["maos", ["oficina", "oficinas", "artesanato", "cortiça", "costura", "atelier"]],
  ["livro", ["explicações", "biblioteca", "leitura", "catequese", "aulas", "curso", "estudo"]],
  ["bola", ["futebol", "desporto", "jogo", "torneio", "treino", "ginástica"]],
];

const strip = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "");
const norm = (s) => String(s || "").toLowerCase();
const has = (text, word) => {
  const t = norm(text);
  return [word, strip(word)].some((w) => t.includes(w) || strip(t).includes(w));
};

/** The icon that best fits a card: its title first, then its text; "estrela" when none. */
export const iconFor = (...texts) => {
  for (const text of texts) for (const [icon, words] of WORDS) if (words.some((w) => has(text, w))) return icon;
  return "estrela";
};

/** A full inline SVG for an icon id. */
export const iconSvg = (icon, cls = "") =>
  `<svg class="${cls}" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[icon] ?? ICONS.estrela}</svg>`;
