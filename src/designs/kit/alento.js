/**
 * Alento: calm, clear and trustworthy, for clinics, physiotherapists, dentists, doctors'
 * practices, podiatrists, nutritionists and veterinary clinics. A bright clinical page:
 * a clean blue, a pale mint accent and lots of white, Figtree (an open geometric sans)
 * over Inter, soft rounded cards and pill buttons. Booking is never more than one tap away:
 * the header button is a "book" pill with a calendar mark, the hero's photo carries a
 * booking card (the specialities, today's hours, the phone), every speciality card has its
 * duration, its price and a "Marcar" link that opens WhatsApp with the speciality named,
 * the first visit is explained as numbered steps, and the contacts are a booking desk
 * with the phone large beside the hours and the address.
 *
 * Versus Sereno (petrol blue and peach, a contact strip over the header, a price index
 * and quotes as notes: a quiet, text-led practice) and Atelier (a high-contrast serif,
 * bronze and cream: aesthetics and luxury), Alento is brighter and more practical: it is
 * built around booking, durations and prices, and what happens at the first visit.
 */
const design = {
  id: "alento",
  nome: { pt: "Alento", en: "Breath" },
  descricao: {
    pt: "Calmo e de confiança, para clínicas, fisioterapia, dentistas e consultórios: azul clínico, menta e branco, letra clara e redonda, especialidades com a duração e o preço, a primeira consulta passo a passo e a marcação sempre à mão.",
    en: "Calm and trustworthy, for clinics, physiotherapy, dentists and practices: clinical blue, mint and white, clear rounded lettering, specialities with duration and price, the first visit step by step and booking always to hand.",
  },
  tags: { moods: ["calm", "trust"], trades: ["saude", "animais", "servicos-pessoais"] },
  cabecalho: "clinica",
  rodape: "discreto",
  letras: { titulos: "figtree", corpo: "inter" },
  cores: { principal: "#2556B8", titulos: "#13213B", destaque: "#B5E4D6", fundo: "#F5F8FC", texto: "#3B4658" },
  forma: { cantos: "redondos", botoes: "pilula", densidade: "arejada", titulos: "alento" },
  layouts: {
    hero: "cuidado",
    numeros: "faixa",
    servicos: "especialidades",
    "porque-nos": "passos",
    galeria: "grelha",
    testemunhos: "notas",
    blog: "cartoes",
    perguntas: "acordeao",
    contactos: "marcar",
    historia: "linha",
  },
};

export default design;
