/**
 * Zelo: practical and trustworthy, for cleaning companies, gardeners, pest control,
 * handymen, window cleaners and other services in the client's home. Fresh green, lime and
 * white on a pale mint page; Lexend (built for legibility) over Inter, softly rounded cards
 * with a band of the main colour on top, sturdy square buttons. Trust is the recurring
 * motif: shields with a tick (the header's mark, the hero's badges, the reasons' seals) and
 * a written guarantee.
 *
 * The hero puts the selling points under the headline as trust badges ("Contrato e
 * seguro", "Orçamento grátis") and rests a quote card on the photo's edge: call, WhatsApp
 * and the areas covered. Each service card says what it includes as a list of ticks (read
 * from its text), with the price and a "Pedir orçamento" link that opens WhatsApp with the
 * service named; the reasons are numbered seals over a guarantee banner; the contacts show
 * the areas covered as pins beside a direct line panel, the hours and the office. The header
 * is a white bar over a band of small ticks, the initials in a shield.
 *
 * Versus Oficina (plumbers and electricians: slate and yellow, upright industrial capitals,
 * a hotline strip and a ruled price board) and Rodagem (garages: red and chrome, number
 * plates, a service menu): Zelo is lighter and calmer, about being let into someone's
 * home: who comes, what is included, where it works and what is guaranteed.
 */
const design = {
  id: "zelo",
  nome: { pt: "Zelo", en: "Care" },
  descricao: {
    pt: "Prático e de confiança, para limpezas, jardinagem, controlo de pragas e serviços ao domicílio: verde fresco, lima e branco, letra muito legível, selos de garantia, o que cada serviço inclui e as zonas onde trabalha.",
    en: "Practical and trustworthy, for cleaning, gardening, pest control and home services: fresh green, lime and white, very legible lettering, trust badges, what each service includes and the areas covered.",
  },
  tags: { moods: ["trust", "energetic", "calm"], trades: ["oficios", "servicos-pessoais"] },
  cabecalho: "selo",
  rodape: "banda",
  letras: { titulos: "lexend", corpo: "inter" },
  cores: { principal: "#0F6B54", titulos: "#10261F", destaque: "#C8E86A", fundo: "#F5F9F6", texto: "#3A4A44" },
  forma: { cantos: "suaves", botoes: "cheio", densidade: "normal", titulos: "zelo" },
  layouts: {
    hero: "garantia",
    numeros: "contadores",
    servicos: "checklist",
    "porque-nos": "garantias",
    galeria: "grelha",
    testemunhos: "cartoes",
    blog: "cartoes",
    perguntas: "colunas",
    contactos: "zonas",
    historia: "linha",
  },
};

export default design;
