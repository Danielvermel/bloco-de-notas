/**
 * Tribuna: sober and authoritative, for lawyers, solicitors, notaries, accountants and
 * consultants. The page reads like the front page of a broadsheet: ink and warm paper with
 * one claret red, newspaper serif headings (Newsreader) over a plain sans (Inter), thick-
 * and-thin rules over every section, the label in spaced small capitals after a section
 * mark (§), the highlighted word in italic claret, square capital buttons.
 *
 * The header is a masthead (a dateline with the town, "Desde <year>" and the phone, the
 * name large in the serif, a double rule); the hero is a headline across the page with the
 * text set in newspaper columns beside a captioned photo; the practice areas are a
 * numbered dossier index (§ 1, § 2…) with prices on dotted leaders; the figures are the
 * lines of a balance sheet; the contacts are a sheet of letter paper with the particulars
 * in its margin.
 *
 * Versus Balcão (navy and brass, a dark registration strip, report-style section heads)
 * and Editorial (a warm magazine with large photos): Tribuna is a newspaper, all rules,
 * columns and type, with claret as its only colour.
 */
const design = {
  id: "tribuna",
  nome: { pt: "Tribuna", en: "Tribune" },
  descricao: {
    pt: "Sóbrio e com autoridade, para advogados, solicitadores, contabilistas e consultores: tinta, papel e um vermelho-bordéu, títulos de jornal em serifa, áreas de prática como um índice e a primeira página como uma manchete.",
    en: "Sober and authoritative, for lawyers, solicitors, accountants and consultants: ink, paper and a claret red, newspaper serif headlines, practice areas as an index and the front page as a headline.",
  },
  tags: { moods: ["trust", "elegant"], trades: ["profissionais", "seguros-financas"] },
  cabecalho: "jornal",
  rodape: "colunas",
  letras: { titulos: "newsreader", corpo: "inter" },
  cores: { principal: "#7A1F2B", titulos: "#1B1716", destaque: "#DCCBA3", fundo: "#FBF9F4", texto: "#3D3734" },
  forma: { cantos: "retos", botoes: "cheio", densidade: "arejada", titulos: "tribuna" },
  layouts: {
    hero: "manchete",
    numeros: "balanco",
    servicos: "dossie",
    "porque-nos": "lista",
    galeria: "grelha",
    testemunhos: "destaque",
    blog: "lista",
    perguntas: "colunas",
    contactos: "minuta",
    historia: "linha",
  },
};

export default design;
