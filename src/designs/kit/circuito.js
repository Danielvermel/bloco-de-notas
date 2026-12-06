/**
 * Circuito: clean and precise, for IT support, managed services, software houses, startups,
 * web and digital agencies and tech consultants. Electric blue and a mint signal on a cool
 * white page; Space Grotesk (a technical grotesque) over Inter, crisp rounded cards with a
 * hairline, filled buttons. The recurring motif is the interface: a status light, an app
 * window, a code comment and a terminal.
 *
 * The hero shows the photo inside an app window (three dots, an address pill) and the labels
 * as a feature checklist with ticks. The services are features ("Funcionalidades"): each
 * card numbered 01, 02…, an icon picked from its title and text (cloud, security, code,
 * support, network, devices), the price after "desde" and "Pedir proposta" by WhatsApp with
 * the service named. The contacts are a support console ("Suporte"): a dark terminal window
 * listing phone, email, WhatsApp and the support hours as key: value lines, beside the
 * heading and buttons. The header is a light bar with a status light on the initials.
 *
 * Versus Pixel (agencies: dark first, lime, a monospaced index, huge headlines): Circuito
 * stays light and product-like, for a client who wants to see what is included and who
 * answers when something breaks.
 */
const design = {
  id: "circuito",
  nome: { pt: "Circuito", en: "Circuit" },
  descricao: {
    pt: "Limpo e preciso, para informática, assistência técnica, software, startups e agências digitais: azul elétrico e verde de sinal sobre branco frio, letra técnica, a fotografia numa janela de aplicação, os serviços como funcionalidades e o suporte numa consola.",
    en: "Clean and precise, for IT support, software, startups and digital agencies: electric blue and a mint signal on cool white, a technical typeface, the photo in an app window, the services as features and support in a console.",
  },
  tags: { moods: ["trust", "calm", "energetic"], trades: ["profissionais", "eventos-criativos", "educacao"] },
  cabecalho: "terminal",
  rodape: "colunas",
  letras: { titulos: "spacegrotesk", corpo: "inter" },
  cores: { principal: "#2450D6", titulos: "#0E1630", destaque: "#5FE0B7", fundo: "#F5F7FB", texto: "#3A445E" },
  forma: { cantos: "suaves", botoes: "cheio", densidade: "normal", titulos: "circuito" },
  layouts: {
    hero: "ecra",
    numeros: "metricas",
    servicos: "funcionalidades",
    "porque-nos": "passos",
    galeria: "grelha",
    testemunhos: "cartoes",
    blog: "cartoes",
    perguntas: "acordeao",
    contactos: "suporte",
    historia: "faixa",
  },
};

export default design;
