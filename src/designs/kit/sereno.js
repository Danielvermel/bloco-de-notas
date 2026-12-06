/**
 * Sereno: calm and clinical, for health practices (a dentist, a physiotherapist, a
 * psychologist, a nutritionist, an optician). Soft cool neutrals and one gentle warm
 * accent, soft headings, a lot of air. A thin contact strip over the bar keeps the phone in
 * reach; the hero frames one calm photo beside a clear booking button, services read like a
 * clinic's price list, testimonials like quiet notes.
 */
const design = {
  id: "sereno",
  nome: { pt: "Sereno", en: "Serene" },
  descricao: {
    pt: "Calmo e claro, para clínicas e consultórios: tons frios e suaves, muito espaço, fotografia serena ao lado do botão de marcação e serviços em lista, como uma tabela de preços.",
    en: "Calm and clear, for clinics and practices: soft cool tones, lots of space, a quiet photo beside the booking button and services listed like a price list.",
  },
  tags: { moods: ["calm", "trust"], trades: ["saude", "servicos-pessoais", "beleza", "profissionais"] },
  cabecalho: "consultorio",
  rodape: "discreto",
  letras: { titulos: "nunito", corpo: "inter" },
  cores: { principal: "#24586F", titulos: "#172C38", destaque: "#F1D5C1", fundo: "#F6F8F9", texto: "#46545D" },
  forma: { cantos: "redondos", botoes: "pilula", densidade: "arejada", titulos: "suave" },
  layouts: {
    hero: "consulta",
    numeros: "filete",
    servicos: "indice",
    "porque-nos": "retrato",
    galeria: "grelha",
    testemunhos: "notas",
    blog: "cartoes",
    perguntas: "colunas",
    contactos: "colunas",
    historia: "linha",
  },
};

export default design;
