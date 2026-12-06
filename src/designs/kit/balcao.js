/**
 * Balcão: trustworthy, sober and precise, for lawyers, accountants, insurance brokers,
 * estate agents and consultants. Navy and ink on a cool off-white with one restrained
 * brass accent; a text serif with authority (Source Serif 4) over a crisp sans (Inter);
 * a strong grid and generous whitespace. A thin strip over the header carries the
 * professional registration and the phone; the hero states the case beside a framed photo
 * over a credentials bar (registration number, years in practice); services are numbered
 * practice areas that open for the detail; the contact section is an office card with the
 * address, the direct lines and the hours. Every section head is ruled like a report.
 */
const design = {
  id: "balcao",
  nome: { pt: "Balcão", en: "Counter" },
  descricao: {
    pt: "Sóbrio e de confiança, para advogados, contabilistas, mediadores de seguros, imobiliárias e consultores: azul-marinho e latão, títulos numa serifa com autoridade, a inscrição profissional sempre à vista, áreas de prática numeradas e um cartão de escritório com morada e horário.",
    en: "Sober and trustworthy, for lawyers, accountants, insurance brokers, estate agents and consultants: navy and brass, headings in a serif with authority, the professional registration always in view, numbered practice areas and an office card with the address and hours.",
  },
  tags: { moods: ["trust", "elegant", "calm"], trades: ["profissionais", "seguros-financas"] },
  cabecalho: "balcao",
  rodape: "colunas",
  letras: { titulos: "sourceserif", corpo: "inter" },
  cores: { principal: "#1E3A5F", titulos: "#121B29", destaque: "#B38E55", fundo: "#F6F6F3", texto: "#333B48" },
  forma: { cantos: "retos", botoes: "cheio", densidade: "arejada", titulos: "balcao" },
  layouts: {
    hero: "credenciais",
    numeros: "filete",
    servicos: "areas",
    "porque-nos": "lista",
    galeria: "grelha",
    testemunhos: "notas",
    blog: "lista",
    perguntas: "colunas",
    contactos: "gabinete",
    historia: "linha",
  },
};

export default design;
