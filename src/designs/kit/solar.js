/**
 * Solar: elegant and serene, for boutique hotels, manor houses, guesthouses, wine estates and
 * wine tourism. The look of a manor house and of its wine label: bottle green, warm stone
 * paper and gold used only for fine rules and ornaments; Cinzel's inscriptional capitals over
 * Source Serif 4; square corners, airy spacing, double frames and a lozenge as the crest.
 *
 * The header is a stone bar between gold rules with the initials in a lozenge; the hero is a
 * wide photo with a wine-label panel rising over its edge (the amenities divided by
 * lozenges); the rooms, tastings and stays are experiences in alternating wide rows, each with
 * its Roman numeral and its price on a gold plate; the guests' words are written in an open
 * guest book; the contacts are an arrival card with the reception hours and how to get there.
 *
 * Versus Pousada (a small guesthouse: a soft serif, rooms as cards, a walk around the town and
 * postcards: homely and relaxed) and Tribuna (a claret newspaper for lawyers): Solar is
 * grander and more formal, built around the estate itself, its label, its experiences and its
 * guest book.
 */
const design = {
  id: "solar",
  nome: { pt: "Solar", en: "Manor" },
  descricao: {
    pt: "Elegante e sereno, para hotéis de charme, casas de hóspedes, quintas e enoturismo: verde-garrafa, pedra e dourado, maiúsculas de rótulo de vinho, quartos e provas como experiências e um livro de hóspedes.",
    en: "Elegant and serene, for boutique hotels, guesthouses, wine estates and wine tourism: bottle green, stone and gold, wine-label capitals, rooms and tastings as experiences and a guest book.",
  },
  tags: { moods: ["elegant", "calm"], trades: ["alojamento", "restauracao"] },
  cabecalho: "brasao",
  rodape: "colunas",
  letras: { titulos: "cinzel", corpo: "sourceserif" },
  cores: { principal: "#3E4A2F", titulos: "#1C1F17", destaque: "#D9BE84", fundo: "#F7F3EA", texto: "#45463D" },
  forma: { cantos: "retos", botoes: "cheio", densidade: "arejada", titulos: "solar" },
  layouts: {
    hero: "portico",
    numeros: "filete",
    servicos: "experiencias",
    "porque-nos": "roteiro",
    galeria: "revista",
    testemunhos: "livro",
    blog: "cartoes",
    perguntas: "acordeao",
    contactos: "chegada",
    historia: "linha",
  },
};

export default design;
