/**
 * Partilha: open, warm and accountable, for associations, NGOs, parishes, charities,
 * cultural and sports clubs and cooperatives. A hopeful blue with a soft coral accent on a
 * paper-white page; Public Sans (a civic, plain-spoken sans) over Lora, generous rounded
 * cards, filled buttons. The recurring motif is the ribbon: the header's two-colour sash,
 * the eyebrow's small heart, the ways to help on numbered ribbons.
 *
 * The hero puts the ways to take part under the headline as numbered steps ("Ser sócio",
 * "Voluntariado", "Donativos") and rests a "Junte-se a nós" card on the photo: phone,
 * WhatsApp and email. The services become the ways to help ("Como pode ajudar"): each with
 * its amount as a quota chip ("12 € / ano") and a "Quero ajudar" link that opens WhatsApp
 * with the item named. The contacts are the seat drawn as a member card: the address, the
 * office hours and the legal details (NIF, registration) as a transparency line, beside
 * the heading and buttons.
 *
 * Versus Bairro (a street poster: tomato, teal and mustard blocks, bunting, a notice board):
 * Partilha is quieter and more institutional, about trust and accounts: who we are, how to
 * help and where to find us.
 */
const design = {
  id: "partilha",
  nome: { pt: "Partilha", en: "Sharing" },
  descricao: {
    pt: "Aberto, caloroso e transparente, para associações, IPSS, paróquias, clubes e cooperativas: azul de esperança e coral, letra cívica, as formas de ajudar com o valor da quota e a sede como um cartão de sócio, com os dados da instituição à vista.",
    en: "Open, warm and accountable, for associations, charities, parishes, clubs and cooperatives: a hopeful blue and coral, a civic typeface, the ways to help with the membership fee and the seat drawn as a member card, the organisation's details in view.",
  },
  tags: { moods: ["warm", "trust", "calm"], trades: ["servicos-pessoais", "desporto", "educacao"] },
  cabecalho: "laco",
  rodape: "colunas",
  letras: { titulos: "publicsans", corpo: "lora" },
  cores: { principal: "#34509A", titulos: "#172341", destaque: "#F5B3A0", fundo: "#F8F6F1", texto: "#3D4357" },
  forma: { cantos: "suaves", botoes: "cheio", densidade: "normal", titulos: "partilha" },
  layouts: {
    hero: "causa",
    numeros: "faixa",
    servicos: "apoios",
    "porque-nos": "cartoes",
    galeria: "mosaico",
    testemunhos: "cartoes",
    blog: "cartoes",
    perguntas: "acordeao",
    contactos: "sede",
    historia: "linha",
  },
};

export default design;
