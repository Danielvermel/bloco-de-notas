/**
 * Objetiva: image-first, like a gallery wall, for photographers, videographers, event venues,
 * wedding planners and architects' portfolios. A near-white frame and deep graphite, Inter
 * set small and light, captions like exhibition labels. The photo fills the screen inside a
 * passe-partout with the words on a small label in its corner; the portfolio comes early, as
 * justified rows with a numbered caption under each photo; the services are packages side by
 * side with what each includes; contacts end in a deep grey panel that asks "Para quando?"
 * with the next twelve months, each opening an email that asks about that month. Section
 * heads are numbered like a catalogue; the header is a quiet credit line.
 */
const design = {
  id: "objetiva",
  nome: { pt: "Objetiva", en: "Lens" },
  descricao: {
    pt: "A fotografia em primeiro lugar, como numa galeria, para fotógrafos, videógrafos, espaços de eventos, wedding planners e portefólios de arquitetura: moldura quase branca, letra pequena e fina, fotografia em ecrã inteiro com legenda, portefólio justificado, pacotes com o que incluem e um pedido de data com os meses.",
    en: "Photography first, like a gallery, for photographers, videographers, event venues, wedding planners and architects' portfolios: a near-white frame, small light type, a full-screen photo with a label, a justified portfolio, packages with what they include and a date enquiry with the months.",
  },
  tags: { moods: ["elegant", "calm"], trades: ["eventos-criativos", "construcao", "alojamento"] },
  cabecalho: "legenda",
  rodape: "discreto",
  letras: { titulos: "inter", corpo: "inter" },
  cores: { principal: "#3A3834", titulos: "#161615", destaque: "#C8C1B4", fundo: "#F5F4F0", texto: "#4A4844" },
  forma: { cantos: "retos", botoes: "cheio", densidade: "arejada", titulos: "objetiva" },
  layouts: {
    hero: "exposicao",
    numeros: "filete",
    servicos: "pacotes",
    "porque-nos": "retrato",
    galeria: "portfolio",
    testemunhos: "citacoes",
    blog: "lista",
    perguntas: "colunas",
    contactos: "agenda",
    historia: "faixa",
  },
};

export default design;
