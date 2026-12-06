/**
 * Bazar: bright and curated, for local shops, boutiques, concept stores, gift and design
 * shops, bookshops and fashion. Ink black, a tomato red and a soft lilac on warm paper;
 * Syne (a wide, quirky grotesque, like a shop sign painted last week) over Hanken Grotesk,
 * slightly rounded corners, pill buttons. The recurring motif is the swing tag: a small card
 * with a punched hole and a string, on the header's initials, the products and the prices.
 *
 * The hero frames the photo as a shop window with a hanging "Aberto" sign (open or closed by
 * today's hours) and the labels as price tags. The services are the products: a grid of
 * square photos, each with its name, a short line, the price on a swing tag, a "Novidade"
 * badge (the services' `urgente` flag) and "Reservar" by WhatsApp with the product named. The
 * contacts are a paper shopping bag with handles: the address, the opening hours and how to
 * reserve. The header is a white bar with the initials on a swing tag.
 *
 * Versus Fornada (pastry shops: rounded, warm, a display counter of cakes) and the montra
 * services layout (prices under shop-window photos), Bazar is a whole shop design: a product
 * grid, an open sign and a bag to take home.
 */
const design = {
  id: "bazar",
  nome: { pt: "Bazar", en: "Bazaar" },
  descricao: {
    pt: "Vivo e escolhido a dedo, para lojas de bairro, boutiques, concept stores, presentes e livrarias: preto, vermelho-tomate e lilás, letra de montra, os produtos numa grelha com etiquetas de preço e a reserva por WhatsApp.",
    en: "Bright and hand-picked, for local shops, boutiques, concept stores, gift shops and bookshops: black, tomato red and lilac, shop-sign lettering, the products in a grid with swing-tag prices and reserving by WhatsApp.",
  },
  tags: { moods: ["bold", "warm", "energetic"], trades: ["comercio"] },
  cabecalho: "etiqueta",
  rodape: "banda",
  letras: { titulos: "syne", corpo: "hanken" },
  cores: { principal: "#C2361F", titulos: "#161414", destaque: "#D9C8F2", fundo: "#FBF7F1", texto: "#3F3A37" },
  forma: { cantos: "suaves", botoes: "pilula", densidade: "normal", titulos: "bazar" },
  layouts: {
    hero: "vitrine",
    numeros: "autocolantes",
    servicos: "prateleira",
    "porque-nos": "cartoes",
    galeria: "quadrados",
    testemunhos: "baloes",
    blog: "cartoes",
    perguntas: "cartoes",
    contactos: "sacola",
    historia: "linha",
  },
};

export default design;
