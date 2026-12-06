/**
 * Planta: spacious and architectural, for estate agents, property managers, architects,
 * builders and interior designers. A quiet graphite and sand palette on warm paper, Manrope
 * set precise and tight over Inter, square corners, and the language of a set of drawings:
 * dimension lines, sheet references (A-01, A-02…), hairlines and crop marks, all in CSS.
 *
 * The photographs lead: the hero is a full-screen photo with the headline in a solid panel
 * and the labels as a property fact sheet at its foot; the services are listing cards (a
 * reference, the price on the photo, spec chips such as "T3" or "120 m²" picked from the
 * text, "Pedir informações"); the gallery is a property's photo page (one wide photo and
 * numbered thumbnails); the contacts book a visit beside a card like a drawing's title
 * block. The header is a thin paper bar over a dimension line.
 *
 * Versus Objetiva (photographers: a passe-partout, light small headings, the photos as an
 * exhibition) and Atelier (beauty and interiors: a high-contrast serif, warm brown, a
 * boutique feel): Planta is a sans, cooler and more technical, and built around listings,
 * facts and visits rather than a portfolio or a mood.
 */
const design = {
  id: "planta",
  nome: { pt: "Planta", en: "Plan" },
  descricao: {
    pt: "Amplo e arquitetónico, para imobiliárias, arquitetos, construtoras e decoradores: fotografias grandes, grafite e areia, letra moderna, imóveis e projetos como fichas com a tipologia, a área e o preço.",
    en: "Spacious and architectural, for estate agents, architects, builders and interior designers: big photographs, graphite and sand, modern lettering, properties and projects as listings with type, area and price.",
  },
  tags: { moods: ["elegant", "calm", "trust"], trades: ["seguros-financas", "construcao", "alojamento"] },
  cabecalho: "cota",
  rodape: "colunas",
  letras: { titulos: "manrope", corpo: "inter" },
  cores: { principal: "#2F4349", titulos: "#111719", destaque: "#DCC7A1", fundo: "#F7F6F3", texto: "#41484B" },
  forma: { cantos: "retos", botoes: "cheio", densidade: "arejada", titulos: "planta" },
  layouts: {
    hero: "fachada",
    numeros: "filete",
    servicos: "imoveis",
    "porque-nos": "lista",
    galeria: "ampla",
    testemunhos: "cartoes",
    blog: "cartoes",
    perguntas: "colunas",
    contactos: "visita",
    historia: "linha",
  },
};

export default design;
