/**
 * Bica: cosy and full of character, for cafés, brunch spots, coffee roasters, tea rooms
 * and juice bars. Kraft paper and coffee bags: an oat page, an espresso brown, a honey
 * accent, sturdy slab headings (Bitter) over Figtree, rubber stamps and stitched seams.
 * The header is the folded, crimped top of a coffee bag with the initials in a round
 * stamp; the hero shows the photo in a cup seen from above on its saucer, the labels as
 * crooked stamps and today's hours on a honey pill (worked out in the visitor's browser,
 * with a dot that turns green while the café is open); the menu is a row of coffee-bag
 * labels (a lot number, the price on a round sticker, "Encomendar" opening WhatsApp with
 * the item named); the contacts are a till slip with the hours on dotted leaders and a
 * torn edge, beside the phone for orders.
 *
 * Versus Fornada (bakeries and cake shops: soft rounded Fraunces, pastel shapes, a shop
 * window of cakes and an orders desk) and Tasca (restaurants: a menu with dotted prices,
 * reservations, a darker tavern feel), Bica is the coffee counter: label print, kraft,
 * stamps and the day's hours first.
 */
const design = {
  id: "bica",
  nome: { pt: "Bica", en: "Espresso" },
  descricao: {
    pt: "Acolhedor e com carácter, para cafés, brunch, torrefações e casas de chá: castanho de café, aveia e mel, letra de rótulo, a carta como etiquetas de saco de café e o horário de hoje sempre à vista.",
    en: "Cosy and full of character, for cafés, brunch spots, coffee roasters and tea rooms: coffee brown, oat and honey, label-style lettering, the menu as coffee-bag labels and today's hours always in view.",
  },
  tags: { moods: ["warm", "energetic"], trades: ["restauracao", "comercio"] },
  cabecalho: "chavena",
  rodape: "banda",
  letras: { titulos: "bitter", corpo: "figtree" },
  cores: { principal: "#7A3E1D", titulos: "#2A1A12", destaque: "#F2C46D", fundo: "#FBF5EC", texto: "#4A3A30" },
  forma: { cantos: "suaves", botoes: "pilula", densidade: "normal", titulos: "bica" },
  layouts: {
    hero: "chavena",
    numeros: "carimbos",
    servicos: "rotulos",
    "porque-nos": "recortes",
    galeria: "polaroides",
    testemunhos: "postais",
    blog: "cartoes",
    perguntas: "cartoes",
    contactos: "esplanada",
    historia: "linha",
  },
};

export default design;
