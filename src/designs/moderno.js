/**
 * Moderno: bold and friendly. A full-width photo with the headline over it, a numbers card
 * over the hero's edge, services in a bento grid, reason cards and a yellow pledge band,
 * rounded photos, bold quote cards, a dark contact band and a sticky contact bar on
 * phones. Header, footer and design-wide CSS: src/templates/moderno/.
 */
const design = {
  id: "moderno",
  nome: { pt: "Moderno", en: "Modern" },
  descricao: {
    pt: "Forte e acolhedor: fotografia a toda a largura com o título por cima, serviços numa grelha de blocos, faixas de contacto bem visíveis e uma barra de contacto fixa no telemóvel.",
    en: "Bold and friendly: a full-width photo with the headline over it, services in a bento grid, prominent contact bands and a sticky contact bar on phones.",
  },
  tags: { moods: ["bold", "energetic"], trades: ["educacao", "oficios", "construcao", "automovel", "desporto", "restauracao"] },
  cabecalho: "flutuante",
  rodape: "banda",
  letras: { titulos: "nunito", corpo: "hanken" },
  cores: { principal: "#1D4ED8", titulos: "#0B1530", destaque: "#FACC15", fundo: "#F7F9FC", texto: "#334155" },
  forma: { cantos: "redondos", botoes: "pilula", densidade: "normal", titulos: "amigavel" },
  layouts: {
    hero: "fotografia",
    numeros: "blocos",
    servicos: "bento",
    "porque-nos": "painel",
    galeria: "faixa",
    testemunhos: "faixa",
    blog: "grelha",
    perguntas: "cartoes",
    contactos: "banda",
    // A nossa história (Teialoom 2.33): a sideways strip, like the design's photo and review strips.
    historia: "faixa",
  },
};

export default design;
