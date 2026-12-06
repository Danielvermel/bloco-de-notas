/**
 * The trade blocks and library kinds this site offers on its home page, with labels and
 * starting texts for a tutoring centre. The page model (./page.js, SITE-CONTRACT 6d) lists
 * them among the section kinds a client may add; ExtraSection.astro draws them.
 *
 * `defaults` is what a new section starts with (the CMS reads it from the preview's
 * #cms-page-sections manifest). Before the page model these kinds were the section library
 * (home.json `seccoesExtra`, SITE-CONTRACT 6c); that list is now part of `seccoes`.
 */
import { BLOCK_OF_KIND, BLOCK_SECTION_TYPES } from "./blocks.js";
import { interesses } from "./site.js";

export { BLOCK_OF_KIND };

// The file the home page's sections live in, and the list (ExtraSection.astro's fallback
// keys; the page model passes each section's own keys).
export const SECTIONS_FILE = "src/content/pages/home.json";
export const SECTIONS_PATH = "seccoes";

// The trade blocks this site offers, with labels and starting texts for a tutoring centre
// (Bloco de Notas: negocio.json, familia "educacao"). Only these are in the CMS's picker,
// and .pages.yml has a block for each: the CMS adds a section only when both list its kind.
// `defaults` replace the kit's (written for trades in general) key by key.
const CONTACT_BUTTON = { texto: "Pedir informações", estilo: "principal", destino: { tipo: "seccao", seccao: "contactos" } };
const SITE_BLOCKS = {
  "horario-cursos": {
    label: "Horários e turmas",
    description: "Turmas ou serviços: anos de escolaridade, dias e horas, valor e um botão para pedir informações.",
    defaults: {
      titulo: "Horários",
      rotuloNivel: "Anos",
      rotuloHorario: "Horário",
      rotuloValor: "Valor",
      cursos: [{ nome: "Apoio ao estudo", nivel: "1.º ao 4.º ano", horario: "Segunda a sexta, depois das aulas", preco: "", texto: "", botoes: [CONTACT_BUTTON] }],
    },
  },
  equipa: {
    label: "Equipa",
    description: "Os professores e a equipa: nome, função e fotografia.",
    defaults: { titulo: "A nossa equipa" },
  },
  processo: {
    label: "Como funciona",
    description: "Os passos até começar, por ordem, e o compromisso com os pais.",
    defaults: {
      titulo: "Como funciona",
      passos: [
        { titulo: "Contacto", texto: "Fale connosco por telefone, WhatsApp ou email." },
        { titulo: "Visita", texto: "Venha conhecer o espaço e a equipa, sem compromisso." },
        { titulo: "Início", texto: "Combinamos os serviços e o horário do seu filho." },
      ],
      garantiaTitulo: "Comunicação com os pais",
      garantiaTexto: "Feedback regular sobre o progresso dos seus filhos.",
    },
  },
  "tabela-precos": {
    label: "Tabela de valores",
    description: "Valores por grupos de serviços, com a duração ou a frequência.",
    defaults: {
      titulo: "Valores",
      grupos: [{ nome: "Apoio ao estudo", precos: [{ nome: "Mensalidade", duracao: "", preco: "Valor", nota: "" }] }],
    },
  },
  credenciais: {
    label: "Certificações e parcerias",
    description: "Certificações, licenças e associações, com número de registo, logótipo e link para verificar.",
    defaults: { titulo: "Certificações e parcerias" },
  },
  "pedido-orcamento": {
    label: "Pedido de informações",
    description: "Um formulário para os pais pedirem informações ou marcarem uma visita: nome, telefone, email, serviço e mensagem.",
    defaults: {
      titulo: "Peça informações",
      intro: "Conte-nos o ano de escolaridade e o que procura. Entramos em contacto consigo.",
      rotuloLocalidade: "Localidade",
      rotuloMensagem: "Ano de escolaridade e o que procura",
      rotuloEnviar: "Enviar pedido",
      pedirFotos: false,
      // The same choices as the Contactos form: the services, a visit, other.
      opcoesServico: interesses.map((texto) => ({ texto })),
    },
  },
  // F6 Formulários: a form built field by field (the CMS's form editor), to the same
  // Formspree inbox as the Contactos form (forms.js FORM_ACTION).
  formulario: {
    description: "Um formulário à medida: pedido de informações, inscrição, marcação de visita ou novidades.",
    defaults: {
      formulario: "informacoes",
      titulo: "Peça informações",
      intro: "Conte-nos o ano de escolaridade e o que procura. Entramos em contacto consigo.",
      rotuloEnviar: "Enviar pedido",
    },
  },
  // F7 Incorporações
  mapa: { description: "Um mapa do Google Maps ou do OpenStreetMap com a morada do centro, que só carrega quando o visitante clica.", defaults: {} },
  video: { description: "Um vídeo do YouTube ou do Vimeo (uma visita ao espaço, uma mensagem aos pais), que só carrega quando o visitante clica.", defaults: {} },
  marcacoes: { label: "Marcações online", description: "A agenda online do centro (Calendly, Cal.com, Google), para os pais marcarem uma visita ou uma reunião.", defaults: {} },
  avaliacoes: { description: "Avaliações de pais no Google ou no Facebook, com a nota sobre como as verifica.", defaults: {} },
  "redes-sociais": { description: "Ligações para as páginas do centro no Instagram e no Facebook.", defaults: {} },
  // Eventos (src/data/events.js): open days, workshops, holiday camps; past ones leave by themselves.
  eventos: {
    description: "Dias abertos, workshops, ateliês de férias e reuniões de pais, com dia, hora e local. Os que já passaram saem da lista sozinhos.",
    defaults: {
      titulo: "Próximos eventos",
      eventos: [
        { nome: "Dia aberto", inicio: "2027-06-12", horaInicio: "10:00", fim: "", horaFim: "13:00", local: "No centro", preco: "", entradaLivre: true, texto: "Venha conhecer o espaço e a equipa, com os seus filhos.", imagem: "", alt: "", linkEvento: "" },
        { nome: "Ateliê de férias", inicio: "2027-07-03", horaInicio: "", fim: "", horaFim: "", local: "", preco: "", entradaLivre: false, texto: "", imagem: "", alt: "", linkEvento: "" },
      ],
      rotuloLink: "Inscrições",
    },
  },
  // Ficheiros para descarregar (src/data/ficheiros.js): files uploaded in the CMS.
  ficheiros: {
    description: "Fichas de inscrição, tabelas de valores, calendários e regulamentos em PDF, Word, Excel, ZIP ou imagem.",
    defaults: { titulo: "Documentos", ficheiros: [{ titulo: "Ficha de inscrição", descricao: "", ficheiro: "" }] },
  },
  // A nossa história (Teialoom 2.33, G8): the centre's milestones on a timeline; two layouts
  // (blocks.js HISTORIA_LAYOUTS), each design names one (src/designs/<id>.js layouts.historia).
  historia: {
    description: "Os marcos do centro numa linha do tempo: quando abriu, o que mudou e onde está hoje, com um texto curto e uma fotografia.",
    defaults: {
      titulo: "A nossa história",
      intro: "Como o centro nasceu e cresceu, com os alunos e as famílias.",
      marcos: [
        { quando: "O início", titulo: "Abrimos as portas", texto: "Conte como e quando o centro começou.", imagem: "", alt: "" },
        { quando: "Depois", titulo: "Mais alunos, mais anos", texto: "Conte o que mudou: novos anos de escolaridade, novos serviços, novos professores.", imagem: "", alt: "" },
        { quando: "Hoje", titulo: "Ao lado das famílias", texto: "Conte o que o centro é hoje.", imagem: "", alt: "" },
      ],
    },
  },
  // Contagem decrescente (Teialoom 2.33, G7): a countdown to a day and time (src/data/contagem.js).
  contagem: {
    description: "Uma contagem decrescente até ao dia e à hora que escolher: o fim das inscrições, um dia aberto ou o início das aulas.",
    defaults: {
      titulo: "Inscrições abertas",
      intro: "",
      rotuloContagem: "As inscrições fecham em",
      dataFim: "2027-09-01",
      horaFim: "",
      aoAcabar: "texto",
      textoFim: "As inscrições deste período já fecharam. Fale connosco para saber se ainda há vagas.",
      botoes: [CONTACT_BUTTON],
    },
  },
  // Marcações (src/data/booking.js): a visit or a session, asked by WhatsApp, SMS or email.
  "pedido-marcacao": {
    description: "Visitas, reuniões e sessões com duração e valor, o horário do centro e um pedido de marcação por WhatsApp, SMS ou email.",
    defaults: {
      titulo: "Marque uma visita",
      intro: "Escolha o que precisa, o dia e a hora que prefere. Respondemos com a confirmação.",
      servicosMarcacao: [
        { nome: "Visita ao centro", duracao: "30", preco: "", texto: "Conheça o espaço e a equipa, sem compromisso.", imagem: "", alt: "", linkMarcacoes: "" },
        { nome: "Reunião com os pais", duracao: "45", preco: "", texto: "", imagem: "", alt: "", linkMarcacoes: "" },
      ],
    },
  },
};

/** The trade blocks this site offers, with this site's labels and starting texts. */
export const TRADE_KINDS = BLOCK_SECTION_TYPES.filter((t) => t.tipo in SITE_BLOCKS).map((t) => ({
  ...t,
  ...SITE_BLOCKS[t.tipo],
  defaults: { ...t.defaults, ...SITE_BLOCKS[t.tipo].defaults },
}));

/** This site's starting texts for the library kinds (replacing the kit's key by key). */
export const LIBRARY_DEFAULTS = {
  "texto-imagem": { imagem: "/img/sala-de-estudo.webp", alt: "Sala de estudo com mesas de trabalho, quadro e boa luz natural" },
  cta: { texto: "Fale connosco e marque uma visita." },
};

export const sectionId = (item, index) => (item && typeof item.id === "string" && item.id.trim()) || `seccao-${index + 1}`;
