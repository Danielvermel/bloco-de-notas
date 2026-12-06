/**
 * Linha: quiet, honest and typographic, for one person's practice (a psychologist, a
 * nutritionist, a holistic therapist, a coach, a photographer, a freelancer). Off-white and
 * near-black with a single muted sage accent, one grotesk at light weights, thin rules and a
 * lot of air, almost no decoration. The name is the wordmark and the menu plain text links;
 * the hero is a portrait beside a personal introduction ("Olá, sou a …"), services read as a
 * simple ruled list with prices, "why us" as a first-person note on the approach,
 * testimonials as plain large quotes and the contact section as one short sentence.
 */
const design = {
  id: "linha",
  nome: { pt: "Linha", en: "Line" },
  descricao: {
    pt: "Pessoal e tipográfico, para quem trabalha por conta própria: branco-sujo, texto quase preto e um só tom discreto, filetes finos e muito espaço, um retrato ao lado da apresentação, serviços numa lista simples e o contacto numa frase.",
    en: "Personal and typographic, for one person's practice: off-white, near-black text and a single muted accent, thin rules and lots of air, a portrait beside the introduction, services in a plain ruled list and the contact in one sentence.",
  },
  tags: { moods: ["calm", "trust"], trades: ["saude", "servicos-pessoais", "profissionais", "eventos-criativos"] },
  cabecalho: "assinatura",
  rodape: "discreto",
  letras: { titulos: "hanken", corpo: "hanken" },
  cores: { principal: "#4A5E4C", titulos: "#161615", destaque: "#D8D0C0", fundo: "#F7F6F2", texto: "#3E3D3A" },
  forma: { cantos: "retos", botoes: "cheio", densidade: "arejada", titulos: "linha" },
  layouts: {
    hero: "apresentacao",
    numeros: "filete",
    servicos: "filetes",
    "porque-nos": "abordagem",
    galeria: "faixa",
    testemunhos: "citacoes",
    blog: "lista",
    perguntas: "colunas",
    contactos: "frase",
    historia: "linha",
  },
};

export default design;
