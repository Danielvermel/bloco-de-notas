/**
 * Navalha: bold, urban and vintage-craft, for barbershops, hair salons, tattoo studios and
 * nail bars. Charcoal and cream with an oxblood accent and brass details; a condensed
 * sign-painter grotesque (Oswald) in capitals for headings, labels and buttons; a barber
 * pole drawn in CSS along the header and over the footer. The photo goes moody under a
 * round emblem with the shop's name and year and a "Marcar" button; the services hang on a
 * dark price board with dotted leaders; the gallery is a tight square grid of numbered
 * cuts; contacts end at the door, on a walk-in hours board with "Aberto agora". The team
 * and price-list blocks become barber cards (chair number, speciality) and a leadered
 * price list with durations.
 */
const design = {
  id: "navalha",
  nome: { pt: "Navalha", en: "Razor" },
  descricao: {
    pt: "Forte, urbano e de ofício, para barbearias, cabeleireiros, estúdios de tatuagem e manicure: carvão e creme com cor de vinho e latão, letra condensada em maiúsculas, um poste de barbeiro desenhado, emblema sobre a fotografia, preços num quadro com pontinhos e o horário à porta.",
    en: "Bold, urban and crafted, for barbershops, hair salons, tattoo studios and nail bars: charcoal and cream with oxblood and brass, condensed capitals, a drawn barber pole, an emblem over the photo, prices on a board with dotted leaders and the walk-in hours at the door.",
  },
  tags: { moods: ["bold", "warm", "energetic"], trades: ["beleza", "comercio"] },
  cabecalho: "poste",
  rodape: "colunas",
  letras: { titulos: "oswald", corpo: "hanken" },
  cores: { principal: "#7C2A22", titulos: "#1D1B18", destaque: "#C39A48", fundo: "#F3ECDF", texto: "#423B34" },
  forma: { cantos: "retos", botoes: "cheio", densidade: "normal", titulos: "navalha" },
  layouts: {
    hero: "emblema",
    numeros: "filete",
    servicos: "quadro",
    "porque-nos": "lista",
    galeria: "quadrados",
    testemunhos: "destaque",
    blog: "lista",
    perguntas: "colunas",
    contactos: "porta",
    historia: "linha",
  },
};

export default design;
