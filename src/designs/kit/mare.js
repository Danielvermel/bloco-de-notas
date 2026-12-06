/**
 * Maré: fresh, sunlit and outdoors, for surf schools, padel clubs, yoga retreats,
 * gardeners and outdoor tourism. Ocean blue and sea-foam over warm sand, a rounded sporty
 * sans (Fredoka) for headings, waves drawn in SVG and CSS. The photo runs full-bleed under
 * a wave with a booking pill (today's hours, the place, the main button) riding on it; the
 * facts sit on a wave line like a tide chart; the services are activity cards with a
 * wave-cut top and price badges; the gallery is a wide filmstrip on a sea band; contacts
 * end on a map-style location card with a pin and the coordinates. The header carries
 * today's hours.
 */
const design = {
  id: "mare",
  nome: { pt: "Maré", en: "Tide" },
  descricao: {
    pt: "Fresco, solarengo e ao ar livre, para escolas de surf, clubes de padel, retiros de yoga, jardinagem e turismo de natureza: azul-oceano, verde-mar e areia, ondas desenhadas, fotografia de margem a margem, atividades em cartões e um mapa no fim.",
    en: "Fresh, sunlit and outdoors, for surf schools, padel clubs, yoga retreats, gardening and outdoor tourism: ocean blue, sea-green and sand, drawn waves, edge-to-edge photography, activities as cards and a map at the end.",
  },
  tags: { moods: ["energetic", "calm"], trades: ["desporto", "alojamento", "oficios"] },
  cabecalho: "mare",
  rodape: "ondas",
  letras: { titulos: "fredoka", corpo: "nunito" },
  cores: { principal: "#0B6683", titulos: "#0C2A3A", destaque: "#EFCB8C", fundo: "#FBF8F2", texto: "#39505C" },
  forma: { cantos: "redondos", botoes: "pilula", densidade: "normal", titulos: "mare" },
  layouts: {
    hero: "onda",
    numeros: "ondulacao",
    servicos: "atividades",
    "porque-nos": "retrato",
    galeria: "pelicula",
    testemunhos: "faixa",
    blog: "cartoes",
    perguntas: "acordeao",
    contactos: "mapa",
    historia: "faixa",
  },
};

export default design;
