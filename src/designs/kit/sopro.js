/**
 * Sopro: calm and unhurried, for yoga and pilates studios, dance schools, barre, meditation
 * and movement classes. Sage green, a soft clay and oat on a pale linen page; Quicksand (soft
 * and rounded) over Figtree, round corners, airy spacing. The recurring motif is the breath:
 * concentric rings that widen slowly (still when reduced motion is asked for), soft circles
 * and a horizon line.
 *
 * The hero holds the photo in a circle inside breathing rings, the labels as small pebbles
 * (level, class size, mats provided). The services are the classes: soft cards with the
 * level as dots, the duration read from the text, the price and "Experimentar" by WhatsApp
 * with the class named. The contacts invite a first class: a panel with "Marcar aula
 * experimental" beside the hours as a weekly rhythm and the studio's address. The header is
 * an airy bar, the initials in a breathing circle.
 *
 * Versus Pulso (gyms and personal trainers: black, neon, slanted italics, energy) and Alento
 * (clinics: clean and clinical), Sopro is slow and soft: a studio you come to breathe in.
 */
const design = {
  id: "sopro",
  nome: { pt: "Sopro", en: "Breath" },
  descricao: {
    pt: "Calmo e sem pressa, para estúdios de yoga e pilates, escolas de dança e meditação: verde-salva, barro e aveia, letra suave e arredondada, a fotografia num círculo que respira, as aulas com nível e duração e a aula experimental à mão.",
    en: "Calm and unhurried, for yoga and pilates studios, dance schools and meditation: sage, clay and oat, soft rounded lettering, the photo in a breathing circle, the classes with level and duration and the trial class to hand.",
  },
  tags: { moods: ["calm", "warm", "elegant"], trades: ["desporto", "servicos-pessoais"] },
  cabecalho: "brisa",
  rodape: "ondas",
  letras: { titulos: "quicksand", corpo: "figtree" },
  cores: { principal: "#4E6B57", titulos: "#1F2B24", destaque: "#E7C9AE", fundo: "#F7F4EE", texto: "#45504A" },
  forma: { cantos: "redondos", botoes: "pilula", densidade: "arejada", titulos: "sopro" },
  layouts: {
    hero: "respiro",
    numeros: "selos",
    servicos: "modalidades",
    "porque-nos": "retrato",
    galeria: "escalonada",
    testemunhos: "citacoes",
    blog: "cartoes",
    perguntas: "acordeao",
    contactos: "experimentar",
    historia: "linha",
  },
};

export default design;
