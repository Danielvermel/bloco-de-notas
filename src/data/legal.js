/**
 * Legal pages and cookies on the site (Teialoom F8, "Páginas legais"). Plain JS, no
 * dependencies: the CMS imports this file too (its "Páginas legais" screen shows the same
 * texts and its tests run them), so keep it free of Astro and Node APIs.
 *
 * What it does:
 *   - writes the base texts of the Política de privacidade, the Política de cookies, the
 *     information on alternative dispute resolution (RAL, Lei 144/2015 art. 18) and, when
 *     the business sells through the site, the Termos e condições, from the business
 *     profile (negocio.json) and from what the site really uses (`usage`, worked out at
 *     build time by src/data/legal-site.js: forms and where they send, videos, embeds that
 *     load after a click, statistics, the notices' pop-up);
 *   - keeps the client's own version of a text when they edited it (`textos.<page>` in
 *     src/content/paginas-legais.json: the override is content, saved through the CMS);
 *   - says whether anything on the site needs consent (then, and only then, the cookie
 *     banner is shown) and whether the "Texto-base" notice still shows (until the agency
 *     marks the texts reviewed: `revisto` equals LEGAL_TEMPLATES_VERSION);
 *   - draws the small Markdown the texts are written in (## headings, paragraphs, "- "
 *     lists, **bold**, [links](url)) as HTML, escaping everything else.
 *
 * Nothing here claims legal certainty: these are base texts for the business's lawyer to
 * confirm (docs/plans/wix-class.md, Decision 1). No link to the EU ODR platform: it closed
 * on 20 July 2025 (Regulation 2024/3228).
 *
 * src/content/paginas-legais.json (every key optional):
 *   { "versao": 1,
 *     "revisto": "",               the template version the agency reviewed ("" = not yet);
 *                                  set only by the agency (the CMS refuses it from clients)
 *     "atualizado": "2026-12-05",  "Última atualização" shown on the pages
 *     "semCookiesNota": false,     a small "Este site não usa cookies" line in the footer
 *     "alojamento": "Cloudflare",  who hosts the site (a processor in the privacy policy)
 *     "estatisticas": false,       Cloudflare Web Analytics (cookieless) is on
 *     "conservacaoMeses": 12,      how long form messages are kept
 *     "cookies": [{ "nome", "fornecedor", "finalidade", "duracao", "consentimento" }],
 *                                  anything else the agency added that stores data; one
 *                                  with consentimento: true turns the banner on
 *     "textos": { "privacidade": "", "cookies": "", "litigios": "", "termos": "" } }
 *                                  the client's own text of a page ("" = the base text)
 */

export const LEGAL_FILE = "src/content/paginas-legais.json";
export const LEGAL_VERSION = 1;
/** Bump when a base text changes in substance: the "Texto-base" notice comes back until the agency reviews it again. */
export const LEGAL_TEMPLATES_VERSION = "2026-12";
export const LIVRO_URL = "https://www.livroreclamacoes.pt/inicio";
export const CONSUMER_PORTAL_URL = "https://www.consumidor.gov.pt";
export const CNPD_URL = "https://www.cnpd.pt";
/** The localStorage key holding the visitor's cookie choice (no cookie is set for it). */
export const CONSENT_KEY = "teia-consentimento";
export const TEXT_MAX = 30000;

/** The pages, in footer order. `litigios` is for Portuguese businesses, `termos` only when the profile says the business sells through the site. */
export const LEGAL_PAGES = [
  { id: "privacidade", path: "/privacidade", titulo: "Política de privacidade" },
  { id: "cookies", path: "/cookies", titulo: "Política de cookies" },
  { id: "litigios", path: "/resolucao-de-litigios", titulo: "Resolução alternativa de litígios" },
  { id: "termos", path: "/termos", titulo: "Termos e condições" },
];
export const LEGAL_PAGE_IDS = LEGAL_PAGES.map((p) => p.id);

/**
 * Consumer arbitration centres (RAL entities) a business may choose in its profile
 * (negocio.json legal.ral = { id, nome, url }). The names and sites are as published on the
 * Portal do Consumidor's list; confirm them before telling a client (marked "verify" in
 * docs/plans/wix-class.md). "cniacc" is the national centre, with residual competence: the
 * default when nothing is chosen.
 */
export const RAL_ENTITIES = [
  { id: "cniacc", nome: "CNIACC – Centro Nacional de Informação e Arbitragem de Conflitos de Consumo", url: "https://www.cniacc.pt", area: "Todo o país (competência supletiva)" },
  { id: "lisboa", nome: "Centro de Arbitragem de Conflitos de Consumo de Lisboa", url: "https://www.centroarbitragemlisboa.pt", area: "Área Metropolitana de Lisboa" },
  { id: "porto", nome: "CICAP – Centro de Informação de Consumo e Arbitragem do Porto", url: "https://www.cicap.pt", area: "Porto e concelhos vizinhos" },
  { id: "braga", nome: "CIAB – Centro de Informação, Mediação e Arbitragem de Consumo (Tribunal Arbitral de Consumo)", url: "https://www.ciab.pt", area: "Braga, Viana do Castelo e outros concelhos do Minho" },
  { id: "vale-do-ave", nome: "TRIAVE – Centro de Arbitragem de Conflitos de Consumo do Vale do Ave", url: "https://www.triave.pt", area: "Vale do Ave (Guimarães, Famalicão e vizinhos)" },
  { id: "coimbra", nome: "Centro de Arbitragem de Conflitos de Consumo do Distrito de Coimbra", url: "https://www.centrodearbitragemdecoimbra.com", area: "Distrito de Coimbra" },
  { id: "algarve", nome: "CIMAAL – Centro de Informação, Mediação e Arbitragem de Conflitos de Consumo do Algarve", url: "https://www.consumoalgarve.pt", area: "Algarve" },
  { id: "madeira", nome: "Centro de Arbitragem de Conflitos de Consumo da Madeira", url: "", area: "Região Autónoma da Madeira" },
  { id: "automovel", nome: "CASA – Centro de Arbitragem do Setor Automóvel", url: "https://www.arbitragemauto.pt", area: "Setor automóvel, todo o país" },
  { id: "seguros", nome: "CIMPAS – Centro de Informação, Mediação e Arbitragem de Seguros", url: "https://www.cimpas.pt", area: "Seguros, todo o país" },
];
export const DEFAULT_RAL = RAL_ENTITIES[0];

/**
 * Section kinds that show content from another site after a click (Wix-class F7: maps,
 * videos, booking widgets). Listed here so the cookie policy can say so. The same list as
 * EMBED_KINDS in embeds.js (kept literal so a site that syncs only the legal files still
 * builds; the CMS's legal selftest checks the two match). Reviews and social links are
 * plain links: they load nothing from another site.
 */
export const EMBED_KINDS = ["mapa", "video", "marcacoes"];

const clean = (s) => (typeof s === "string" ? s.trim() : "");
const isObj = (v) => Boolean(v) && typeof v === "object" && !Array.isArray(v);
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const FORMS = { unipessoal: "Sociedade Unipessoal por Quotas", lda: "Sociedade por Quotas", sa: "Sociedade Anónima", eni: "Empresário em nome individual" };

// ------------------------------------------------------------------------------ the file

/** paginas-legais.json with every key filled in; unknown keys kept. Never throws. */
export const normalizeLegal = (input) => {
  const raw = isObj(input) ? input : {};
  const textos = isObj(raw.textos) ? raw.textos : {};
  const months = Number(raw.conservacaoMeses);
  return {
    ...raw,
    versao: typeof raw.versao === "number" ? raw.versao : LEGAL_VERSION,
    revisto: clean(raw.revisto),
    atualizado: ISO.test(clean(raw.atualizado)) ? clean(raw.atualizado) : "",
    semCookiesNota: raw.semCookiesNota === true,
    alojamento: typeof raw.alojamento === "string" ? raw.alojamento.trim() : "Cloudflare",
    estatisticas: raw.estatisticas === true,
    conservacaoMeses: Number.isInteger(months) && months >= 1 && months <= 120 ? months : 12,
    cookies: (Array.isArray(raw.cookies) ? raw.cookies : []).filter(isObj).map((c) => ({
      nome: clean(c.nome), fornecedor: clean(c.fornecedor), finalidade: clean(c.finalidade), duracao: clean(c.duracao), consentimento: c.consentimento !== false,
    })).filter((c) => c.nome),
    textos: Object.fromEntries(LEGAL_PAGE_IDS.map((id) => [id, typeof textos[id] === "string" ? textos[id] : ""])),
  };
};

/** Whether the "Texto-base — confirme com o seu advogado" notice still shows on the public pages. */
export const showDraftNotice = (legal) => normalizeLegal(legal).revisto !== LEGAL_TEMPLATES_VERSION;

/** Whether the base texts apply: Portuguese businesses (and profiles with no country yet). */
export const legalApplies = (negocio) => negocio?.identidade?.pais !== "UK";

/** Whether the business sells through the site (negocio.json legal.vendeOnline): then Termos e condições. */
export const sellsOnline = (negocio) => negocio?.legal?.vendeOnline === true;

/** Whether the footer shows the Livro de Reclamações (Portuguese businesses, unless the profile turns it off). */
export const livroApplies = (negocio) => legalApplies(negocio) && negocio?.legal?.livroReclamacoes !== false;

/** The pages this site has, in footer order. */
export const legalPagesFor = (negocio) => {
  if (!legalApplies(negocio)) return [];
  return LEGAL_PAGES.filter((p) => p.id !== "termos" || sellsOnline(negocio));
};

/** The RAL entity of the profile: a known one by id, the client's own { nome, url }, else the national centre. */
export const ralOf = (negocio) => {
  const r = isObj(negocio?.legal?.ral) ? negocio.legal.ral : {};
  const known = RAL_ENTITIES.find((e) => e.id === r.id);
  if (known) return { ...known, chosen: true };
  if (clean(r.nome)) return { id: "", nome: clean(r.nome), url: /^https:\/\//.test(clean(r.url)) ? clean(r.url) : "", area: "", chosen: true };
  return { ...DEFAULT_RAL, chosen: false };
};

/** The extra services (cookies) that wait for consent. */
export const consentServices = (legal) => normalizeLegal(legal).cookies.filter((c) => c.consentimento);

/** Whether the site needs a cookie banner: only when something waits for consent. */
export const needsConsent = (legal) => consentServices(legal).length > 0;

/**
 * What the site uses, as src/data/legal-site.js works it out at build time. Missing keys
 * are "not used". `forms`: "teialoom" (the CMS's leads inbox), "email" (opens the
 * visitor's email program) or null.
 */
export const normalizeUsage = (u) => ({
  forms: u?.forms === "teialoom" || u?.forms === "email" ? u.forms : null,
  photos: u?.photos === true,
  videos: u?.videos === true,
  embeds: u?.embeds === true,
  popup: u?.popup === true,
  // F9 promotional pop-up set to show once every N days (remembered in localStorage).
  ...(u?.popup === true && u?.popupDias === true ? { popupDias: true } : {}),
});

// ----------------------------------------------------------------------------- the texts

const nameOf = (negocio) => clean(negocio?.identidade?.nomeLegal) || clean(negocio?.identidade?.nome) || "o titular deste site";
const formOf = (negocio) => FORMS[negocio?.identidade?.formaJuridica] || "";
const addressOf = (negocio) => {
  const sede = clean(negocio?.legal?.sede);
  if (sede) return sede;
  const a = (negocio?.moradas || []).find((m) => m && clean(m.localidade));
  return a ? [a.rua, a.codigoPostal, a.localidade].map(clean).filter(Boolean).join(", ") : "";
};
const emailOf = (negocio) => clean(negocio?.contactos?.email);
const mailLink = (email) => (email ? `[${email}](mailto:${email})` : "os contactos indicados neste site");
const months = (n) => (n === 1 ? "1 mês" : `${n} meses`);

/** The identification paragraph (who is responsible), shared by the texts. */
const identity = (negocio) => {
  const parts = [`**${nameOf(negocio)}**${formOf(negocio) ? `, ${formOf(negocio)}` : ""}`];
  const addr = addressOf(negocio);
  if (addr) parts.push(addr);
  const nif = clean(negocio?.legal?.nif);
  if (nif) parts.push(`NIF ${nif}`);
  const lines = [parts.join(". ") + "."];
  const email = emailOf(negocio);
  const phone = clean(negocio?.contactos?.telefone);
  if (email || phone) lines.push([email && `Email: ${mailLink(email)}`, phone && `Telefone: ${phone}`].filter(Boolean).join(" · "));
  return lines.join("\n");
};

const privacy = (negocio, usage, legal) => {
  const email = emailOf(negocio);
  const out = [
    "Esta política explica que dados pessoais são tratados quando visita este site ou nos contacta através dele, para que servem e quais são os seus direitos, nos termos do Regulamento Geral sobre a Proteção de Dados (RGPD) e da Lei n.º 58/2019.",
    "## 1. Responsável pelo tratamento",
    identity(negocio),
    "## 2. Que dados tratamos",
  ];
  const data = [];
  if (usage.forms) {
    data.push(`- **O que escreve nos formulários do site:** nome, contactos (telefone e email), a sua mensagem e o que mais o formulário pedir${usage.photos ? ", incluindo fotografias que decida anexar" : ""}.`);
  } else {
    data.push("- **O que nos envia quando nos contacta** por telefone, email ou WhatsApp: este site não tem formulários.");
  }
  data.push("- **Dados técnicos de acesso:** quando abre uma página, o serviço de alojamento recebe o endereço IP e dados do navegador, necessários para lhe entregar a página e proteger o site.");
  if (legal.estatisticas) data.push("- **Estatísticas de visitas:** contamos as visitas com o Cloudflare Web Analytics, sem cookies e sem identificar quem visita.");
  out.push(data.join("\n"));
  out.push("## 3. Para que usamos os dados e com que fundamento");
  const uses = [
    "- Responder aos seus pedidos de contacto, informação ou orçamento: diligências pré-contratuais a seu pedido (artigo 6.º, n.º 1, alínea b), do RGPD).",
    "- Manter o site a funcionar e em segurança: o nosso interesse legítimo (artigo 6.º, n.º 1, alínea f), do RGPD).",
  ];
  if (sellsOnline(negocio)) uses.push("- Executar as encomendas e contratos que celebrar connosco e cumprir as obrigações legais, como as fiscais (artigo 6.º, n.º 1, alíneas b) e c), do RGPD).");
  out.push(uses.join("\n"));
  out.push("Não usamos os seus dados para publicidade e não os vendemos a ninguém.");
  out.push("## 4. Quem trata os dados por nossa conta");
  const processors = [];
  if (usage.forms === "teialoom") processors.push("- **Teialoom**, que mantém este site: recebe as mensagens dos formulários, guarda-as numa caixa de entrada protegida e envia-nos um aviso por email. Atua como subcontratante, apenas segundo as nossas instruções.");
  if (usage.forms === "email") processors.push("- O formulário abre o seu programa de email: a mensagem segue pelo seu fornecedor de email até ao nosso endereço.");
  if (legal.alojamento) processors.push(`- **${legal.alojamento}**, que aloja o site e entrega as páginas.`);
  if (processors.length) out.push(processors.join("\n"));
  out.push("Se algum destes prestadores tratar dados fora do Espaço Económico Europeu, fá-lo apenas com as garantias previstas no RGPD, como as cláusulas contratuais-tipo aprovadas pela Comissão Europeia. Fora isto, os seus dados só são comunicados a outras entidades quando a lei o exige.");
  out.push("## 5. Durante quanto tempo guardamos os dados");
  out.push(usage.forms === "teialoom"
    ? `As mensagens enviadas pelos formulários são apagadas automaticamente ${months(legal.conservacaoMeses)} depois de chegarem. Se se tornar nosso cliente, guardamos os dados necessários durante o tempo que a lei exigir (por exemplo, para fins fiscais).`
    : `Guardamos as mensagens apenas o tempo necessário para lhe responder e dar seguimento ao pedido, no máximo ${months(legal.conservacaoMeses)}, salvo se a lei exigir mais tempo (por exemplo, para fins fiscais).`);
  out.push("Os dados técnicos de acesso ficam com o serviço de alojamento apenas o tempo necessário à segurança do site.");
  out.push("## 6. Os seus direitos");
  out.push(`Pode pedir acesso aos seus dados, a sua correção ou apagamento, a limitação do tratamento e a portabilidade, e opor-se ao tratamento. Para isso, escreva para ${mailLink(email)}. Respondemos no prazo de um mês.`);
  out.push(`Pode também apresentar reclamação à Comissão Nacional de Proteção de Dados (CNPD), em [www.cnpd.pt](${CNPD_URL}).`);
  out.push("## 7. Cookies");
  out.push(needsConsent(legal)
    ? "Este site usa alguns cookies que só são ativados com a sua autorização. Saiba mais na [Política de cookies](/cookies)."
    : "Este site não usa cookies. Saiba mais na [Política de cookies](/cookies).");
  out.push("## 8. Alterações a esta política");
  out.push("Esta política pode ser atualizada. A versão em vigor está sempre nesta página, com a data da última atualização.");
  return out.join("\n\n");
};

const cookies = (negocio, usage, legal) => {
  const consent = consentServices(legal);
  const necessary = legal.cookies.filter((c) => !c.consentimento);
  const out = ["Esta página explica o que este site guarda no seu equipamento (computador, telemóvel ou tablet), nos termos da Lei n.º 41/2004 (artigo 5.º)."];
  if (!consent.length && !necessary.length) {
    out.push("## Este site não usa cookies");
    out.push("Não usamos cookies de publicidade, de estatística nem de redes sociais. Por isso, não lhe pedimos autorização nem mostramos um aviso de cookies.");
  }
  const stored = [];
  if (usage.popup && usage.popupDias) stored.push("- Quando vê uma janela de aviso, o navegador guarda essa indicação e a data (localStorage), sem cookies, durante os dias definidos, para não a voltar a mostrar. Pode apagá-la limpando os dados do site no navegador.");
  else if (usage.popup) stored.push("- Quando fecha uma janela de aviso, o navegador guarda essa indicação (sessionStorage) até fechar o separador, para não a voltar a mostrar.");
  if (consent.length) stored.push("- A sua escolha sobre cookies fica guardada no navegador (localStorage), sem cookies, para não lhe voltarmos a perguntar. Pode mudá-la a qualquer momento em «Preferências de cookies», no fundo de cada página.");
  stored.push("- Os tipos de letra estão guardados no próprio site: não são pedidos a serviços externos, como o Google Fonts.");
  out.push("## O que o site guarda ou pede a outros serviços");
  out.push(stored.join("\n"));
  if (legal.estatisticas) {
    out.push("## Estatísticas");
    out.push("Contamos as visitas com o Cloudflare Web Analytics, que não usa cookies nem guarda dados que o identifiquem.");
  }
  if (usage.embeds || usage.videos) {
    out.push("## Conteúdos de outros sites");
    const lines = [];
    if (usage.embeds) lines.push("- Mapas, vídeos, marcações online e publicações de redes sociais só são carregados quando carrega no botão para os ver. Até lá, nada é pedido a esses serviços. Depois de carregados, esses serviços podem guardar dados no seu equipamento, segundo as suas próprias políticas.");
    if (usage.videos) lines.push("- Alguns artigos mostram vídeos do YouTube (no modo de privacidade reforçada) ou do Vimeo. Ao ver um vídeo, esse serviço pode guardar dados no seu equipamento, segundo a sua própria política.");
    out.push(lines.join("\n"));
  }
  if (necessary.length) {
    out.push("## Cookies necessários ao funcionamento");
    out.push(necessary.map((c) => `- **${c.nome}**${c.fornecedor ? ` (${c.fornecedor})` : ""}${c.finalidade ? `: ${c.finalidade}` : ""}.${c.duracao ? ` Duração: ${c.duracao}.` : ""}`).join("\n"));
  }
  if (consent.length) {
    out.push("## Cookies que precisam da sua autorização");
    out.push(consent.map((c) => `- **${c.nome}**${c.fornecedor ? ` (${c.fornecedor})` : ""}${c.finalidade ? `: ${c.finalidade}` : ""}.${c.duracao ? ` Duração: ${c.duracao}.` : ""}`).join("\n"));
    out.push("Só são ativados se carregar em «Aceitar» no aviso de cookies. Recusar não o impede de usar o site.");
  }
  out.push("## Como apagar o que ficou guardado");
  out.push("Pode apagar a qualquer momento o que este site guardou, nas definições do seu navegador.");
  return out.join("\n\n");
};

const litigios = (negocio) => {
  const ral = ralOf(negocio);
  const out = [
    "Em caso de litígio de consumo, o consumidor pode recorrer a uma entidade de resolução alternativa de litígios de consumo (RAL), nos termos da Lei n.º 144/2015, de 8 de setembro.",
    ral.chosen ? "## A entidade a que recorrer" : "## Entidade de resolução alternativa de litígios",
    [`**${ral.nome}**`, ral.area && `Área: ${ral.area}`, ral.url && `Site: [${ral.url.replace(/^https:\/\//, "")}](${ral.url})`].filter(Boolean).join("\n"),
    `A lista completa das entidades de resolução alternativa de litígios está disponível no [Portal do Consumidor](${CONSUMER_PORTAL_URL}).`,
  ];
  if (livroApplies(negocio)) out.push(`Também pode apresentar uma reclamação no [Livro de Reclamações Eletrónico](${LIVRO_URL}).`);
  out.push("## Quem somos");
  out.push(identity(negocio));
  return out.join("\n\n");
};

const termos = (negocio) => {
  const pay = (negocio?.pagamentos || []).map(clean).filter(Boolean);
  const email = emailOf(negocio);
  const out = [
    `Estes termos aplicam-se às compras e encomendas feitas através deste site a ${nameOf(negocio)}. Leia-os antes de encomendar.`,
    "## 1. Quem somos",
    identity(negocio),
    "## 2. Preços",
    "Os preços incluem IVA à taxa legal em vigor, salvo indicação em contrário. Os custos de entrega, deslocação ou outros que acresçam ao preço são indicados antes de concluir a encomenda.",
    "## 3. Encomendas",
    "A encomenda fica concluída quando lhe enviarmos a sua confirmação, com o resumo do que encomendou, o preço total e o prazo previsto.",
    "## 4. Pagamento",
    pay.length ? `Aceitamos: ${pay.join(", ")}. As instruções de pagamento são indicadas na encomenda.` : "As formas de pagamento aceites são indicadas antes de concluir a encomenda.",
    "## 5. Entrega",
    "Entregamos no prazo indicado na encomenda e, na falta de indicação, no prazo máximo de 30 dias. Se não pudermos cumprir o prazo, avisamos e pode cancelar a encomenda, com reembolso de tudo o que pagou.",
    "## 6. Direito de livre resolução",
    `Pode desistir da compra no prazo de 14 dias a contar da receção do bem (ou da celebração do contrato, nos serviços), sem indicar o motivo, nos termos do Decreto-Lei n.º 24/2014. Para isso, escreva para ${mailLink(email)}. Devolvemos o que pagou no prazo de 14 dias. Este direito não se aplica, entre outros casos previstos na lei, a bens feitos à medida ou personalizados, a bens que se deteriorem rapidamente e a serviços já integralmente prestados a seu pedido.`,
    "## 7. Garantia",
    "Os bens têm a garantia prevista na lei para a venda a consumidores (Decreto-Lei n.º 84/2021).",
    "## 8. Reclamações e litígios",
    `${livroApplies(negocio) ? `Pode reclamar no [Livro de Reclamações Eletrónico](${LIVRO_URL}). ` : ""}Veja também a informação sobre [resolução alternativa de litígios](/resolucao-de-litigios).`,
    "## 9. Lei aplicável",
    "Estes termos regem-se pela lei portuguesa.",
  ];
  return out.join("\n\n");
};

const WRITERS = { privacidade: privacy, cookies, litigios, termos };

/** The base text of a page (Markdown), from the profile, what the site uses and the file. */
export const baseText = (id, negocio, usage, legal) => {
  const write = WRITERS[id];
  return write ? write(negocio || {}, normalizeUsage(usage), normalizeLegal(legal)) : "";
};

/** The page's text as the site shows it: the client's own version when there is one, else the base text. */
export const pageText = (id, negocio, usage, legal) => {
  const own = normalizeLegal(legal).textos[id];
  return clean(own) ? own : baseText(id, negocio, usage, legal);
};

/** Whether a page's text is the client's own (edited) version. */
export const isEdited = (id, legal) => clean(normalizeLegal(legal).textos[id]) !== "";

// ------------------------------------------------------------------------- the Markdown

const escapeHtml = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const SAFE_URL = /^(https:\/\/[^\s"'<>]+|http:\/\/[^\s"'<>]+|mailto:[^\s"'<>]+|tel:[+\d\s-]+|\/(?!\/)[^\s"'<>]*|#[\w-]*)$/i;

const inline = (text) => {
  // Links first, on the raw text, so their URL is checked before escaping.
  const parts = [];
  let last = 0;
  const re = /\[([^\]\n]{1,300})\]\(([^)\s]{1,500})\)/g;
  let m;
  while ((m = re.exec(text))) {
    parts.push({ t: text.slice(last, m.index) });
    parts.push({ label: m[1], url: m[2] });
    last = m.index + m[0].length;
  }
  parts.push({ t: text.slice(last) });
  const bold = (s) => escapeHtml(s).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  return parts.map((p) => {
    if (p.t !== undefined) return bold(p.t);
    if (!SAFE_URL.test(p.url)) return bold(p.label);
    const external = /^https?:/i.test(p.url);
    return `<a href="${escapeHtml(p.url)}"${external ? ' target="_blank" rel="noopener"' : ""}>${bold(p.label)}</a>`;
  }).join("");
};

/**
 * The texts' small Markdown as HTML: "## " and "### " headings (h2, h3), paragraphs (a
 * single line break is kept), lists of "- " lines, **bold** and [links](url) to https, mailto:, tel: or a page of the site. Anything
 * else, HTML included, is shown as text.
 */
export const renderLegal = (markdown) => {
  const blocks = String(markdown ?? "").replace(/\r\n?/g, "\n").split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  return blocks.map((block) => {
    const h = block.match(/^(#{2,3})\s+(.+)$/);
    if (h && !block.includes("\n")) return `<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`;
    const lines = block.split("\n");
    if (lines.every((l) => /^\s*[-*]\s+/.test(l))) return `<ul>${lines.map((l) => `<li>${inline(l.replace(/^\s*[-*]\s+/, ""))}</li>`).join("")}</ul>`;
    return `<p>${lines.map(inline).join("<br>")}</p>`;
  }).join("\n");
};

/** "5 de dezembro de 2026" from "2026-12-05", or "". */
export const longDate = (iso) => {
  if (!ISO.test(clean(iso))) return "";
  const [y, m, d] = iso.split("-").map(Number);
  const names = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  return m >= 1 && m <= 12 ? `${d} de ${names[m - 1]} de ${y}` : "";
};

// --------------------------------------------------------------------------- the footer

/** The footer's links to the legal pages: [{ href, label }]. */
export const legalFooterLinks = (negocio) => legalPagesFor(negocio).map((p) => ({ href: p.path, label: p.titulo }));

/**
 * The capability the site declares to the CMS (src/data/capabilities.js): the file, the
 * template version, the pages it draws and what it uses, so the CMS shows the same texts.
 */
export const legalCapability = (usage) => ({
  version: 1,
  file: LEGAL_FILE,
  templates: LEGAL_TEMPLATES_VERSION,
  pages: LEGAL_PAGES.map((p) => ({ id: p.id, path: p.path, titulo: p.titulo })),
  usage: normalizeUsage(usage),
});
