/**
 * Caderno: warm, playful and easy to read, for nurseries and kindergartens, ATL
 * (after-school clubs), tutoring centres, language and music schools. A school exercise
 * book: squared and lined paper, a margin rule, pen blue (the main colour) and pencil
 * yellow (the accent), round friendly headings (Baloo 2) over Nunito, sticky notes and
 * strips of tape. The header is a bar of squared paper with a pencil drawn along its edge;
 * the hero is a page of the book with the photo taped on and the labels as sticky notes;
 * the services are classes filed behind coloured index tabs that name the age or school
 * year; the figures sit on a ruler; the testimonials are notes from parents on lined
 * paper; the timetable (the courses block) is a lined page with a margin rule.
 *
 * Versus Recreio (a playground: blobs, bubbles, a floating bar, red and blue, chunky
 * stickers) and Bairro (a street poster: flat blocks, bunting, stamps): Caderno is quieter
 * and more legible, built on paper, ruled lines and stationery, for parents reading prices,
 * ages and timetables.
 */
const design = {
  id: "caderno",
  nome: { pt: "Caderno", en: "Notebook" },
  descricao: {
    pt: "Alegre e fácil de ler, para creches, jardins de infância, ATL, explicações e escolas: papel quadriculado, azul de caneta e amarelo de lápis, letra redonda, turmas por idades e recados dos pais.",
    en: "Cheerful and easy to read, for nurseries, kindergartens, after-school clubs, tutoring and schools: squared paper, pen blue and pencil yellow, rounded lettering, classes by age and notes from parents.",
  },
  tags: { moods: ["warm", "energetic", "trust"], trades: ["educacao", "servicos-pessoais"] },
  cabecalho: "lapis",
  rodape: "colunas",
  letras: { titulos: "baloo", corpo: "nunito" },
  cores: { principal: "#2D52A0", titulos: "#1C2240", destaque: "#FFD25A", fundo: "#FFFDF6", texto: "#414863" },
  forma: { cantos: "redondos", botoes: "pilula", densidade: "normal", titulos: "caderno" },
  layouts: {
    hero: "folha",
    numeros: "regua",
    servicos: "turmas",
    "porque-nos": "recortes",
    galeria: "polaroides",
    testemunhos: "recados",
    blog: "cartoes",
    perguntas: "cartoes",
    contactos: "mapa",
    historia: "linha",
  },
};

export default design;
