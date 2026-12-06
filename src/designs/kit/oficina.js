/**
 * Oficina: bold, practical and dependable, for trades people call when something breaks
 * (plumbers and electricians, builders, car repair, solar installers, gardening and
 * cleaning). Charcoal and safety yellow, square corners, upper-case grotesque headings and
 * chunky buttons. A service bar with the areas served and the phone on top, a dark hero
 * with a status line, services as a price board, a hotline contact block with the areas as
 * tags, and a call and WhatsApp bar fixed to the bottom of phones.
 */
const design = {
  id: "oficina",
  nome: { pt: "Oficina", en: "Workshop" },
  descricao: {
    pt: "Prático e de confiança: carvão e amarelo de sinalização, títulos fortes em maiúsculas, serviços numa tabela de preços, zonas bem à vista e botões de ligar e WhatsApp sempre à mão no telemóvel.",
    en: "Practical and dependable: charcoal and safety yellow, strong upper-case headings, services as a price board, the areas served up front and call and WhatsApp buttons always at hand on phones.",
  },
  tags: { moods: ["bold", "trust", "energetic"], trades: ["oficios", "construcao", "automovel"] },
  cabecalho: "sinal",
  rodape: "banda",
  letras: { titulos: "bricolage", corpo: "hanken" },
  cores: { principal: "#2F3A45", titulos: "#16181B", destaque: "#FFC20E", fundo: "#F3F2EE", texto: "#3A3F46" },
  forma: { cantos: "retos", botoes: "cheio", densidade: "normal", titulos: "industrial" },
  layouts: {
    hero: "sinal",
    numeros: "blocos",
    servicos: "tabela",
    "porque-nos": "lista",
    galeria: "grelha",
    testemunhos: "cartoes",
    blog: "lista",
    perguntas: "colunas",
    contactos: "linha",
    historia: "linha",
  },
};

export default design;
