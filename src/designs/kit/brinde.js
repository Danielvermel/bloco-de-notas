/**
 * Brinde: festive and refined, for weddings, event venues and wedding planners, DJs, bands
 * and entertainers, and catering. Midnight blue, champagne and ivory; Playfair Display (a
 * high-contrast invitation serif, upright) over Manrope; airy spacing. The recurring motif
 * is the printed invitation: an ivory card framed by a fine double champagne rule with a
 * flourish in each corner, small diamonds as separators, and a few flecks of confetti.
 *
 * The hero is the invitation itself, centred over the darkened photo, with the kinds of
 * event as one line between diamonds; the services are the programme of the evening on an
 * ivory card, each with its price between short rules and a "Pedir proposta" link that
 * opens WhatsApp naming it; the contacts are "is our date free?": a midnight panel with a
 * large link that opens WhatsApp asking for a date, beside a framed card with the hours and
 * how to get there. The header is a midnight bar with confetti and a champagne rule.
 *
 * Versus Objetiva (photographers: an exhibition of the work, black and white, a portfolio
 * grid and a date enquiry with the months) and Pousada (a quiet guesthouse: terracotta and
 * cream, a stay and rooms), Brinde is a celebration: an invitation, a programme and the
 * question every couple asks first, whether their date is free.
 */
const design = {
  id: "brinde",
  nome: { pt: "Brinde", en: "Toast" },
  descricao: {
    pt: "Festivo e requintado, para casamentos, eventos, DJs, animação e catering: azul-noite, champanhe e marfim, serifa de convite, a entrada como um convite, os serviços como um programa e o pedido de data à mão.",
    en: "Festive and refined, for weddings, events, DJs, entertainers and catering: midnight blue, champagne and ivory, an invitation serif, the front page as an invitation, the services as a programme and the date enquiry to hand.",
  },
  tags: { moods: ["elegant", "warm", "bold"], trades: ["eventos-criativos", "restauracao"] },
  cabecalho: "serpentina",
  rodape: "colunas",
  letras: { titulos: "playfair", corpo: "manrope" },
  cores: { principal: "#2E2D63", titulos: "#17162E", destaque: "#E6C88F", fundo: "#FBF8F3", texto: "#45435A" },
  forma: { cantos: "suaves", botoes: "cheio", densidade: "arejada", titulos: "brinde" },
  layouts: {
    hero: "convite",
    numeros: "filete",
    servicos: "programa",
    "porque-nos": "lista",
    galeria: "escalonada",
    testemunhos: "destaque",
    blog: "cartoes",
    perguntas: "acordeao",
    contactos: "disponibilidade",
    historia: "linha",
  },
};

export default design;
