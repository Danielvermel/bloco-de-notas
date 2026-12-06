/**
 * Atelier: premium, minimal and refined, for aesthetic clinics, spas, salons, architects,
 * interior designers and photographers. Ivory and near-black with one deep bronze accent
 * and a champagne hairline; a high-contrast serif (Bodoni Moda, with optical sizes) over
 * a light sans; an asymmetric hero whose photo runs to the page's edge, services as a
 * price menu, a staggered photo spread, ruled facts and reasons, a quiet header with the
 * name centred.
 * Motion is one slow unveil of the first photo.
 */
const design = {
  id: "atelier",
  nome: { pt: "Atelier", en: "Atelier" },
  descricao: {
    pt: "Discreto e requintado: marfim e quase-preto com um só tom bronze, títulos numa serifa de alto contraste, fotografia grande até à margem, serviços como uma carta de preços e uma galeria escalonada.",
    en: "Quiet and refined: ivory and near-black with a single bronze accent, headings in a high-contrast serif, large photos running to the edge, services as a price menu and a staggered gallery.",
  },
  tags: { moods: ["elegant", "calm"], trades: ["beleza", "saude", "construcao", "eventos-criativos", "alojamento"] },
  cabecalho: "elegante",
  rodape: "discreto",
  letras: { titulos: "bodoni", corpo: "hanken" },
  cores: { principal: "#6B4F2E", titulos: "#1A1714", destaque: "#CDB384", fundo: "#F5F1EA", texto: "#4D4741" },
  forma: { cantos: "retos", botoes: "cheio", densidade: "arejada", titulos: "atelier" },
  layouts: {
    hero: "assimetrico",
    numeros: "filete",
    servicos: "carta",
    "porque-nos": "lista",
    galeria: "escalonada",
    testemunhos: "destaque",
    blog: "lista",
    perguntas: "colunas",
    contactos: "centrado",
    historia: "linha",
  },
};

export default design;
