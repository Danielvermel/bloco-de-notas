/**
 * Pixel: confident, contemporary and dark first, for tech and digital agencies, studios,
 * photographers, solar installers and other modern services. A near-black page (the main
 * colour's darkest shade) with one electric accent (the secondary colour), big tight
 * display type and small labels in a monospaced face, grid lines and a soft glow drawn in
 * CSS (src/styles/designs/pixel.css). A numbered menu, an oversized headline with the
 * services running past in a marquee, services as numbered modules that light up, the
 * figures as a large metrics strip and a bold "let's talk" contact block.
 *
 * The page is dark through the same variables as the "escura" section scheme (white
 * headings, the footer-text shade for text, the accent for links on the darkest shade),
 * so every pair it draws is one the build already checks. The client's own background
 * colour (`fundo`) is the light of the "clara" scheme, for a light section among the dark.
 */
const design = {
  id: "pixel",
  nome: { pt: "Pixel", en: "Pixel" },
  descricao: {
    pt: "Confiante e atual, escuro de raiz: quase preto com uma cor elétrica, títulos enormes e apertados, grelha e brilho subtis, serviços em módulos numerados, números grandes e um bloco «vamos falar». Para agências, estúdios, fotógrafos e serviços modernos.",
    en: "Confident and contemporary, dark first: near-black with one electric accent, huge tight headlines, subtle grid and glow, services as numbered modules, big metrics and a bold \"let's talk\" block. For agencies, studios, photographers and modern services.",
  },
  tags: { moods: ["bold", "energetic"], trades: ["profissionais", "eventos-criativos", "construcao"] },
  cabecalho: "indice",
  rodape: "colunas",
  letras: { titulos: "bricolage", corpo: "inter" },
  cores: { principal: "#34336A", titulos: "#0B0B14", destaque: "#C6FF3D", fundo: "#F4F4EF", texto: "#3A3A48" },
  forma: { cantos: "retos", botoes: "cheio", densidade: "normal", titulos: "pixel" },
  layouts: {
    hero: "letreiro",
    numeros: "metricas",
    servicos: "modulos",
    "porque-nos": "lista",
    galeria: "grelha",
    testemunhos: "cartoes",
    blog: "lista",
    perguntas: "colunas",
    contactos: "conversa",
    historia: "faixa",
  },
};

export default design;
