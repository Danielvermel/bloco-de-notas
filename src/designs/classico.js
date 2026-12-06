/**
 * Clássico: the original Bloco de Notas design. A framed photo beside the headline, a dark
 * band of numbers, service cards, the reasons as a numbered list beside a pledge card, a
 * photo grid, soft green bands, a dark footer in columns.
 * A design is a recipe (src/designs/index.js): a layout per section kind (src/data/page.js),
 * the header and footer styles, a font pair, a palette, a shape and tags. The layouts are
 * drawn by the components in src/designs/layouts.js; the header, the footer and the
 * design-wide CSS are src/templates/classico/.
 */
const design = {
  id: "classico",
  nome: { pt: "Clássico", en: "Classic" },
  descricao: {
    pt: "O desenho original: fotografia emoldurada ao lado do título, cartões de serviços e secções em fundo claro e verde-suave.",
    en: "The original design: a framed photo beside the headline, service cards and sections on light and soft green backgrounds.",
  },
  tags: { moods: ["trust", "calm"], trades: ["educacao", "oficios", "servicos-pessoais", "saude", "profissionais"] },
  cabecalho: "classico",
  rodape: "colunas",
  letras: { titulos: "bricolage", corpo: "hanken" },
  cores: { principal: "#0E5F55", titulos: "#15322D", destaque: "#F6C544", fundo: "#FAF6EC", texto: "#3E4A46" },
  forma: { cantos: "suaves", botoes: "pilula", densidade: "normal", titulos: "forte" },
  layouts: {
    hero: "dividido",
    numeros: "faixa",
    servicos: "cartoes",
    "porque-nos": "cartoes",
    galeria: "grelha",
    testemunhos: "cartoes",
    blog: "cartoes",
    perguntas: "acordeao",
    contactos: "colunas",
    // A nossa história (Teialoom 2.33): the timeline as a vertical line.
    historia: "linha",
  },
};

export default design;
