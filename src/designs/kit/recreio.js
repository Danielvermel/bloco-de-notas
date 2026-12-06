/**
 * Recreio: playful and cheerful, still tidy. A photo in a soft blob beside the headline,
 * labels as stickers, figures as tilted stickers, reasons on taped paper cards, quotes in
 * speech bubbles and a footer under a wave. Tomato, sunshine yellow and deep indigo on
 * cream, rounded type. For nurseries, after-school centres, tutoring, language and music
 * schools, pet grooming, surf schools and kids' activities.
 */
const design = {
  id: "recreio",
  nome: { pt: "Recreio", en: "Playground" },
  descricao: {
    pt: "Alegre e arrumado: fotografia numa forma suave ao lado do título, autocolantes com o que dá confiança aos pais, cartões de papel com fita-cola, testemunhos em balões de fala e um rodapé com ondas.",
    en: "Cheerful and tidy: a photo in a soft blob beside the headline, stickers with what reassures parents, taped paper cards, testimonials in speech bubbles and a footer under a wave.",
  },
  tags: { moods: ["warm", "energetic"], trades: ["educacao", "animais", "desporto", "servicos-pessoais"] },
  cabecalho: "flutuante",
  rodape: "ondas",
  letras: { titulos: "nunito", corpo: "nunito" },
  // fundoAlternativo: the tint derived from tomato is almost white (#FFF9F9) and vanishes on
  // the cream, so the tinted bands get a pale sky of their own (tomato on it 4.56:1).
  cores: { principal: "#C23A26", titulos: "#2B2250", destaque: "#FFC23D", fundo: "#FFF8EE", texto: "#48425C", fundoAlternativo: "#E5EDFF" },
  forma: { cantos: "redondos", botoes: "pilula", densidade: "normal", titulos: "amigavel" },
  layouts: {
    hero: "bolha",
    numeros: "autocolantes",
    servicos: "cartoes",
    "porque-nos": "recortes",
    galeria: "grelha",
    testemunhos: "baloes",
    blog: "cartoes",
    perguntas: "acordeao",
    contactos: "colunas",
    historia: "linha",
  },
};

export default design;
