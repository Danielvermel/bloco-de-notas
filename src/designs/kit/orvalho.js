/**
 * Orvalho: soft and polished, for beauty salons, nail bars, spas and massage, aesthetic
 * clinics, make-up artists and brow and lash studios. Powder pink, plum and a nude page;
 * fine, airy headings (Josefin Sans at 400) over Nunito; rounded cards, pill buttons and
 * the arch as the recurring shape (the hero's mirror, the featured treatment's photo, the
 * booking panel's top, the team's photos), with a few dewdrops on the glass.
 *
 * The hero is the photo in a tall arched mirror with a thin outline offset behind it and a
 * small card with today's hours and the phone on its edge; the labels are soft pills. The
 * services are a treatment menu (each treatment's duration read from its text, the price
 * and a "Marcar" link that opens WhatsApp with the treatment named) in a soft card beside
 * an arched photo; the contacts are a blush booking panel with "Marcar por WhatsApp" in one
 * tap beside the hours and the address. The header is a floating pill with the initials in
 * a petal and links underlined in blush.
 *
 * Versus Atelier (aesthetics as luxury: a high-contrast serif, bronze and cream, gallery-like)
 * and Navalha (barbers: dark, Oswald capitals, a barber pole), Orvalho is light, pink and
 * gentle; versus Alento (clinics: clinical blue, booking cards), it is softer and built
 * around a treatment menu and WhatsApp booking.
 */
const design = {
  id: "orvalho",
  nome: { pt: "Orvalho", en: "Dew" },
  descricao: {
    pt: "Suave e cuidado, para institutos de beleza, unhas, spas e clínicas de estética: rosa-pó, ameixa e nude, letra fina e elegante, tratamentos com a duração e o preço e a marcação por WhatsApp num toque.",
    en: "Soft and polished, for beauty salons, nail bars, spas and aesthetic clinics: powder pink, plum and nude, fine elegant lettering, treatments with duration and price and WhatsApp booking in one tap.",
  },
  tags: { moods: ["elegant", "calm", "warm"], trades: ["beleza", "servicos-pessoais"] },
  cabecalho: "petala",
  rodape: "discreto",
  letras: { titulos: "josefin", corpo: "nunito" },
  cores: { principal: "#8A3B63", titulos: "#2E1A26", destaque: "#F2CBC5", fundo: "#FDF7F5", texto: "#4D3D45" },
  forma: { cantos: "redondos", botoes: "pilula", densidade: "arejada", titulos: "orvalho" },
  layouts: {
    hero: "espelho",
    numeros: "faixa",
    servicos: "tratamentos",
    "porque-nos": "retrato",
    galeria: "mosaico",
    testemunhos: "citacoes",
    blog: "cartoes",
    perguntas: "acordeao",
    contactos: "marcacao",
    historia: "linha",
  },
};

export default design;
