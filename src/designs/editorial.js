/**
 * Editorial: calm and typographic, like a magazine. A very large headline, generous white
 * space, ruled facts, services in alternating rows, the reasons as a numbered index, a
 * photo essay with captions, a large pull quote, questions beside their heading, a quiet
 * footer. Header, footer and design-wide CSS: src/templates/editorial/.
 */
const design = {
  id: "editorial",
  nome: { pt: "Editorial", en: "Editorial" },
  descricao: {
    pt: "Calmo e tipográfico, como uma revista: um título grande no topo, muito espaço em branco, serviços em linhas alternadas de texto e imagem e um rodapé discreto.",
    en: "Calm and typographic, like a magazine: a large headline at the top, generous white space, services in alternating text and image rows and a quiet footer.",
  },
  tags: { moods: ["elegant", "calm"], trades: ["educacao", "profissionais", "saude", "beleza", "alojamento", "seguros-financas"] },
  cabecalho: "centrado",
  rodape: "discreto",
  letras: { titulos: "lora", corpo: "inter" },
  cores: { principal: "#7A3B2E", titulos: "#2B1A14", destaque: "#D8A657", fundo: "#FAF6F0", texto: "#4A3F38" },
  forma: { cantos: "retos", botoes: "suaves", densidade: "arejada", titulos: "editorial" },
  layouts: {
    hero: "titulo",
    numeros: "filete",
    servicos: "linhas",
    "porque-nos": "lista",
    galeria: "mosaico",
    testemunhos: "destaque",
    blog: "lista",
    perguntas: "colunas",
    contactos: "centrado",
    // A nossa história (Teialoom 2.33): the timeline as a vertical line, like the editorial lists.
    historia: "linha",
  },
};

export default design;
