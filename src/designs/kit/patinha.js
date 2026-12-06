/**
 * Patinha: cheerful and caring, for vets, pet grooming, pet hotels, dog walkers, trainers and
 * pet shops. A deep teal-blue, a sunny orange and cream; Grandstander (chunky and friendly)
 * over Nunito, round corners, pill buttons. The recurring motif is the paw print and the
 * collar tag: a trail of paws, a bone-shaped name tag, a collar band.
 *
 * The hero holds the photo in a round blob with a trail of paw prints and a collar tag with
 * today's hours; the labels are small paw badges. The services are care cards, each led by a
 * paw icon, with the price, an "Urgência" badge for urgent services and "Marcar" by WhatsApp
 * with the service named. The contacts put the emergency line first: a large phone on a
 * bright panel, then the hours and the address. The header is a cream bar over a collar band,
 * the initials on a bone-shaped tag.
 *
 * Versus Recreio (nurseries: crayon colours, playful shapes) and Alento (clinics: calm and
 * clinical), Patinha is warm and animal-first, with the emergency line always in view.
 */
const design = {
  id: "patinha",
  nome: { pt: "Patinha", en: "Paw" },
  descricao: {
    pt: "Alegre e cuidadoso, para veterinários, banhos e tosquias, hotéis para animais e passeadores: azul-petróleo, laranja-sol e creme, letra redonda e divertida, pegadas, a chapa da coleira com o horário e a linha de urgência à vista.",
    en: "Cheerful and caring, for vets, grooming, pet hotels and dog walkers: petrol blue, sunny orange and cream, round playful lettering, paw prints, a collar tag with the hours and the emergency line in view.",
  },
  tags: { moods: ["warm", "trust", "energetic"], trades: ["animais"] },
  cabecalho: "coleira",
  rodape: "ondas",
  letras: { titulos: "grandstander", corpo: "nunito" },
  cores: { principal: "#145B6E", titulos: "#132A31", destaque: "#F4A43B", fundo: "#FFF9F0", texto: "#3D4B50" },
  forma: { cantos: "redondos", botoes: "pilula", densidade: "normal", titulos: "patinha" },
  layouts: {
    hero: "pegadas",
    numeros: "selos",
    servicos: "cuidados",
    "porque-nos": "cartoes",
    galeria: "polaroides",
    testemunhos: "baloes",
    blog: "cartoes",
    perguntas: "cartoes",
    contactos: "urgencia",
    historia: "linha",
  },
};

export default design;
