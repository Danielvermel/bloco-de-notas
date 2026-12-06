/**
 * Arranjo: compact and to the point, for laundries and dry cleaners, tailors and
 * alterations, shoe repairs and key cutting, phone and computer repairs and other small
 * counter trades. Cherry-thread red and a pale aqua ticket on off-white; Rubik (sturdy, with
 * softened corners) over Inter, compact spacing. The recurring motif is the counter ticket
 * and the stitch: the header's numbered ticket tag and stitched edge, prices on tear-off
 * tickets, a stitched underline.
 *
 * Hours come first. The hero puts today's hours ("Aberto agora"), the week's hours and the
 * phone in a counter card beside the headline, the labels as the jobs it takes ("Bainhas",
 * "Solas", "Ecrãs"), the photo kept small. The services are tear-off tickets ("Senhas"):
 * the price large on the stub, the turnaround read from the text ("24 h", "Na hora") as a
 * clock chip and "Perguntar" by WhatsApp with the job named. The contacts ("Recolha") are the
 * drop-off counter: the hours table first, then the address and phone, and "Envie uma
 * fotografia por WhatsApp" for a quote.
 *
 * Versus Oficina (plumbers: slate and yellow, a hotline strip) and Zelo (home services:
 * green, shields, areas covered): Arranjo is a shop counter people walk into: when it is
 * open, what it costs and when it is ready.
 */
const design = {
  id: "arranjo",
  nome: { pt: "Arranjo", en: "Mend" },
  descricao: {
    pt: "Compacto e direto, para lavandarias, costureiras e arranjos, sapateiros, chaves e reparação de telemóveis: vermelho de linha e senha azul-clara, o horário de hoje primeiro, os preços em senhas destacáveis com o prazo de entrega e o balcão de recolha.",
    en: "Compact and to the point, for laundries, tailors and alterations, shoe repairs, keys and phone repairs: thread red and a pale aqua ticket, today's hours first, prices on tear-off tickets with the turnaround and the drop-off counter.",
  },
  tags: { moods: ["trust", "energetic", "warm"], trades: ["servicos-pessoais", "comercio", "oficios"] },
  cabecalho: "senha",
  rodape: "banda",
  letras: { titulos: "rubik", corpo: "inter" },
  cores: { principal: "#A8323F", titulos: "#1F1B24", destaque: "#A6DCD0", fundo: "#F7F5F0", texto: "#3E3A43" },
  forma: { cantos: "suaves", botoes: "cheio", densidade: "compacta", titulos: "arranjo" },
  layouts: {
    hero: "postigo",
    numeros: "contadores",
    servicos: "senhas",
    "porque-nos": "lista",
    galeria: "quadrados",
    testemunhos: "cartoes",
    blog: "lista",
    perguntas: "colunas",
    contactos: "recolha",
    historia: "linha",
  },
};

export default design;
