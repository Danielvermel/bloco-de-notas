/**
 * Tasca: warm, rustic and appetising, for restaurants, cafés and pastry shops, bars and
 * wine producers. Terracotta, olive and cream; a soft serif (Fraunces) over a plain sans;
 * paper and tile textures drawn in CSS. The opening hours lead the page (a strip over the
 * header, a plaque on the photo, a board by the reservations), the photo sits under an
 * arch like an Alentejo doorway, the dishes are set like a printed menu and the contact
 * section is a reservations desk with the phone number large.
 */
const design = {
  id: "tasca",
  nome: { pt: "Tasca", en: "Tavern" },
  descricao: {
    pt: "Caloroso e rústico, para restaurantes, cafés, pastelarias, bares e produtores: terracota, azeitona e creme, papel e azulejo, a fotografia num arco, os pratos como numa ementa e o horário sempre à vista.",
    en: "Warm and rustic, for restaurants, cafés, pastry shops, bars and producers: terracotta, olive and cream, paper and tiles, the photo under an arch, dishes set like a menu and the opening hours always in view.",
  },
  tags: { moods: ["warm", "elegant"], trades: ["restauracao", "alojamento", "comercio"] },
  cabecalho: "horario",
  rodape: "colunas",
  letras: { titulos: "fraunces", corpo: "hanken" },
  cores: { principal: "#A3432A", titulos: "#2E1C13", destaque: "#B5AE5E", fundo: "#F6EEDF", texto: "#4D3D31" },
  forma: { cantos: "suaves", botoes: "cheio", densidade: "normal", titulos: "rustico" },
  layouts: {
    hero: "arco",
    numeros: "filete",
    servicos: "ementa",
    "porque-nos": "lista",
    galeria: "mosaico",
    testemunhos: "destaque",
    blog: "lista",
    perguntas: "colunas",
    contactos: "reservas",
    historia: "linha",
  },
};

export default design;
