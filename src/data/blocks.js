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
 * Pure: no imports, so the CMS's tests read it as is. Field names at the top of a kind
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
//   "select:a|b"   one of the values
//   "buttons"  a button group (SITE-CONTRACT 7)
//   list(shape, min, max)   a list of objects of that shape
export const list = (shape, min = 1, max = 12) => ({ list: shape, min, max });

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
  },
];

// Each section kind's building block (lib/trades/types.ts BLOCK_IDS), so the CMS can
// suggest kinds by trade (lib/trades blocksFor). Kinds without a block (plain text,
// image and text, quote, points, call to action) are left out.
export const BLOCK_OF_KIND = {
  galeria: "gallery",
  perguntas: "faq",
  ...Object.fromEntries(BLOCK_SECTION_TYPES.map((t) => [t.tipo, t.block])),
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
// (mailto:, plain text, no photos).
export const formTarget = (action, email) => {
  const a = str(action).trim();
  if (/^(https:\/\/|\/(?!\/))/.test(a)) return { action: a, method: "post", enctype: "multipart/form-data", uploads: true };
  const to = str(email).trim();
  return { action: `mailto:${to}?subject=${encodeURIComponent("Pedido de orçamento")}`, method: "post", enctype: "text/plain", uploads: false };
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
// The photo an optional description belongs to (credenciais and parceiros: logo; equipa: foto).
const photoOf = (siblings) => Boolean(siblings && str(siblings.logo || siblings.foto).trim());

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
  if (typeof item.depois !== "string") problems.push(`${where}.depois: missing`);
  if (item.id !== undefined && !/^[a-z0-9-]*$/.test(String(item.id))) problems.push(`${where}.id: only lower-case letters, digits and hyphens`);
  return problems;
};
