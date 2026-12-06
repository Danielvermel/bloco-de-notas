/**
 * Rumo: open-air and ready to go, for tour operators, boat trips, surf and kayak schools,
 * bike and boat rentals, guided walks and day trips. Deep navy, a signal orange and sand on
 * a pale sea-salt page; Big Shoulders Display (condensed, like a harbour sign) over Manrope,
 * softly rounded corners, solid buttons. The recurring motif is the ticket and the compass:
 * a boarding pass with a tear-off stub, perforations, a compass rose.
 *
 * The hero lays a boarding pass over the full-width photo: the headline as the trip, the
 * labels as the ticket's fields (duration, meeting point, group size) and the buttons on the
 * stub. The services are the trips: ticket cards with the photo, the duration read from the
 * text, the price per person on the stub and "Reservar" by WhatsApp with the trip named. The
 * contacts are a departures board: where to meet, today's hours and the phone. The header is
 * a navy bar with a rope line, the initials in a compass rose.
 *
 * Versus Maré (seaside cafés and surf: light, wavy, sunny) and Pousada (stays: quiet and
 * rooted), Rumo is about going out: departures, tickets and meeting points.
 */
const design = {
  id: "rumo",
  nome: { pt: "Rumo", en: "Course" },
  descricao: {
    pt: "Ao ar livre e pronto a partir, para passeios de barco, tours, escolas de surf, aluguer de bicicletas e caminhadas: azul-marinho, laranja-sinal e areia, letra condensada de cais, a entrada como um bilhete, os passeios com duração e preço e o ponto de encontro à vista.",
    en: "Open-air and ready to go, for boat trips, tours, surf schools, bike rentals and walks: navy, signal orange and sand, condensed harbour lettering, the front page as a ticket, the trips with duration and price and the meeting point in view.",
  },
  tags: { moods: ["energetic", "bold", "trust"], trades: ["alojamento", "desporto"] },
  cabecalho: "bussola",
  rodape: "colunas",
  letras: { titulos: "bigshoulders", corpo: "manrope" },
  cores: { principal: "#14365C", titulos: "#0E1F33", destaque: "#F28C38", fundo: "#F6F4EF", texto: "#3C4654" },
  forma: { cantos: "suaves", botoes: "cheio", densidade: "normal", titulos: "rumo" },
  layouts: {
    hero: "bilhete",
    numeros: "faixa",
    servicos: "passeios",
    "porque-nos": "lista",
    galeria: "pelicula",
    testemunhos: "postais",
    blog: "cartoes",
    perguntas: "colunas",
    contactos: "embarque",
    historia: "faixa",
  },
};

export default design;
