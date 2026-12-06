/**
 * Mesa: quiet luxury for fine-dining restaurants, chef's tables, tasting menus and wine
 * bars with a kitchen. Deep aubergine, warm brass and ivory linen; EB Garamond (a book
 * serif, like a printed menu) over Manrope, square corners, airy spacing. The recurring motif
 * is the printed tasting menu: fine double rules, small capitals, numbered courses.
 *
 * The hero sets the dish on a dark stage, the photo under a soft spotlight, with the evening's
 * moments (the labels) listed on a narrow menu card. The services are the tasting menus: each
 * one a column of numbered courses read from its text, the price per person between rules
 * and "Reservar mesa" by WhatsApp. The contacts are a reservation card: the service hours,
 * the address and a quiet line to call. The header is an ivory bar like starched linen, the
 * initials embroidered in a monogram.
 *
 * Versus Tasca (taverns: tiles, chalkboard, rustic paper) and Balcão (bars: a counter and
 * neon): Mesa is formal and hushed, for a dinner booked in advance; and versus Solar (wine
 * estates: Cinzel capitals, a gold crest), it is about the plate and the kitchen, not the house.
 */
const design = {
  id: "mesa",
  nome: { pt: "Mesa", en: "Table" },
  descricao: {
    pt: "Requintado e sereno, para restaurantes de autor, mesas do chef e menus de degustação: beringela, latão e linho, serifa de ementa, o prato em destaque, os menus como uma carta impressa e a reserva à mão.",
    en: "Refined and hushed, for chef-led restaurants, chef's tables and tasting menus: aubergine, brass and linen, a menu serif, the dish in the spotlight, the menus as a printed card and the booking to hand.",
  },
  tags: { moods: ["elegant", "calm", "warm"], trades: ["restauracao"] },
  cabecalho: "toalha",
  rodape: "discreto",
  letras: { titulos: "garamond", corpo: "manrope" },
  cores: { principal: "#4F2D47", titulos: "#22141E", destaque: "#C9A35C", fundo: "#FAF6EE", texto: "#4B4048" },
  forma: { cantos: "retos", botoes: "cheio", densidade: "arejada", titulos: "mesa" },
  layouts: {
    hero: "cloche",
    numeros: "filete",
    servicos: "degustacao",
    "porque-nos": "abordagem",
    galeria: "revista",
    testemunhos: "destaque",
    blog: "lista",
    perguntas: "acordeao",
    contactos: "lugares",
    historia: "linha",
  },
};

export default design;
