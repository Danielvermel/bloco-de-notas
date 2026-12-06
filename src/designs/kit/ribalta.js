/**
 * Ribalta: the stage at night, for musicians, bands, DJs, performers, theatre companies,
 * artists and creative portfolios. The whole page dark (the main colour's deepest shade,
 * as in Pixel: the "escura" scheme's checked pairs; src/styles/designs/ribalta.css), white
 * headings and one hot accent like a stage light; Unbounded (wide, poster-like) over Inter,
 * square corners.
 *
 * The hero is a full-bleed photo under a spotlight, the headline set large at its foot and
 * the labels as ticket stubs. The services are a setlist ("Alinhamento"): numbered tracks,
 * or dated rows when the title starts with a date ("Sáb 14 jun · Teatro Aveirense"), so the
 * same list serves as the agenda of the next shows; each with its price or fee and a
 * "Reservar" link that opens WhatsApp with the item named. The contacts are a booking ticket
 * ("Contratações") with a perforated stub: phone, WhatsApp, email and the hours. The header
 * is a dark bar with a spotlight glow behind the name and the initials on a vinyl record.
 *
 * Versus Pixel (agencies: near-black with an electric lime, a monospaced index, a grid) and
 * Brinde (events: midnight, champagne, an invitation serif): Ribalta is louder and warmer,
 * a gig poster and a ticket: dates first, then how to book.
 */
const design = {
  id: "ribalta",
  nome: { pt: "Ribalta", en: "Footlights" },
  descricao: {
    pt: "O palco à noite, para músicos, bandas, DJs, artistas, companhias de teatro e portefólios criativos: a página toda escura com uma luz de palco, letra larga de cartaz, o alinhamento como agenda de concertos e as contratações num bilhete.",
    en: "The stage at night, for musicians, bands, DJs, performers, theatre companies and creative portfolios: the whole page dark with one stage light, a wide poster typeface, the setlist as the gig agenda and bookings on a ticket.",
  },
  tags: { moods: ["bold", "energetic", "elegant"], trades: ["eventos-criativos", "educacao", "restauracao"] },
  cabecalho: "holofote",
  rodape: "colunas",
  letras: { titulos: "unbounded", corpo: "inter" },
  cores: { principal: "#4A2780", titulos: "#140B22", destaque: "#FF7A59", fundo: "#F6F2EE", texto: "#3F3A4A" },
  forma: { cantos: "retos", botoes: "cheio", densidade: "normal", titulos: "ribalta" },
  layouts: {
    hero: "cena",
    numeros: "faixa",
    servicos: "alinhamento",
    "porque-nos": "lista",
    galeria: "pelicula",
    testemunhos: "destaque",
    blog: "cartoes",
    perguntas: "acordeao",
    contactos: "contratar",
    historia: "faixa",
  },
};

export default design;
