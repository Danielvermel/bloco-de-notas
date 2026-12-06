/**
 * Fornada: sweet, fresh and handmade, for pastry shops, bakeries, florists, grocers and
 * small local shops. Soft pastels (blush, butter, pistachio) on cream with a raspberry
 * accent, a chubby soft serif for headings (Fraunces at its heaviest, fully rounded), and
 * scalloped edges, stamps and sticker labels drawn in CSS. A striped awning tops the page;
 * the product photo sits on a scalloped plate with a round stamp, and a strip under it
 * carries today's hours and what came out of the oven; the products are a shop window
 * with hanging price tags; the facts are round stamps; the gallery is a table of instant
 * photos; contacts end on an order ticket (phone and WhatsApp large) beside the hours on a
 * shop-door sign.
 */
const design = {
  id: "fornada",
  nome: { pt: "Fornada", en: "Batch" },
  descricao: {
    pt: "Doce, fresco e feito à mão, para pastelarias, padarias, floristas, mercearias e lojas de bairro: tons pastel sobre creme, um toldo às riscas, a fotografia num prato recortado, os produtos numa montra com etiquetas de preço, fotografias instantâneas e um talão de encomenda com o horário.",
    en: "Sweet, fresh and handmade, for pastry shops, bakeries, florists, grocers and local shops: pastels on cream, a striped awning, the photo on a scalloped plate, products in a shop window with price tags, instant photos and an order ticket with the opening hours.",
  },
  tags: { moods: ["warm", "energetic"], trades: ["restauracao", "comercio"] },
  cabecalho: "toldo",
  rodape: "colunas",
  letras: { titulos: "fraunces", corpo: "nunito" },
  cores: { principal: "#A93D63", titulos: "#3F2232", destaque: "#F4D47E", fundo: "#FFF8EF", texto: "#5A4350" },
  forma: { cantos: "redondos", botoes: "pilula", densidade: "normal", titulos: "fornada" },
  layouts: {
    hero: "prato",
    numeros: "carimbos",
    servicos: "montra",
    "porque-nos": "retrato",
    galeria: "polaroides",
    testemunhos: "faixa",
    blog: "cartoes",
    perguntas: "cartoes",
    contactos: "encomendas",
    historia: "linha",
  },
};

export default design;
