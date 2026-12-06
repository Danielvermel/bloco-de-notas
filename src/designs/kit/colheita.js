/**
 * Colheita: straight from the land, for farms, market gardens, local produce, wine and olive
 * oil producers with a shop, farm shops, grocers, markets and cooperatives. Leaf green and
 * wheat gold on kraft cream; Alegreya (a calligraphic book serif) over Hanken Grotesk, soft
 * corners, pill buttons. The recurring motif is the produce sticker and the kraft tag: the
 * header's round sticker and woven band, the hero's stickers, the baskets as hanging tags.
 *
 * The hero sets the photo in a crate frame with the labels as round produce stickers and a
 * "Venda direta" card: today's hours (green while open) and the phone and WhatsApp for
 * orders. The services are baskets and products on kraft tags ("Cabazes"): the price on the
 * tag, the season read from the text ("Verão", "Todo o ano") as a chip, and "Encomendar" by
 * WhatsApp with the basket named. The contacts are the market stall ("Banca"): a crate-top
 * panel with the selling hours, where to find the farm or shop and how to order.
 *
 * Versus Fornada (pastry shops: pastels, an awning, a scalloped plate) and Tasca
 * (restaurants: terracotta, tiles, an arch): Colheita is outdoors and seasonal: where it
 * grows, when it is ready and how to get a basket.
 */
const design = {
  id: "colheita",
  nome: { pt: "Colheita", en: "Harvest" },
  descricao: {
    pt: "Direto da terra, para quintas, hortas, produtores locais, mercearias, lojas de vinho e azeite, mercados e cooperativas: verde-folha e trigo sobre papel kraft, serifa caligráfica, autocolantes de fruta, cabazes em etiquetas com a época e a banca com o horário de venda.",
    en: "Straight from the land, for farms, market gardens, local producers, grocers, wine and olive oil shops, markets and cooperatives: leaf green and wheat on kraft paper, a calligraphic serif, produce stickers, baskets on tags with their season and the stall with the selling hours.",
  },
  tags: { moods: ["warm", "calm", "trust"], trades: ["comercio", "restauracao", "alojamento"] },
  cabecalho: "cesto",
  rodape: "banda",
  letras: { titulos: "alegreya", corpo: "hanken" },
  cores: { principal: "#4A6B2A", titulos: "#2A2414", destaque: "#E9B44C", fundo: "#FAF5EA", texto: "#4A4434" },
  forma: { cantos: "suaves", botoes: "pilula", densidade: "normal", titulos: "colheita" },
  layouts: {
    hero: "horta",
    numeros: "carimbos",
    servicos: "cabazes",
    "porque-nos": "roteiro",
    galeria: "polaroides",
    testemunhos: "cartoes",
    blog: "cartoes",
    perguntas: "colunas",
    contactos: "banca",
    historia: "linha",
  },
};

export default design;
