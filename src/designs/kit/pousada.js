/**
 * Pousada: inviting, relaxed and photographic, for places to stay and visit: local
 * lodging (alojamento local), guesthouses, rural houses, quintas for events and wineries
 * with rooms. Warm white, stone and sage; a light classical serif (Cormorant Garamond)
 * set large over a plain sans, with a travel magazine's spacious rhythm. The hero is a
 * wide photo with a stay bar resting on it (check-in, guests, the booking button), the
 * rooms are cards with a price on the photo and small icons for what each one has, the
 * gallery opens on one large photo with captioned prints beside it, the reasons read as a
 * walk around the place, and the guests' words arrive as postcards.
 */
const design = {
  id: "pousada",
  nome: { pt: "Pousada", en: "Inn" },
  descricao: {
    pt: "Acolhedor e descontraído, para alojamento local, casas de turismo rural, quintas e enoturismo: branco quente, pedra e salva, títulos numa serifa clássica e leve, uma fotografia larga com a barra da estadia, quartos em cartões e as palavras dos hóspedes como postais.",
    en: "Inviting and relaxed, for holiday lets, rural guesthouses, quintas and wineries with rooms: warm white, stone and sage, headings in a light classical serif, a wide photo with a stay bar, rooms as cards and guests' words as postcards.",
  },
  tags: { moods: ["warm", "calm", "elegant"], trades: ["alojamento", "eventos-criativos", "restauracao"] },
  cabecalho: "pousada",
  rodape: "colunas",
  letras: { titulos: "cormorant", corpo: "hanken" },
  cores: { principal: "#4F6A55", titulos: "#25302A", destaque: "#D9CBAE", fundo: "#FBFAF6", texto: "#51564F" },
  forma: { cantos: "suaves", botoes: "pilula", densidade: "arejada", titulos: "pousada" },
  layouts: {
    hero: "estadia",
    numeros: "filete",
    servicos: "quartos",
    "porque-nos": "roteiro",
    galeria: "revista",
    testemunhos: "postais",
    blog: "cartoes",
    perguntas: "colunas",
    contactos: "centrado",
    historia: "linha",
  },
};

export default design;
