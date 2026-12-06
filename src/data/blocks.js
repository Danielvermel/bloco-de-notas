/**
 * Trade blocks for the section library (Teialoom, ROADMAP Phase 3). The building blocks
 * the first twelve trades need (docs/trade-taxonomy.md section 20), as section kinds a
 * client adds between the designed sections, like the kinds in sections.js.
 *
 * Each kind has:
 *   tipo, label, description, thumb, defaults   as in sections.js (the CMS's picker)
 *   block                                       its BlockId in the CMS (lib/trades/types.ts)
 *   shape                                       the fields of its JSON, checked by
 *                                               validateSection() and by the CMS's selftest
 *                                               against site-kit/pages.yml
 *
 * Pure: no content imports (only the embed rules, ./embeds.js, the booking rules, ./booking.js, the event rules, ./events.js, and the download rules, ./ficheiros.js, and the countdown rules, ./contagem.js, all plain), so the CMS's
 * tests read it as is. Field names at the top of a kind
 * never reuse an older kind's name with another meaning (the CMS finds a section's field
 * by name across the kinds), which is why the optional introduction is `intro`, not `texto`.
 */

// ---- Field specs -------------------------------------------------------------------------
//   "text"     a string that must not be empty          "text?"  a string, may be empty
//   "image"    a photo path that must be set            "image?" a photo path, may be empty
//   "alt"      a photo description that must be set     "alt?"   required only when the
//                                                                sibling photo is set
//   "url?"     empty, or an https:, http:, mailto: or tel: link
//   "bool?"    true or false
//   "date"     a day, YYYY-MM-DD (.pages.yml type: date)  "date?" a day, may be empty
//   "select:a|b"   one of the values
//   "buttons"  a button group (SITE-CONTRACT 7)
//   list(shape, min, max)   a list of objects of that shape
export const list = (shape, min = 1, max = 12) => ({ list: shape, min, max });

import { embedProblem, PLACE_ID, REVIEW_RATINGS, REVIEW_SOURCES, socialOf } from "./embeds.js";
import { eventProblems } from "./events.js";
import { BOOKING_CHANNELS, BOOKING_DAYS, BOOKING_DURATIONS, BOOKING_NOTICE, BOOKING_RANGE, BOOKING_STEPS, hoursProblems } from "./booking.js";
import { downloadPathProblem } from "./ficheiros.js";
import { countdownProblems } from "./contagem.js";

// ---- Formulários (Wix-class F6) ----------------------------------------------------------
// The fields a "formulario" section can ask for. `campo` is the kind of field, `nome` the
// name it is sent under (the leads inbox's column), `rotulo` its label. Everything is
// sent to the site's FORM_ACTION (src/data/forms.js) like the quote form.
export const FORM_FIELD_TYPES = [
  { id: "texto", nome: "Texto curto" },
  { id: "email", nome: "Email" },
  { id: "telefone", nome: "Telefone" },
  { id: "texto-longo", nome: "Texto longo" },
  { id: "escolha", nome: "Escolha (uma opção)" },
  { id: "varias", nome: "Várias escolhas" },
  { id: "data", nome: "Data" },
  { id: "numero", nome: "Número" },
  { id: "ficheiro", nome: "Fotografias" },
  { id: "consentimento", nome: "Consentimento (RGPD)" },
];
export const FORM_LIMITS = { fields: 20, options: 20, label: 200, help: 200, option: 80 };
// A field's name: lower-case letters, digits and hyphens. The leads inbox drops names
// starting with "_" and keeps these for itself.
export const FORM_FIELD_NAME = /^[a-z][a-z0-9-]{0,39}$/;
export const FORM_RESERVED_NAMES = ["website", "formulario", "seccao", "cf-turnstile-response"];
// The form's own name (sent as `formulario`): the inbox's filter and its settings key.
export const FORM_KEY = /^[a-z][a-z0-9-]{0,39}$/;
const FORM_FIELD = {
  campo: `select:${FORM_FIELD_TYPES.map((t) => t.id).join("|")}`,
  nome: "text",
  rotulo: "text",
  obrigatorio: "bool?",
  ajuda: "text?",
  largura: "select:inteira|metade",
  opcoes: list({ texto: "text" }, 0, FORM_LIMITS.options),
};
const field = (campo, nome, rotulo, extra = {}) => ({ campo, nome, rotulo, obrigatorio: false, ajuda: "", largura: "inteira", opcoes: [], ...extra });
const opts = (...items) => items.map((texto) => ({ texto }));
const CONSENT = field("consentimento", "consentimento", "Li e aceito a política de privacidade.", { obrigatorio: true });

// The ready-made forms ("modelos") the CMS's form editor offers. Each sets the form's name,
// texts and fields.
export const FORM_PRESETS = [
  {
    id: "contacto",
    nome: "Contacto",
    descricao: "Nome, email, telefone e mensagem.",
    form: {
      formulario: "contacto",
      titulo: "Fale connosco",
      intro: "Envie-nos uma mensagem. Respondemos assim que possível.",
      rotuloEnviar: "Enviar mensagem",
      nota: "Usamos estes dados apenas para responder à sua mensagem.",
      campos: [
        field("texto", "nome", "Nome", { obrigatorio: true, largura: "metade" }),
        field("email", "email", "Email", { obrigatorio: true, largura: "metade" }),
        field("telefone", "telefone", "Telefone (opcional)"),
        field("texto-longo", "mensagem", "Mensagem", { obrigatorio: true }),
        CONSENT,
      ],
    },
  },
  {
    id: "orcamento",
    nome: "Pedido de orçamento",
    descricao: "O que precisa, onde, com fotografias se quiser.",
    form: {
      formulario: "orcamento",
      titulo: "Peça um orçamento",
      intro: "Diga-nos o que precisa. Respondemos com um orçamento sem compromisso.",
      rotuloEnviar: "Pedir orçamento",
      nota: "Usamos estes dados apenas para responder ao seu pedido.",
      campos: [
        field("texto", "nome", "Nome", { obrigatorio: true, largura: "metade" }),
        field("telefone", "telefone", "Telefone", { obrigatorio: true, largura: "metade" }),
        field("email", "email", "Email", { largura: "metade" }),
        field("texto", "localidade", "Código postal ou localidade", { largura: "metade" }),
        field("escolha", "servico", "Serviço", { opcoes: opts("Reparação", "Instalação", "Manutenção", "Outro") }),
        field("texto-longo", "mensagem", "O que precisa?", { obrigatorio: true }),
        field("ficheiro", "fotos", "Fotografias (opcional)", { ajuda: "Até 5 fotografias." }),
        CONSENT,
      ],
    },
  },
  {
    id: "marcacao",
    nome: "Pedido de marcação",
    descricao: "Serviço, dia e período preferidos.",
    form: {
      formulario: "marcacao",
      titulo: "Peça uma marcação",
      intro: "Escolha o dia que lhe dá jeito. Confirmamos a hora por telefone ou email.",
      rotuloEnviar: "Pedir marcação",
      nota: "A marcação só fica feita depois da nossa confirmação.",
      campos: [
        field("texto", "nome", "Nome", { obrigatorio: true, largura: "metade" }),
        field("telefone", "telefone", "Telefone", { obrigatorio: true, largura: "metade" }),
        field("email", "email", "Email"),
        field("escolha", "servico", "Serviço", { opcoes: opts("Consulta", "Avaliação", "Outro") }),
        field("data", "data", "Dia preferido", { obrigatorio: true, largura: "metade" }),
        field("escolha", "periodo", "Período", { largura: "metade", opcoes: opts("Manhã", "Tarde") }),
        field("texto-longo", "mensagem", "Observações (opcional)"),
        CONSENT,
      ],
    },
  },
  {
    id: "novidades",
    nome: "Subscrever novidades",
    descricao: "Email e consentimento para receber novidades.",
    form: {
      formulario: "novidades",
      titulo: "Receba as nossas novidades",
      intro: "Promoções e notícias, no máximo uma vez por mês.",
      rotuloEnviar: "Subscrever",
      nota: "Pode cancelar a subscrição a qualquer momento.",
      campos: [
        field("texto", "nome", "Nome (opcional)", { largura: "metade" }),
        field("email", "email", "Email", { obrigatorio: true, largura: "metade" }),
        field("consentimento", "consentimento", "Aceito receber novidades por email. Li a política de privacidade.", { obrigatorio: true }),
      ],
    },
  },
];

// Problems a form has beyond its shape: names unique and allowed, options where a choice
// needs them, one photo field and one consent box at most.
export const formProblems = (item, where = "section") => {
  const problems = [];
  if (!item || typeof item !== "object") return problems;
  if (typeof item.formulario === "string" && !FORM_KEY.test(item.formulario)) problems.push(`${where}.formulario: lower-case letters, digits and hyphens, starting with a letter (at most 40)`);
  const campos = Array.isArray(item.campos) ? item.campos : [];
  const seen = new Set();
  let photos = 0;
  let consent = 0;
  campos.forEach((c, i) => {
    if (!c || typeof c !== "object") return;
    const at = `${where}.campos.${i}`;
    const nome = typeof c.nome === "string" ? c.nome : "";
    if (!FORM_FIELD_NAME.test(nome) || FORM_RESERVED_NAMES.includes(nome)) problems.push(`${at}.nome: lower-case letters, digits and hyphens, starting with a letter; not ${FORM_RESERVED_NAMES.join(", ")}`);
    else if (seen.has(nome)) problems.push(`${at}.nome: "${nome}" is used twice`);
    seen.add(nome);
    if ((c.campo === "escolha" || c.campo === "varias") && !(Array.isArray(c.opcoes) && c.opcoes.length)) problems.push(`${at}.opcoes: a choice needs at least one option`);
    if (c.campo === "ficheiro") photos++;
    if (c.campo === "consentimento") consent++;
  });
  if (photos > 1) problems.push(`${where}.campos: at most one photos field`);
  if (consent > 1) problems.push(`${where}.campos: at most one consent box`);
  return problems;
};

const BUTTON = { texto: "text", estilo: "select:principal|contorno", destino: "destination", mostrarNumero: "bool?" };

// Placeholder photo for new sections: a plain light rectangle, replaced by the client.
export const PLACEHOLDER_PHOTO = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'%3E%3Crect width='4' height='3' fill='%23dfe7e4'/%3E%3C/svg%3E";

// Minimum type sizes offered for a regulatory statement (the Banco de Portugal model asks
// for at least 10 points).
export const REGULATORY_SIZES = ["10pt", "11pt", "12pt"];

// ---- Thumbnails (same look as sections.js) ----------------------------------------------
const svg = (body) =>
  `<svg viewBox="0 0 120 72" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="72" rx="6" fill="#f3faf8"/>${body}</svg>`;
const line = (x, y, w, c = "#9fb8b2") => `<rect x="${x}" y="${y}" width="${w}" height="4" rx="2" fill="${c}"/>`;
const box = (x, y, w, h, c = "#cfe6e0", extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${c}"${extra}/>`;
const card = (x, y, w, h) => box(x, y, w, h, "#fff", ' stroke="#cfe6e0"');
const head = line(10, 9, 40, "#1f4e47");
const repeat = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");

// The layouts of "historia" (page.js KINDS takes a trade kind's own `layouts`; the others
// have one). The first is the default when a design names none.
const spine = (i, labels) => `<circle cx="60" cy="${24 + i * 16}" r="3.5" fill="#1f4e47"/>` + (i % 2 ? card(66, 18 + i * 16, 44, 13) + line(70, 22.5 + i * 16, 30, labels) : card(10, 18 + i * 16, 44, 13) + line(14, 22.5 + i * 16, 30, labels));
export const HISTORIA_LAYOUTS = [
  { id: "linha", nome: { pt: "Linha vertical", en: "Vertical line" }, thumb: svg(head + `<rect x="59" y="18" width="2" height="50" fill="#2b8a7a"/>` + repeat(3, (i) => spine(i, "#1f4e47"))) },
  { id: "faixa", nome: { pt: "Faixa horizontal", en: "Horizontal strip" }, thumb: svg(head + `<rect x="10" y="25" width="100" height="2" fill="#2b8a7a"/>` + repeat(3, (i) => `<circle cx="${16 + i * 38}" cy="26" r="3.5" fill="#1f4e47"/>` + card(10 + i * 38, 34, 32, 30) + line(14 + i * 38, 39, 14, "#1f4e47") + line(14 + i * 38, 47, 22) + line(14 + i * 38, 54, 18)) + `<circle cx="96" cy="11" r="5" fill="#fff" stroke="#9fb8b2"/><circle cx="109" cy="11" r="5" fill="#fff" stroke="#9fb8b2"/>`) },
];

export const BLOCK_SECTION_TYPES = [
  {
    tipo: "servicos",
    block: "services",
    label: "Serviços",
    description: "Cartões de serviços, com preço «a partir de» e aviso de urgência, se quiser.",
    thumb: svg(head + repeat(3, (i) => card(10 + i * 34, 20, 30, 42) + line(14 + i * 34, 26, 18, "#1f4e47") + line(14 + i * 34, 34, 22) + line(14 + i * 34, 52, 12, "#2b8a7a")) + box(30, 22, 8, 5, "#f2c94c")),
    shape: {
      titulo: "text", intro: "text?", rotuloPreco: "text?", rotuloUrgente: "text?",
      servicos: list({ titulo: "text", texto: "text?", preco: "text?", urgente: "bool?" }, 1, 12),
    },
    defaults: {
      titulo: "Serviços",
      intro: "",
      rotuloPreco: "A partir de",
      rotuloUrgente: "Urgências",
      servicos: [
        { titulo: "Nome do serviço", texto: "Descreva o serviço numa ou duas frases.", preco: "40 €", urgente: false },
        { titulo: "Outro serviço", texto: "O que inclui e para quem é.", preco: "", urgente: true },
      ],
    },
  },
  {
    tipo: "zonas",
    block: "service-areas",
    label: "Zonas onde trabalha",
    description: "As localidades que serve, cada uma com uma nota curta, se quiser.",
    thumb: svg(head + repeat(2, (r) => repeat(3, (i) => `<circle cx="${16 + i * 34}" cy="${30 + r * 18}" r="4" fill="#2b8a7a"/>` + line(24 + i * 34, 28 + r * 18, 20))) ),
    shape: { titulo: "text", intro: "text?", zonas: list({ nome: "text", texto: "text?" }, 1, 40) },
    defaults: {
      titulo: "Zonas onde trabalhamos",
      intro: "",
      zonas: [
        { nome: "Localidade", texto: "" },
        { nome: "Outra localidade", texto: "Uma nota curta, se quiser." },
      ],
    },
  },
  {
    tipo: "pedido-orcamento",
    block: "quote-form",
    label: "Pedido de orçamento",
    description: "Um formulário: nome, telefone, email, localidade, serviço, mensagem e fotografias.",
    thumb: svg(head + repeat(2, (i) => box(10 + i * 52, 20, 48, 9, "#fff", ' stroke="#cfe6e0"')) + box(10, 33, 100, 9, "#fff", ' stroke="#cfe6e0"') + box(10, 46, 100, 12, "#fff", ' stroke="#cfe6e0"') + box(10, 61, 30, 7, "#1f4e47")),
    shape: {
      titulo: "text", intro: "text?",
      rotuloNome: "text", rotuloTelefone: "text", rotuloEmail: "text", rotuloLocalidade: "text",
      rotuloServico: "text", rotuloEscolha: "text", rotuloMensagem: "text", rotuloFotos: "text",
      rotuloEnviar: "text", nota: "text?", pedirFotos: "bool?",
      opcoesServico: list({ texto: "text" }, 0, 20),
    },
    defaults: {
      titulo: "Peça um orçamento",
      intro: "Diga-nos o que precisa. Respondemos no próprio dia útil.",
      rotuloNome: "Nome",
      rotuloTelefone: "Telefone",
      rotuloEmail: "Email",
      rotuloLocalidade: "Código postal ou localidade",
      rotuloServico: "Serviço",
      rotuloEscolha: "Escolha um serviço",
      rotuloMensagem: "O que precisa?",
      rotuloFotos: "Fotografias (opcional)",
      rotuloEnviar: "Pedir orçamento",
      nota: "Usamos estes dados apenas para responder ao seu pedido.",
      pedirFotos: true,
      opcoesServico: [],
    },
  },
  {
    tipo: "urgencias",
    block: "emergency",
    label: "Urgências",
    description: "Uma faixa forte com o telefone para urgências e o horário.",
    thumb: svg(box(8, 14, 104, 44, "#b42318") + line(18, 24, 50, "#fff") + line(18, 34, 36, "#fde2e0") + box(76, 30, 28, 12, "#fff")),
    shape: { titulo: "text", intro: "text?", horario: "text?", botoes: "buttons" },
    defaults: {
      titulo: "Urgências",
      intro: "Fugas, avarias e outras situações que não podem esperar.",
      horario: "Todos os dias, 24 horas",
      botoes: [{ texto: "Ligar agora", estilo: "principal", destino: { tipo: "telefone" }, mostrarNumero: true }],
    },
  },
  {
    tipo: "antes-depois",
    block: "before-after",
    label: "Antes e depois",
    description: "Pares de fotografias para comparar, com um controlo deslizante.",
    thumb: svg(head + box(10, 20, 100, 44, "#cfe6e0") + `<rect x="60" y="20" width="50" height="44" rx="4" fill="#8cc5b8"/><rect x="59" y="18" width="2" height="48" fill="#1f4e47"/><circle cx="60" cy="42" r="5" fill="#fff" stroke="#1f4e47"/>`),
    shape: {
      titulo: "text", intro: "text?", rotuloAntes: "text", rotuloDepois: "text", modo: "select:deslizar|lado-a-lado",
      comparacoes: list({ legenda: "text?", antes: "image", altAntes: "alt", depois: "image", altDepois: "alt" }, 1, 8),
    },
    defaults: {
      titulo: "Antes e depois",
      intro: "",
      rotuloAntes: "Antes",
      rotuloDepois: "Depois",
      modo: "deslizar",
      comparacoes: [{ legenda: "", antes: PLACEHOLDER_PHOTO, altAntes: "Antes da obra", depois: PLACEHOLDER_PHOTO, altDepois: "Depois da obra" }],
    },
  },
  {
    tipo: "projetos",
    block: "projects",
    label: "Projetos",
    description: "Trabalhos feitos: título, local, serviço, data e fotografias.",
    thumb: svg(head + repeat(2, (i) => card(10 + i * 52, 18, 48, 48) + box(13 + i * 52, 21, 42, 24) + line(14 + i * 52, 50, 28, "#1f4e47") + line(14 + i * 52, 58, 20))),
    shape: {
      titulo: "text", intro: "text?",
      projetos: list({ titulo: "text", local: "text?", servico: "text?", data: "text?", texto: "text?", fotos: list({ src: "image", alt: "alt" }, 1, 8) }, 1, 12),
    },
    defaults: {
      titulo: "Projetos",
      intro: "",
      projetos: [
        { titulo: "Nome do projeto", local: "Localidade", servico: "Serviço", data: "2026", texto: "O que foi feito, em poucas palavras.", fotos: [{ src: PLACEHOLDER_PHOTO, alt: "Descreva a fotografia" }] },
      ],
    },
  },
  {
    tipo: "credenciais",
    block: "accreditations",
    label: "Certificações e registos",
    description: "Alvarás, certificações, associações e números de registo, com logótipo e link para verificar.",
    thumb: svg(head + repeat(3, (i) => `<circle cx="${24 + i * 36}" cy="36" r="10" fill="#cfe6e0"/>` + line(12 + i * 36, 52, 24, "#1f4e47") + line(16 + i * 36, 60, 16))),
    shape: {
      titulo: "text", intro: "text?", rotuloVerificar: "text?",
      credenciais: list({ nome: "text", numero: "text?", logo: "image?", alt: "alt?", url: "url?" }, 1, 12),
    },
    defaults: {
      titulo: "Certificações e registos",
      intro: "",
      rotuloVerificar: "Verificar",
      credenciais: [{ nome: "Nome da certificação ou associação", numero: "N.º 00000", logo: "", alt: "", url: "" }],
    },
  },
  {
    tipo: "declaracao-regulatoria",
    block: "accreditations",
    label: "Informação regulatória",
    description: "Texto obrigatório, por exemplo o modelo do Banco de Portugal, mostrado exatamente como escrito.",
    thumb: svg(head + box(10, 18, 100, 48, "#fff", ' stroke="#9fb8b2"') + repeat(5, (i) => line(16, 24 + i * 8, i % 2 ? 70 : 86, i % 2 ? "#9fb8b2" : "#1f4e47"))),
    shape: {
      titulo: "text", tamanhoMinimo: `select:${REGULATORY_SIZES.join("|")}`,
      paragrafos: list({ rotulo: "text?", texto: "text" }, 1, 40),
    },
    // The fields of the Banco de Portugal model for credit intermediaries' websites. The
    // fixed statements must be copied word for word from the model; the defaults only
    // say where each one goes.
    defaults: {
      titulo: "Informação aos consumidores relativa à atividade de intermediário de crédito",
      tamanhoMinimo: "10pt",
      paragrafos: [
        { rotulo: "Nome ou firma:", texto: "Como consta do registo" },
        { rotulo: "Domicílio profissional ou sede:", texto: "Morada" },
        { rotulo: "N.º de registo no Banco de Portugal:", texto: "0000" },
        { rotulo: "Telefone:", texto: "+351 000 000 000" },
        { rotulo: "Email:", texto: "geral@exemplo.pt" },
        { rotulo: "Categoria:", texto: "Intermediário de crédito vinculado" },
        { rotulo: "Mutuantes:", texto: "Denominação social completa de cada mutuante" },
        { rotulo: "Exclusividade:", texto: "Sim / Não" },
        { rotulo: "Serviços de intermediação de crédito:", texto: "Como no modelo" },
        { rotulo: "Serviços de consultoria:", texto: "Como no modelo" },
        { rotulo: "Entidade que garante a responsabilidade civil:", texto: "Seguradora" },
        { rotulo: "N.º das apólices:", texto: "0000" },
        { rotulo: "Validade das apólices:", texto: "dd/mm/aaaa" },
        { rotulo: "", texto: "Copie aqui, palavra por palavra, a frase do modelo sobre a consulta do registo no Portal do Cliente Bancário." },
        { rotulo: "", texto: "Copie aqui a frase do modelo sobre a proibição de receber ou entregar valores (artigo 46.º do regime aprovado pelo Decreto-Lei n.º 81-C/2017)." },
        { rotulo: "", texto: "Copie aqui a frase do modelo sobre a supervisão pelo Banco de Portugal." },
      ],
    },
  },
  {
    tipo: "equipa",
    block: "team",
    label: "Equipa",
    description: "As pessoas: nome, função, n.º de registo profissional e fotografia.",
    thumb: svg(head + repeat(3, (i) => `<circle cx="${26 + i * 34}" cy="32" r="10" fill="#cfe6e0"/>` + line(14 + i * 34, 48, 24, "#1f4e47") + line(17 + i * 34, 56, 18))),
    shape: {
      titulo: "text", intro: "text?",
      pessoas: list({ nome: "text", funcao: "text?", registo: "text?", foto: "image?", alt: "alt?", texto: "text?" }, 1, 24),
    },
    defaults: {
      titulo: "Equipa",
      intro: "",
      pessoas: [{ nome: "Nome", funcao: "Função", registo: "", foto: "", alt: "", texto: "" }],
    },
  },
  {
    tipo: "processo",
    block: "process",
    label: "Como trabalhamos",
    description: "Os passos, por ordem, e a garantia que dá.",
    thumb: svg(head + repeat(3, (i) => `<circle cx="${20 + i * 34}" cy="30" r="7" fill="#1f4e47"/><text x="${17.5 + i * 34}" y="33.5" font-size="9" fill="#fff" font-family="Arial">${i + 1}</text>` + line(10 + i * 34, 44, 26)) + box(10, 54, 100, 12, "#f2c94c")),
    shape: {
      titulo: "text", intro: "text?",
      passos: list({ titulo: "text", texto: "text?" }, 1, 8),
      garantiaTitulo: "text?", garantiaTexto: "text?",
    },
    defaults: {
      titulo: "Como trabalhamos",
      intro: "",
      passos: [
        { titulo: "Contacto", texto: "Fala connosco por telefone ou pelo formulário." },
        { titulo: "Visita e orçamento", texto: "Vemos o trabalho e enviamos um orçamento sem compromisso." },
        { titulo: "Execução", texto: "Fazemos o trabalho na data combinada e deixamos tudo limpo." },
      ],
      garantiaTitulo: "Garantia",
      garantiaTexto: "Descreva a garantia que dá ao cliente.",
    },
  },
  {
    tipo: "parceiros",
    block: "partners",
    label: "Parceiros",
    description: "Seguradoras, bancos, marcas ou parceiros com quem trabalha, com logótipo e nome.",
    thumb: svg(head + repeat(4, (i) => box(10 + i * 26, 26, 22, 16) + line(12 + i * 26, 48, 18))),
    shape: {
      titulo: "text", intro: "text?",
      parceiros: list({ nome: "text", logo: "image?", alt: "alt?", url: "url?" }, 1, 30),
    },
    defaults: {
      titulo: "Trabalhamos com",
      intro: "",
      parceiros: [{ nome: "Nome do parceiro", logo: "", alt: "", url: "" }, { nome: "Outro parceiro", logo: "", alt: "", url: "" }],
    },
  },
  {
    tipo: "horario-cursos",
    block: "timetable",
    label: "Cursos e horários",
    description: "Cursos ou turmas: nível, dias e horas, preço e botão para se inscrever.",
    thumb: svg(head + repeat(2, (i) => card(10 + i * 52, 18, 48, 48) + line(14 + i * 52, 24, 28, "#1f4e47") + line(14 + i * 52, 33, 36) + line(14 + i * 52, 41, 30) + box(14 + i * 52, 52, 22, 9, "#1f4e47"))),
    shape: {
      titulo: "text", intro: "text?", rotuloNivel: "text?", rotuloHorario: "text?", rotuloValor: "text?",
      cursos: list({ nome: "text", nivel: "text?", horario: "text?", preco: "text?", texto: "text?", botoes: "buttons" }, 1, 24),
    },
    defaults: {
      titulo: "Cursos e horários",
      intro: "",
      rotuloNivel: "Nível",
      rotuloHorario: "Horário",
      rotuloValor: "Preço",
      cursos: [
        { nome: "Nome do curso", nivel: "5.º ao 9.º ano", horario: "Segunda e quarta, 17h00–18h30", preco: "60 € por mês", texto: "", botoes: [{ texto: "Inscrever", estilo: "principal", destino: { tipo: "seccao", seccao: "contactos" } }] },
      ],
    },
  },
  {
    tipo: "tabela-precos",
    block: "price-list",
    label: "Tabela de preços",
    description: "Preços por grupos, com a duração de cada serviço.",
    thumb: svg(head + repeat(2, (g) => line(10, 20 + g * 26, 30, "#1f4e47") + repeat(2, (i) => line(10, 28 + g * 26 + i * 7, 60) + line(96, 28 + g * 26 + i * 7, 14, "#2b8a7a")))),
    shape: {
      titulo: "text", intro: "text?",
      grupos: list({ nome: "text", precos: list({ nome: "text", duracao: "text?", preco: "text", nota: "text?" }, 1, 30) }, 1, 12),
    },
    defaults: {
      titulo: "Preços",
      intro: "",
      grupos: [
        { nome: "Grupo de serviços", precos: [{ nome: "Serviço", duracao: "30 min", preco: "20 €", nota: "" }, { nome: "Outro serviço", duracao: "1 h", preco: "35 €", nota: "" }] },
      ],
    },
  },  {
    tipo: "formulario",
    block: "contact-form",
    label: "Formulário",
    description: "Um formulário à medida: contacto, pedido de orçamento, marcação ou subscrição de novidades.",
    thumb: svg(head + repeat(2, (i) => box(10 + i * 52, 20, 48, 9, "#fff", ' stroke="#cfe6e0"')) + box(10, 33, 100, 14, "#fff", ' stroke="#cfe6e0"') + box(10, 51, 6, 6, "#fff", ' stroke="#2b8a7a"') + line(20, 52, 50) + box(80, 60, 30, 8, "#1f4e47")),
    shape: {
      titulo: "text", intro: "text?", formulario: "text", rotuloEnviar: "text", nota: "text?",
      campos: list(FORM_FIELD, 1, FORM_LIMITS.fields),
    },
    defaults: (() => {
      const { formulario, titulo, intro, rotuloEnviar, nota, campos } = FORM_PRESETS[0].form;
      return { titulo, intro, formulario, rotuloEnviar, nota, campos };
    })(),
  },
  // ---- F7 Incorporações (src/data/embeds.js has the rules; SITE-CONTRACT 6f) -------------
  // A third-party iframe loads only after the visitor clicks; links are checked against
  // each provider's patterns (embeds.js) and anything else is left out with a warning.
  // `check` adds the problems a shape cannot say (validateSection, page.js sectionProblems).
  {
    tipo: "mapa",
    block: "location",
    en: "Map",
    label: "Mapa",
    description: "Um mapa do Google Maps ou do OpenStreetMap, que só carrega quando o visitante clica.",
    thumb: svg(head + box(10, 18, 100, 46, "#cfe6e0") + `<path d="M10 44 C30 34 50 52 70 40 S100 36 110 30" stroke="#9fb8b2" stroke-width="3" fill="none"/><circle cx="62" cy="34" r="7" fill="#1f4e47"/><circle cx="62" cy="34" r="2.5" fill="#fff"/>`),
    // Without a link, the map of the profile's public address (Google Maps).
    shape: { titulo: "text", intro: "text?", linkMapa: "text?", rotuloAbrir: "text?" },
    check: (item, where) => {
      const code = embedProblem("mapa", item && item.linkMapa, { optional: true });
      return code ? [`${where}.linkMapa: ${code}`] : [];
    },
    defaults: { titulo: "Onde estamos", intro: "", linkMapa: "", rotuloAbrir: "Abrir no mapa" },
  },
  {
    tipo: "video",
    en: "Video",
    label: "Vídeo",
    description: "Um vídeo do YouTube ou do Vimeo, que só carrega quando o visitante clica.",
    thumb: svg(head + box(20, 18, 80, 46, "#1f4e47") + `<circle cx="60" cy="41" r="11" fill="#fff"/><path d="M56 35 L67 41 L56 47 Z" fill="#1f4e47"/>`),
    shape: { titulo: "text", intro: "text?", linkVideo: "text?", capa: "image?", alt: "alt?", legenda: "text?" },
    check: (item, where) => {
      const code = embedProblem("video", item && item.linkVideo, { optional: true });
      return code ? [`${where}.linkVideo: ${code}`] : [];
    },
    defaults: { titulo: "Veja como trabalhamos", intro: "", linkVideo: "", capa: "", alt: "", legenda: "" },
  },
  {
    tipo: "marcacoes",
    block: "booking",
    en: "Online booking",
    label: "Marcações online",
    description: "A sua agenda do Calendly, Cal.com, Google, Fresha, Treatwell, Booksy, SimplyBook.me, TheFork ou Doctoralia.",
    thumb: svg(head + card(10, 18, 100, 48) + repeat(4, (c) => repeat(2, (r) => box(16 + c * 18, 26 + r * 14, 14, 10, r === 1 && c === 2 ? "#1f4e47" : "#cfe6e0"))) + box(88, 50, 18, 10, "#f2c94c")),
    shape: { titulo: "text", intro: "text?", linkMarcacoes: "text?", rotuloBotao: "text", observacoes: "text?" },
    check: (item, where) => {
      const code = embedProblem("marcacoes", item && item.linkMarcacoes, { optional: true });
      return code ? [`${where}.linkMarcacoes: ${code}`] : [];
    },
    defaults: { titulo: "Marque online", intro: "Escolha o dia e a hora que lhe dão mais jeito.", linkMarcacoes: "", rotuloBotao: "Marcar online", observacoes: "" },
  },
  // Marcações (src/data/booking.js; SITE-CONTRACT 6f, "Marcações"): services with duration
  // and price, the hours (the section's own, else the profile's), and a request the visitor
  // sends by WhatsApp, SMS or email, or a provider's booking page. No booking engine.
  {
    tipo: "pedido-marcacao",
    block: "booking",
    en: "Booking requests",
    label: "Marcações",
    description: "Serviços com duração e preço, o seu horário e um pedido de marcação por WhatsApp, SMS ou email, ou pela sua agenda online.",
    thumb: svg(head + repeat(3, (i) => card(10 + i * 34, 18, 30, 20) + line(14 + i * 34, 23, 18, "#1f4e47") + line(14 + i * 34, 30, 12)) + repeat(6, (i) => box(10 + i * 17, 44, 14, 9, i === 2 ? "#1f4e47" : "#cfe6e0")) + box(10, 57, 34, 9, "#2b8a7a")),
    shape: {
      titulo: "text", intro: "text?",
      servicosMarcacao: list({
        nome: "text", duracao: `select:${BOOKING_DURATIONS.join("|")}`, preco: "text?", texto: "text?",
        imagem: "image?", alt: "alt?", linkMarcacoes: "text?",
      }, 1, 24),
      horasMarcacao: list({ dia: `select:${BOOKING_DAYS.join("|")}`, abre: "text", fecha: "text" }, 0, 21),
      intervalo: `select:${BOOKING_STEPS.join("|")}`,
      antecedencia: `select:${BOOKING_NOTICE.join("|")}`,
      diasMarcacao: `select:${BOOKING_RANGE.join("|")}`,
      canais: list({ canal: `select:${BOOKING_CHANNELS.map((c) => c.id).join("|")}` }, 1, 3),
      linkMarcacoes: "text?",
      rotuloSobConsulta: "text", rotuloEnviar: "text", rotuloBotao: "text", nota: "text?",
    },
    check: (item, where) => {
      const problems = hoursProblems(item && item.horasMarcacao, `${where}.horasMarcacao`);
      const code = embedProblem("marcacoes", item && item.linkMarcacoes, { optional: true });
      if (code) problems.push(`${where}.linkMarcacoes: ${code}`);
      (Array.isArray(item?.servicosMarcacao) ? item.servicosMarcacao : []).forEach((s, i) => {
        const c = embedProblem("marcacoes", s && s.linkMarcacoes, { optional: true });
        if (c) problems.push(`${where}.servicosMarcacao.${i}.linkMarcacoes: ${c}`);
      });
      const canais = (Array.isArray(item?.canais) ? item.canais : []).map((c) => c && c.canal);
      if (new Set(canais).size !== canais.length) problems.push(`${where}.canais: each channel once`);
      return problems;
    },
    defaults: {
      titulo: "Peça a sua marcação",
      intro: "Escolha o serviço, o dia e a hora que prefere. Respondemos com a confirmação.",
      servicosMarcacao: [
        { nome: "Nome do serviço", duracao: "30", preco: "20 €", texto: "Descreva o serviço numa frase.", imagem: "", alt: "", linkMarcacoes: "" },
        { nome: "Outro serviço", duracao: "60", preco: "", texto: "", imagem: "", alt: "", linkMarcacoes: "" },
      ],
      horasMarcacao: [],
      intervalo: "30",
      antecedencia: "2",
      diasMarcacao: "14",
      canais: [{ canal: "whatsapp" }, { canal: "email" }],
      linkMarcacoes: "",
      rotuloSobConsulta: "Sob consulta",
      rotuloEnviar: "Pedir marcação",
      rotuloBotao: "Marcar online",
      nota: "",
    },
  },
  // Eventos (src/data/events.js; SITE-CONTRACT 6f, "Eventos"): dated events, upcoming first;
  // past ones leave the list by themselves. "Adicionar ao calendário" and Event JSON-LD.
  // No ticket sales: an optional link to the business's own ticket or registration page.
  // The example dates are fixed (the site creator's catalogue is generated from these);
  // once they pass, the preview shows the examples marked "Já passou".
  {
    tipo: "eventos",
    en: "Events",
    label: "Eventos",
    description: "Os seus próximos eventos, com dia, hora, local e preço. Os que já passaram saem da lista sozinhos.",
    thumb: svg(head + repeat(2, (i) => card(10 + i * 52, 18, 48, 44) + box(14 + i * 52, 22, 12, 14, "#2b8a7a") + line(30 + i * 52, 24, 24, "#1f4e47") + line(30 + i * 52, 31, 18) + line(14 + i * 52, 42, 38) + box(14 + i * 52, 50, 22, 7, "#1f4e47"))),
    shape: {
      titulo: "text", intro: "text?",
      eventos: list({
        nome: "text", inicio: "date", horaInicio: "text?", fim: "date?", horaFim: "text?",
        local: "text?", preco: "text?", entradaLivre: "bool?", texto: "text?",
        imagem: "image?", alt: "alt?", linkEvento: "url?",
      }, 0, 48),
      rotuloLink: "text", semEventos: "text", mostrarPassados: "bool?", rotuloPassados: "text",
    },
    check: (item, where) => (Array.isArray(item?.eventos) ? item.eventos : []).flatMap((ev, i) => eventProblems(ev, `${where}.eventos.${i}`)),
    defaults: {
      titulo: "Próximos eventos",
      intro: "",
      eventos: [
        { nome: "Nome do evento", inicio: "2027-06-12", horaInicio: "21:00", fim: "", horaFim: "23:00", local: "Onde é o evento", preco: "10 €", entradaLivre: false, texto: "Descreva o evento numa ou duas frases.", imagem: "", alt: "", linkEvento: "" },
        { nome: "Outro evento", inicio: "2027-07-03", horaInicio: "", fim: "", horaFim: "", local: "", preco: "", entradaLivre: true, texto: "", imagem: "", alt: "", linkEvento: "" },
      ],
      rotuloLink: "Bilhetes e inscrições",
      semEventos: "De momento não há eventos marcados. Volte em breve!",
      mostrarPassados: false,
      rotuloPassados: "Eventos passados",
    },
  },
  {
    tipo: "avaliacoes",
    block: "reviews",
    en: "Reviews",
    label: "Avaliações",
    description: "Avaliações de clientes no Google, Facebook ou TripAdvisor, com a nota sobre como as verifica.",
    thumb: svg(head + repeat(2, (i) => card(10 + i * 52, 18, 48, 40) + repeat(5, (s) => `<circle cx="${17 + i * 52 + s * 7}" cy="26" r="2.6" fill="#f2c94c"/>`) + line(14 + i * 52, 34, 38) + line(14 + i * 52, 42, 30) + box(14 + i * 52, 49, 16, 5, "#2b8a7a")) + line(10, 64, 70)),
    shape: {
      titulo: "text", intro: "text?",
      avaliacoes: list({
        nome: "text", texto: "text",
        nota: `select:${REVIEW_RATINGS.join("|")}`,
        fonte: `select:${REVIEW_SOURCES.map((s) => s.id).join("|")}`,
        data: "text?", url: "url?",
      }, 1, 24),
      verificacao: "text?", googlePlaceId: "text?", rotuloEscrever: "text?",
    },
    check: (item, where) => {
      const id = typeof item?.googlePlaceId === "string" ? item.googlePlaceId.trim() : "";
      return id && !PLACE_ID.test(id) ? [`${where}.googlePlaceId: not a Google place ID`] : [];
    },
    defaults: {
      titulo: "O que dizem os clientes",
      intro: "",
      avaliacoes: [
        { nome: "Nome do cliente", texto: "Copie aqui o texto da avaliação, tal como foi escrito.", nota: "5", fonte: "google", data: "", url: "" },
      ],
      verificacao: "",
      googlePlaceId: "",
      rotuloEscrever: "Escrever uma avaliação no Google",
    },
  },
  {
    tipo: "redes-sociais",
    en: "Social media",
    label: "Redes sociais",
    description: "Ligações para as suas páginas no Instagram, Facebook, TikTok, YouTube e outras redes.",
    thumb: svg(head + repeat(4, (i) => `<circle cx="${22 + i * 26}" cy="40" r="9" fill="${i % 2 ? "#2b8a7a" : "#1f4e47"}"/>` + line(14 + i * 26, 56, 16))),
    // Without links of its own (or only empty ones), the profile's networks (O meu negócio).
    shape: { titulo: "text", intro: "text?", redes: list({ url: "text?" }, 1, 12) },
    check: (item, where) => (Array.isArray(item?.redes) ? item.redes : [])
      .map((r, i) => (r && typeof r.url === "string" && r.url.trim() && !socialOf(r.url) ? `${where}.redes.${i}.url: not a social network profile` : ""))
      .filter(Boolean),
    defaults: { titulo: "Siga-nos", intro: "", redes: [{ url: "" }] },
  },
  // Ficheiros para descarregar (gap check G5; rules in ./ficheiros.js, SITE-CONTRACT 6k): files
  // the client uploads in the CMS (public/ficheiros/), each with its title, a short
  // description, its type and size, and a "Descarregar" link. An item without a file is
  // left out of the live page.
  {
    tipo: "ficheiros",
    en: "Downloads",
    label: "Ficheiros para descarregar",
    description: "Ementas, tabelas de preços, brochuras ou formulários em PDF, Word, Excel, ZIP ou imagem, com o tipo e o tamanho.",
    thumb: svg(head + repeat(3, (i) => card(10, 18 + i * 16, 100, 13) + box(14, 20.5 + i * 16, 7, 8, "#1f4e47") + line(26, 22.5 + i * 16, 44) + box(86, 21 + i * 16, 20, 7, "#2b8a7a"))),
    shape: {
      titulo: "text", intro: "text?", rotuloDescarregar: "text",
      ficheiros: list({ titulo: "text", descricao: "text?", ficheiro: "text?" }, 1, 30),
    },
    check: (item, where) => (Array.isArray(item?.ficheiros) ? item.ficheiros : [])
      .map((f, i) => {
        const code = downloadPathProblem(f && f.ficheiro);
        return code ? `${where}.ficheiros.${i}.ficheiro: not a file in /ficheiros (${code})` : "";
      })
      .filter(Boolean),
    defaults: {
      titulo: "Documentos",
      intro: "",
      rotuloDescarregar: "Descarregar",
      ficheiros: [{ titulo: "Nome do documento", descricao: "", ficheiro: "" }],
    },
  },
  // A nossa história (gap check G8; SITE-CONTRACT 6f, "A nossa história"): the business's
  // milestones on a timeline, each with a free label ("1978", "Anos 90", "Hoje"), a title, a
  // short text and an optional photo. Two layouts (HISTORIA_LAYOUTS; page.js reads a trade
  // kind's own `layouts`): a vertical line, alternating sides on wide screens, and a sideways
  // strip with buttons. An ordered list; nothing needs a script (the strip's buttons are the
  // gallery's, src/scripts/galeria-slides.js, and only show when it runs).
  {
    tipo: "historia",
    en: "Our story",
    label: "A nossa história",
    description: "Os marcos do seu negócio numa linha do tempo, com o ano, um título, um texto curto e uma fotografia.",
    thumb: HISTORIA_LAYOUTS[0].thumb,
    layouts: HISTORIA_LAYOUTS,
    shape: {
      titulo: "text", intro: "text?",
      marcos: list({ quando: "text", titulo: "text", texto: "text?", imagem: "image?", alt: "alt?" }, 1, 30),
    },
    defaults: {
      titulo: "A nossa história",
      intro: "Uma família, uma casa e muitos anos de trabalho bem feito.",
      marcos: [
        { quando: "1978", titulo: "O começo", texto: "O fundador abriu a porta pela primeira vez, com pouca coisa além da vontade de trabalhar e de vizinhos que se tornaram clientes.", imagem: "", alt: "" },
        { quando: "1995", titulo: "A segunda geração", texto: "Os filhos juntaram-se ao negócio e trouxeram ideias novas, sem perder o cuidado de sempre.", imagem: "", alt: "" },
        { quando: "2010", titulo: "Uma casa maior", texto: "Mudámos para um espaço maior, para receber melhor quem nos procura.", imagem: "", alt: "" },
        { quando: "Hoje", titulo: "A mesma família, ao seu serviço", texto: "Continuamos a fazer as coisas como aprendemos: com tempo, com gosto e com o nome da família por trás.", imagem: "", alt: "" },
      ],
    },
  },
  // Contagem decrescente (gap check G7; src/data/contagem.js, SITE-CONTRACT 6f, "Contagem
  // decrescente"): a countdown to a day and time on the business's clock, with the owner's
  // words before it, buttons, and what happens when it ends (the section hides, or other
  // words show). Without JavaScript the date shows as words. The example day is fixed (the
  // site creator's catalogue is generated from these).
  {
    tipo: "contagem",
    en: "Countdown",
    label: "Contagem decrescente",
    description: "Uma contagem decrescente até ao dia e à hora que escolher: uma abertura, o fim de uma promoção ou um evento.",
    thumb: svg(line(40, 10, 40, "#1f4e47") + line(46, 18, 28) + repeat(4, (i) => card(17 + i * 22, 26, 20, 22) + line(21 + i * 22, 32, 12, "#1f4e47") + line(22 + i * 22, 40, 10)) + box(44, 54, 32, 8, "#2b8a7a")),
    shape: {
      titulo: "text", intro: "text?",
      rotuloContagem: "text", dataFim: "date", horaFim: "text?",
      aoAcabar: "select:esconder|texto", textoFim: "text?",
      botoes: "buttons",
    },
    check: (item, where) => {
      const out = countdownProblems({ data: item?.dataFim, hora: item?.horaFim }, where)
        .map((p) => p.replace(`${where}.data:`, `${where}.dataFim:`).replace(`${where}.hora:`, `${where}.horaFim:`));
      if (item?.aoAcabar === "texto" && !(typeof item.textoFim === "string" && item.textoFim.trim())) out.push(`${where}.textoFim: write what shows when it ends`);
      return out;
    },
    defaults: {
      titulo: "Não deixe passar",
      intro: "",
      rotuloContagem: "A promoção acaba em",
      dataFim: "2027-06-30",
      horaFim: "20:00",
      aoAcabar: "texto",
      textoFim: "Esta promoção já terminou. Fale connosco para saber das próximas.",
      botoes: [{ texto: "Quero aproveitar", estilo: "principal", destino: { tipo: "whatsapp" } }],
    },
  },
];

// Each section kind's building block (lib/trades/types.ts BLOCK_IDS), so the CMS can
// suggest kinds by trade (lib/trades blocksFor). Kinds without a block (plain text,
// image and text, quote, points, call to action, video, social media) are left out.
export const BLOCK_OF_KIND = {
  galeria: "gallery",
  perguntas: "faq",
  ...Object.fromEntries(BLOCK_SECTION_TYPES.filter((t) => t.block).map((t) => [t.tipo, t.block])),
};

// ---- Helpers the components use ----------------------------------------------------------

const str = (v) => (typeof v === "string" ? v : "");

// A link the site may print: https:, http:, mailto: or tel:. Anything else is dropped.
export const safeUrl = (v) => (/^(https?:\/\/|mailto:|tel:)/i.test(str(v).trim()) ? str(v).trim() : "");
const safeSrc = (v) => /^(\/|https?:\/\/|data:image\/)/i.test(str(v).trim());

// The services a quote form offers: the titles of the page's Serviços sections, else the
// form's own list, without duplicates or empty entries.
export const serviceOptions = (sections, form) => {
  const fromPage = (Array.isArray(sections) ? sections : [])
    .filter((s) => s && s.tipo === "servicos" && Array.isArray(s.servicos))
    .flatMap((s) => s.servicos.map((x) => str(x && x.titulo).trim()));
  const own = (Array.isArray(form && form.opcoesServico) ? form.opcoesServico : []).map((x) => str(x && x.texto).trim());
  const chosen = fromPage.filter(Boolean).length ? fromPage : own;
  return [...new Set(chosen.filter(Boolean))];
};

// Where a quote form posts. The site sets FORM_ACTION (src/data/forms.js) to an https:
// or root-relative URL that accepts multipart posts (a form service, or later the CMS's
// leads inbox). Without one the form falls back to the visitor's email program
// (mailto:, plain text, no photos), with `subject` as the email's subject (empty or
// missing: DEFAULT_MAIL_SUBJECT).
export const DEFAULT_MAIL_SUBJECT = "Pedido de orçamento";
export const formTarget = (action, email, subject) => {
  const a = str(action).trim();
  if (/^(https:\/\/|\/(?!\/))/.test(a)) return { action: a, method: "post", enctype: "multipart/form-data", uploads: true };
  const to = str(email).trim();
  const s = str(subject).trim() || DEFAULT_MAIL_SUBJECT;
  return { action: `mailto:${to}?subject=${encodeURIComponent(s)}`, method: "post", enctype: "text/plain", uploads: false };
};

// The privacy policy link under a form (PRIVACY_URL in src/data/forms.js): an https: or
// root-relative URL, else nothing.
export const privacyHref = (url) => {
  const u = str(url).trim();
  return /^(https:\/\/|\/(?!\/))/.test(u) ? u : "";
};

// Initials for a person without a photo ("Ana Sofia Reis" -> "AR").
export const initials = (name) => {
  const parts = str(name).trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "";
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
};

// The minimum type size of a regulatory statement, never below 10pt.
export const regulatorySize = (v) => (REGULATORY_SIZES.includes(v) ? v : REGULATORY_SIZES[0]);

// ---- Validation --------------------------------------------------------------------------

const isList = (spec) => spec && typeof spec === "object" && "list" in spec;
// The photo an optional description belongs to (credenciais and parceiros: logo; equipa: foto;
// a video's cover: capa).
const photoOf = (siblings) => Boolean(siblings && str(siblings.logo || siblings.foto || siblings.imagem || siblings.capa).trim());

const checkValue = (spec, value, where, siblings, problems) => {
  if (isList(spec)) {
    if (!Array.isArray(value)) {
      problems.push(`${where}: must be a list`);
      return;
    }
    if (value.length < spec.min) problems.push(`${where}: needs at least ${spec.min}`);
    if (value.length > spec.max) problems.push(`${where}: at most ${spec.max}`);
    value.forEach((entry, i) => checkObject(spec.list, entry, `${where}.${i}`, problems));
    return;
  }
  const optional = spec.endsWith("?");
  const kind = optional ? spec.slice(0, -1) : spec;
  if (value === undefined) {
    if (!optional) problems.push(`${where}: missing`);
    else if (kind === "alt" && photoOf(siblings)) problems.push(`${where}: a photo needs a description`);
    return;
  }
  if (kind === "bool") {
    if (typeof value !== "boolean") problems.push(`${where}: must be true or false`);
    return;
  }
  if (kind === "buttons") {
    if (!Array.isArray(value)) problems.push(`${where}: must be a list of buttons`);
    else value.forEach((b, i) => checkObject(BUTTON, b, `${where}.${i}`, problems));
    return;
  }
  if (kind === "destination") {
    if (!value || typeof value !== "object" || typeof value.tipo !== "string") problems.push(`${where}: must be a destination`);
    return;
  }
  if (typeof value !== "string") {
    problems.push(`${where}: must be text`);
    return;
  }
  const empty = value.trim() === "";
  if (kind.startsWith("select:")) {
    if (!kind.slice(7).split("|").includes(value)) problems.push(`${where}: must be one of ${kind.slice(7).replace(/\|/g, ", ")}`);
    return;
  }
  if (kind === "alt") {
    // "alt" is always required; "alt?" when the photo next to it is set.
    if (empty && (!optional || photoOf(siblings))) problems.push(`${where}: a photo needs a description`);
    return;
  }
  if (!optional && empty) problems.push(`${where}: must not be empty`);
  if (kind === "date" && !empty && !/^\d{4}-\d{2}-\d{2}$/.test(value.trim())) problems.push(`${where}: must be a day (YYYY-MM-DD)`);
  if (kind === "image" && !empty && !safeSrc(value)) problems.push(`${where}: not a photo path`);
  if (kind === "url" && !empty && !safeUrl(value)) problems.push(`${where}: only https:, http:, mailto: or tel: links`);
};

const checkObject = (shape, obj, where, problems, allowed = []) => {
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
    problems.push(`${where}: must be an object`);
    return;
  }
  for (const key of Object.keys(obj)) if (!(key in shape) && !allowed.includes(key)) problems.push(`${where}.${key}: unknown field`);
  for (const [key, spec] of Object.entries(shape)) checkValue(spec, obj[key], `${where}.${key}`, obj, problems);
};

// Problems with an object against a shape (the field specs above), for the page model
// (./page.js), which checks every section kind the same way. `allowed` are keys the shape
// does not list but the object may carry (tipo, id...).
export const shapeProblems = (shape, obj, where, allowed = []) => {
  const problems = [];
  checkObject(shape, obj, where, problems, allowed);
  return problems;
};

export const blockType = (tipo) => BLOCK_SECTION_TYPES.find((t) => t.tipo === tipo) || null;

// Problems with one trade section's data, as short English lines for the build log and
// the tests; [] when it is fine. Kinds that are not trade blocks return [].
export const validateSection = (item, where = "section") => {
  if (!item || typeof item !== "object") return [`${where}: must be an object`];
  const type = blockType(item.tipo);
  if (!type) return [];
  const problems = [];
  checkObject(type.shape, item, where, problems, ["tipo", "depois", "id"]);
  if (type.check) problems.push(...type.check(item, where));
  if (typeof item.depois !== "string") problems.push(`${where}.depois: missing`);
  if (item.id !== undefined && !/^[a-z0-9-]*$/.test(String(item.id))) problems.push(`${where}.id: only lower-case letters, digits and hyphens`);
  if (item.tipo === "formulario") problems.push(...formProblems(item, where));
  return problems;
};
