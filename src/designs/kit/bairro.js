/**
 * Bairro: warm, civic and approachable, for associations, community groups, parishes,
 * local clubs, cooperatives and neighbourhood services (home care, cleaning, repairs). A
 * friendly street poster: flat blocks of tomato, deep teal and mustard on off-white paper,
 * a sturdy signage sans (Overpass, after the road-sign lettering) set heavy and tight,
 * simple line icons and a notice-board feel. The header carries a string of festival
 * bunting; the hero is a poster with a big statement, a round "Junte-se" stamp and
 * tear-off tabs with the phone; the activities are notes pinned on a board; the figures
 * are rubber stamps of the community's impact; the contacts are a street sign with
 * "where to find us" beside a membership and volunteering poster. The weekly activities
 * (the courses block) read as an agenda.
 */
const design = {
  id: "bairro",
  nome: { pt: "Bairro", en: "Neighbourhood" },
  descricao: {
    pt: "Caloroso e próximo, para associações, coletividades, paróquias, clubes locais, cooperativas e serviços de bairro: um cartaz de rua com blocos de tomate, verde-petróleo e mostarda, bandeirinhas no topo, atividades afixadas num quadro, números como carimbos e um cartaz para se juntar.",
    en: "Warm and approachable, for associations, community groups, parishes, local clubs, cooperatives and neighbourhood services: a street poster in tomato, deep teal and mustard blocks, bunting along the top, activities pinned on a notice board, figures as stamps and a poster to join in.",
  },
  tags: { moods: ["warm", "energetic", "trust"], trades: ["servicos-pessoais", "educacao", "desporto", "oficios"] },
  cabecalho: "arraial",
  rodape: "banda",
  letras: { titulos: "overpass", corpo: "hanken" },
  // fundoAlternativo: the tint derived from tomato is a pale pink that reads as a mistake
  // on the paper; the tinted bands get a pale teal of their own instead.
  cores: { principal: "#B53A1B", titulos: "#123B37", destaque: "#E5AA32", fundo: "#F7F2E8", texto: "#3A3D38", fundoAlternativo: "#DDEBE5" },
  forma: { cantos: "suaves", botoes: "cheio", densidade: "normal", titulos: "bairro" },
  layouts: {
    hero: "cartaz",
    numeros: "selos",
    servicos: "mural",
    "porque-nos": "cartoes",
    galeria: "mosaico",
    testemunhos: "faixa",
    blog: "cartoes",
    perguntas: "cartoes",
    contactos: "encontro",
    historia: "linha",
  },
};

export default design;
