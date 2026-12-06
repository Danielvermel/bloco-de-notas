/**
 * Rodagem: bold and practical, for garages and mechanics, tyre shops, servicing, bodywork
 * and paint, car washes and car electrics. Signal red, graphite and chrome on a light grey
 * page; narrow technical headings (Saira narrowed on its width axis), upper case; number
 * plates as the recurring motif (the header's mark, the eyebrow, the hero's line, the phone)
 * and a thin chequered strip like the flag at the end of a lap.
 *
 * The hero is a graphite panel with the photo to the right edge, the line about the
 * business on a number plate, a huge headline with the highlighted word on a red block and
 * the selling points as dashboard lights; the figures sit in odometer windows; the services
 * are a service menu (what each includes, the time it takes, the price on a hanging tag);
 * the contacts are the drop-off desk, the phone on a plate beside a graphite counter with
 * the hours and where to leave the car. The header is a graphite bar over a chequered strip.
 *
 * Versus Oficina (home trades: slate and yellow, upright industrial capitals, a hotline and
 * a ruled price board) and Pulso (gyms: slanted headings, diagonal cuts, an orange accent,
 * plans and a timetable): Rodagem is red and chrome, narrow and upright, and built around
 * the car itself: plates, odometers, a service menu and a drop-off desk.
 */
const design = {
  id: "rodagem",
  nome: { pt: "Rodagem", en: "Mileage" },
  descricao: {
    pt: "Forte e prático, para oficinas, pneus, revisões, chapa e pintura e lavagens: vermelho de sinal, grafite e cromado, letra técnica e estreita, preços à vista como numa tabela de revisões e a marcação em dois toques.",
    en: "Bold and practical, for garages, tyres, servicing, bodywork and car washes: signal red, graphite and chrome, narrow technical lettering, prices up front like a service menu and booking in two taps.",
  },
  tags: { moods: ["bold", "trust", "energetic"], trades: ["automovel", "oficios"] },
  cabecalho: "xadrez",
  rodape: "banda",
  letras: { titulos: "saira", corpo: "inter" },
  cores: { principal: "#B8241B", titulos: "#14171C", destaque: "#D5DBE2", fundo: "#F4F5F6", texto: "#383D45" },
  forma: { cantos: "retos", botoes: "cheio", densidade: "normal", titulos: "rodagem" },
  layouts: {
    hero: "matricula",
    numeros: "odometro",
    servicos: "revisao",
    "porque-nos": "painel",
    galeria: "mosaico",
    testemunhos: "cartoes",
    blog: "cartoes",
    perguntas: "colunas",
    contactos: "rececao",
    historia: "linha",
  },
};

export default design;
