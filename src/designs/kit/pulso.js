/**
 * Pulso: energetic and kinetic, for gyms, personal trainers, padel and sports clubs, dance
 * and martial arts schools. A light page cut by dark bands, with one hot accent (the
 * secondary colour) for fills and tags, never for small text on light. Heavy slanted
 * headings (Archivo Italic, narrowed on its width axis), upper case and tight; diagonal
 * cuts and skewed bands drawn in CSS; buttons as parallelograms.
 *
 * The hero is split on the diagonal (photo right, a big slanted headline left and the
 * offer as the first button, a band of labels across its foot); the figures are bold
 * counters on a tilted dark band; the services are plan cards with one featured; the
 * courses block reads as a weekly timetable; testimonials lead with the result they name.
 * The header is a dark bar with an accent stripe cut on the diagonal.
 *
 * Versus Oficina (upright upper-case trades, a price board, yellow on slate) and Pixel
 * (a dark page, a monospaced index, lime glow): Pulso is light with black bands, slanted,
 * and built around offers, plans and a timetable.
 */
const design = {
  id: "pulso",
  nome: { pt: "Pulso", en: "Pulse" },
  descricao: {
    pt: "Enérgico e cheio de movimento, para ginásios, personal trainers, clubes de padel, dança e artes marciais: preto e branco com uma cor quente, títulos inclinados e fortes, cortes na diagonal, planos com um em destaque, horário das aulas e resultados à vista.",
    en: "Energetic and full of movement, for gyms, personal trainers, padel clubs, dance and martial arts: black and white with one hot accent, heavy slanted headlines, diagonal cuts, plans with one featured, the class timetable and results up front.",
  },
  tags: { moods: ["energetic", "bold"], trades: ["desporto", "saude", "educacao"] },
  cabecalho: "pulso",
  rodape: "banda",
  letras: { titulos: "archivo", corpo: "inter" },
  cores: { principal: "#3A3640", titulos: "#111013", destaque: "#FF5A1F", fundo: "#F5F4F0", texto: "#3A383E" },
  forma: { cantos: "retos", botoes: "cheio", densidade: "normal", titulos: "pulso" },
  layouts: {
    hero: "diagonal",
    numeros: "contadores",
    servicos: "planos",
    "porque-nos": "painel",
    galeria: "mosaico",
    testemunhos: "resultados",
    blog: "cartoes",
    perguntas: "colunas",
    contactos: "banda",
    historia: "linha",
  },
};

export default design;
