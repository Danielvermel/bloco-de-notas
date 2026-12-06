/**
 * Teialoom site kit: the starting points of "Nova página" (Wix-class F1). Each template is a
 * whole page file (src/data/pages.js) whose sections are the page model's kinds
 * (src/data/page.js), with neutral starter texts the client replaces. The CMS reads them
 * from the capabilities manifest of a preview build (src/data/capabilities.js), never from
 * the browser, and copies one into a new file of the draft.
 *
 * Rules: every page starts with a hero (the page's only <h1>); buttons point at things that
 * exist on any site (the phone, WhatsApp, the home page's contacts); photos are the kit's
 * placeholder (the CMS swaps in the home page's hero photo when it has one). Facts the
 * client must confirm (numbers, testimonials) are not in the templates.
 * scripts/page-templates-check.mjs and the CMS's pages selftest check every template.
 */
import { PLACEHOLDER_PHOTO } from "./blocks.js";
import { kindOf } from "./page.js";

const clone = (v) => JSON.parse(JSON.stringify(v));
const section = (tipo, id, values = {}) => ({ tipo, id, layout: "", ...clone(kindOf(tipo)?.defaults ?? {}), ...values });
const BUTTON = (texto, estilo, destino) => ({ texto, estilo, destino });
const TO_CONTACTS = { tipo: "pagina-seccao", pagina: "/", seccao: "contactos" };
const hero = (values) => section("hero", "topo", { antetitulo: "", destaque: "", chips: [], imagem: PLACEHOLDER_PHOTO, alt: "Descreva a fotografia", ...values });
const closing = (titulo = "Tem alguma pergunta?", texto = "Fale connosco: respondemos no próprio dia.") =>
  section("cta", "contacto", { titulo, texto, botoes: [BUTTON("Ligar", "principal", { tipo: "telefone" }), BUTTON("Enviar mensagem", "contorno", { tipo: "whatsapp" })] });

const page = (titulo, endereco, seccoes, description = "") => ({
  titulo,
  endereco,
  escondida: false,
  noindex: false,
  seo: { title: "", description, image: "" },
  seccoes,
});

export const PAGE_TEMPLATES = [
  {
    id: "em-branco",
    nome: "Página em branco",
    descricao: "Um título e um texto, para construir à sua maneira.",
    page: page("Nova página", "nova-pagina", [
      hero({ titulo: "Título da página", texto: "Uma frase curta sobre o que esta página mostra.", botoes: [] }),
      section("texto", "texto", { titulo: "Novo título", texto: "Escreva aqui o texto desta secção." }),
    ]),
  },
  {
    id: "sobre-nos",
    nome: "Sobre nós",
    descricao: "A sua história, o que o distingue e um convite para falar consigo.",
    page: page("Sobre nós", "sobre-nos", [
      hero({ antetitulo: "Sobre nós", titulo: "Quem somos", texto: "Conte em duas frases quem é, há quanto tempo trabalha e para quem.", botoes: [BUTTON("Fale connosco", "principal", TO_CONTACTS)] }),
      section("texto-imagem", "historia", { titulo: "A nossa história", texto: "Como começou, o que aprendeu pelo caminho e o que o faz gostar do que faz.", imagem: PLACEHOLDER_PHOTO, alt: "Descreva a fotografia", lado: "direita" }),
      section("porque-nos", "valores", { titulo: "O que nos distingue", razoes: [
        { titulo: "Primeiro valor", texto: "Explique numa frase o que isto significa para o cliente." },
        { titulo: "Segundo valor", texto: "Explique numa frase o que isto significa para o cliente." },
        { titulo: "Terceiro valor", texto: "Explique numa frase o que isto significa para o cliente." },
      ] }),
      closing("Vamos conversar?", "Ligue ou envie uma mensagem. Teremos todo o gosto em ajudar."),
    ], "Conheça a nossa história, a equipa e a forma como trabalhamos."),
  },
  {
    id: "servico",
    nome: "Serviço",
    descricao: "Um serviço em detalhe: o que inclui, como funciona e as perguntas habituais.",
    page: page("Nome do serviço", "servico", [
      hero({ antetitulo: "Serviço", titulo: "Nome do serviço", texto: "Para quem é e que problema resolve, numa ou duas frases.", botoes: [BUTTON("Pedir informações", "principal", TO_CONTACTS), BUTTON("Ligar", "contorno", { tipo: "telefone" })] }),
      section("pontos", "inclui", { titulo: "O que inclui", itens: [{ texto: "Primeiro ponto incluído" }, { texto: "Segundo ponto incluído" }, { texto: "Terceiro ponto incluído" }] }),
      section("processo", "como-funciona", { titulo: "Como funciona" }),
      section("perguntas", "perguntas", { titulo: "Perguntas sobre este serviço", itens: [
        { q: "Quanto tempo demora?", a: "Escreva aqui a resposta." },
        { q: "Quanto custa?", a: "Escreva aqui a resposta." },
      ] }),
      closing(),
    ]),
  },
  {
    id: "precario",
    nome: "Preçário",
    descricao: "Os seus preços por grupos, com notas e um convite para marcar.",
    page: page("Preçário", "precario", [
      hero({ antetitulo: "Preçário", titulo: "Preços claros", texto: "Os preços dos nossos serviços. Para outros pedidos, fale connosco.", botoes: [BUTTON("Pedir orçamento", "principal", TO_CONTACTS)] }),
      section("tabela-precos", "precos", { titulo: "Preços" }),
      section("texto", "notas", { titulo: "Notas", texto: "Preços com IVA incluído. Os valores podem mudar sem aviso prévio." }),
      closing("Quer marcar?", "Ligue ou envie uma mensagem e combinamos o melhor dia."),
    ], "Os preços dos nossos serviços, sem surpresas."),
  },
  {
    id: "equipa",
    nome: "Equipa",
    descricao: "As pessoas por trás do negócio, com fotografia e função.",
    page: page("Equipa", "equipa", [
      hero({ antetitulo: "Equipa", titulo: "As pessoas que o atendem", texto: "Apresente a equipa numa frase.", botoes: [BUTTON("Fale connosco", "principal", TO_CONTACTS)] }),
      section("equipa", "pessoas", { titulo: "A nossa equipa", pessoas: [
        { nome: "Nome", funcao: "Função", registo: "", foto: "", alt: "", texto: "" },
        { nome: "Nome", funcao: "Função", registo: "", foto: "", alt: "", texto: "" },
        { nome: "Nome", funcao: "Função", registo: "", foto: "", alt: "", texto: "" },
      ] }),
      closing(),
    ], "Conheça a equipa."),
  },
  {
    id: "perguntas-frequentes",
    nome: "Perguntas frequentes",
    descricao: "As perguntas que os clientes fazem mais vezes, com as respostas.",
    page: page("Perguntas frequentes", "perguntas-frequentes", [
      hero({ antetitulo: "Perguntas frequentes", titulo: "Tem dúvidas?", texto: "Reunimos aqui as perguntas que os clientes nos fazem mais vezes.", botoes: [] }),
      section("perguntas", "perguntas", { titulo: "Perguntas frequentes", itens: [
        { q: "Primeira pergunta?", a: "Escreva aqui a resposta." },
        { q: "Segunda pergunta?", a: "Escreva aqui a resposta." },
        { q: "Terceira pergunta?", a: "Escreva aqui a resposta." },
        { q: "Quarta pergunta?", a: "Escreva aqui a resposta." },
      ] }),
      closing("Não encontrou a resposta?", "Pergunte-nos diretamente: respondemos no próprio dia."),
    ], "Respostas às perguntas mais frequentes dos nossos clientes."),
  },
  {
    id: "contactos",
    nome: "Contactos",
    descricao: "Telefone, WhatsApp, morada e horário, com os dados do seu negócio.",
    page: page("Contactos", "contactos", [
      hero({ antetitulo: "Contactos", titulo: "Fale connosco", texto: "Ligue, envie uma mensagem ou visite-nos. Respondemos no próprio dia.", botoes: [BUTTON("Ligar", "principal", { tipo: "telefone" }), BUTTON("WhatsApp", "contorno", { tipo: "whatsapp" })] }),
      section("contactos", "contactos", { titulo: "Onde estamos", texto: "A morada, o horário e as formas de contacto vêm do perfil do seu negócio." }),
    ], "Telefone, morada e horário."),
  },
  {
    id: "campanha",
    nome: "Campanha",
    descricao: "Uma oferta ou um evento, com um só objetivo: que o cliente entre em contacto.",
    page: page("Campanha", "campanha", [
      hero({ antetitulo: "Por tempo limitado", titulo: "Nome da campanha", destaque: "até ao fim do mês", texto: "Descreva a oferta numa frase: o que é, para quem e até quando.", chips: [{ texto: "Primeira vantagem" }, { texto: "Segunda vantagem" }], botoes: [BUTTON("Quero aproveitar", "principal", { tipo: "whatsapp" }), BUTTON("Ligar", "contorno", { tipo: "telefone" })] }),
      section("pontos", "inclui", { titulo: "O que está incluído", itens: [{ texto: "Primeiro ponto" }, { texto: "Segundo ponto" }, { texto: "Terceiro ponto" }] }),
      // G7: how long the offer lasts (change the day in the form; when it ends, other words show).
      section("contagem", "contagem", { titulo: "Por pouco tempo", rotuloContagem: "A campanha acaba em", botoes: [BUTTON("Quero aproveitar", "principal", { tipo: "whatsapp" })] }),
      section("perguntas", "condicoes", { titulo: "Condições", itens: [
        { q: "Até quando é válida?", a: "Escreva aqui a data e as condições." },
        { q: "Como posso aproveitar?", a: "Explique o que o cliente tem de fazer." },
      ] }),
      closing("Não deixe passar", "Fale connosco hoje e garanta a sua vaga."),
    ]),
  },
];

/** What the CMS shows and copies: id, name, description and the whole page file. */
export const templatesManifest = () => PAGE_TEMPLATES.map((t) => ({ id: t.id, nome: t.nome, descricao: t.descricao, page: clone(t.page) }));
