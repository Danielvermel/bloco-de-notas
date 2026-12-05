# Bloco de Notas — Centro de Estudos

Site institucional do [Bloco de Notas](https://blocodenotas.com.pt), centro de
estudos em Vila Nova de Gaia. Site estático construído com
[Astro](https://astro.build) e alojado na Cloudflare.

## Comandos

| Comando           | Ação                                            |
| ----------------- | ----------------------------------------------- |
| `npm install`     | Instala as dependências                         |
| `npm run dev`     | Servidor de desenvolvimento em `localhost:4321` |
| `npm run build`   | Gera o site estático em `dist/`                 |
| `npm run preview` | Pré-visualiza o `dist/` localmente              |

## Estrutura

```
public/            imagens, tipos de letra, robots.txt (copiados tal e qual)
src/
  content/blog/    artigos do blog, um ficheiro Markdown por artigo
  content.config.js  campos obrigatórios de cada artigo (fontes, crédito da foto…)
  data/site.js     conteúdo do site — moradas, serviços, testemunhos, FAQ…
  data/servicos.js texto das páginas de serviço (/servicos/<slug>)
  data/blog.js     lista dos artigos publicados, datas e tempo de leitura
  content/negocio.json  o perfil do negócio (nome, contactos, morada, horário, redes),
                   editado em «O meu negócio» no Teialoom CMS
  data/negocio.js  ajudas do perfil (JSON-LD do negócio, horários, linhas legais)
  data/schema.js   JSON-LD partilhado: o site e cada página, que apontam para o negócio
                   (@id /#business, gerado do perfil por components/JsonLd.astro)
  layouts/         estrutura HTML partilhada (meta tags, JSON-LD, tipos de letra)
  components/      cabeçalho, rodapé e as secções da página inicial
                   (components/page/Sections.astro desenha a lista de secções)
  data/page.js     os tipos de secção da página inicial (campos, disposições)
  designs/         os três desenhos próprios (classico, editorial, moderno): a disposição
                   de cada tipo de secção; designs/layouts.js liga-as aos componentes.
                   designs/kit/: os desenhos do kit Teialoom (sereno, tasca, pixel, ...),
                   desenhados pelos componentes do kit (components/page, components/sections,
                   templates/kit). Copiados com: node <teia-cms>/site-kit/scripts/sync-designs.mjs .
                   (não editar à mão; voltar a correr quando o kit tiver desenhos novos)
  pages/           index.astro · [...legal].astro · 404.astro · blog.astro ·
                   blog/[slug].astro · servicos/[slug].astro · sitemap.xml.js e llms.txt.js
                   (gerados, incluem os artigos publicados)
astro.config.mjs   configuração do build
wrangler.toml      configuração da Cloudflare (serve ./dist)
```

### Onde alterar o conteúdo

O nome, os contactos, a morada, o horário e as redes sociais vivem em
`src/content/negocio.json` (o perfil do negócio, editado em «O meu negócio» no
Teialoom CMS). A página inicial é uma lista ordenada de secções em
`src/content/pages/home.json` (`seccoes`: cada uma com `tipo`, `id`, que é a
âncora, `layout` opcional e `oculta`), que o CMS reordena, esconde e muda de
disposição (SITE-CONTRACT 6d). Os serviços vivem em `src/content/servicos/`.
As perguntas frequentes alimentam ao mesmo tempo a secção visível e o JSON-LD
`FAQPage`, por isso basta editá-las num sítio.

O Teialoom CMS também escreve (SITE-CONTRACT 2d, 6e e 7b; cada ficheiro é opcional
e, sem ele, o site sai como antes):

- `src/content/pages/<nome>.json` com `endereco`: as páginas do cliente («Páginas»),
  em `/<endereco>`, desenhadas por `pages/[pagina].astro` e `templates/<desenho>/Page.astro`;
- `src/content/redirecionamentos.json`: redirecionamentos, escritos no build em
  `dist/_redirects` e numa página em cada endereço antigo (`src/redirects.js`);
- `navegacao` e `rodape` em `src/content/site.json`: o menu e as colunas do rodapé
  («Menu e rodapé»), lidos por `data/menu.js` nos cabeçalhos e rodapés dos desenhos;
- `src/content/avisos.json`: a barra de aviso e o pop-up («Avisos», `components/Avisos.astro`);
- `src/content/paginas-legais.json`: as páginas legais («Páginas legais», SITE-CONTRACT 2e)
  em `/privacidade`, `/cookies` e `/resolucao-de-litigios`, desenhadas por
  `pages/[...legal].astro`. `textos.privacidade` guarda a política de privacidade do
  Bloco (Formspree, Gmail, contagem de cliques), que o texto-base não conhece; as outras
  usam o texto-base de `data/legal.js`. Os rodapés mostram as ligações, a identificação e
  o Livro de Reclamações (`components/LegalFooter.astro`, `templates/shared/legal.js`);
- secções `formulario` (o editor de formulários do CMS, enviadas para o mesmo Formspree),
  `mapa`, `video`, `marcacoes`, `avaliacoes` e `redes-sociais` (SITE-CONTRACT 6f), e
  `whatsapp` em `src/content/site.json`: o botão flutuante de WhatsApp
  (`components/WhatsAppFloat.astro`).

As builds de pré-visualização (`CMS_PREVIEW=1`) dizem ao CMS o que o site suporta em
`#cms-capabilities` (`data/capabilities.js`).

### Notas de build

- `build.format: "file"` mantém os URL existentes (`/privacidade.html`, e não
  `/privacidade/`). Alterar isto quebra o canonical e o sitemap.
- `build.inlineStylesheets: "always"` mantém o CSS embutido no HTML, como no
  site anterior, para não haver um pedido bloqueante antes do primeiro render.
- O CSS é minificado pelo esbuild em vez do Lightning CSS, que descartava a
  declaração `backdrop-filter` sem prefixo usada no cabeçalho fixo.

## Blog

Cada artigo é um ficheiro em `src/content/blog/<endereço>.md`; o nome do
ficheiro é o URL (`/blog/<endereço>`). O cabeçalho do ficheiro tem o título, a
descrição, a data, a palavra-chave (do Google Keyword Planner), a foto com o
respetivo crédito e licença, e a lista de fontes (mínimo duas). O build falha
se faltar algum destes campos.

- As fotos ficam em `public/img/blog/<endereço>.webp` (1200×675) e vêm de
  fontes livres (Wikimedia Commons, CC0 / domínio público / CC BY / CC BY-SA).
  O crédito é mostrado por baixo da foto.
- Um artigo com data futura só aparece no primeiro build a partir dessa data,
  por isso dá para escrever artigos com antecedência.
- A publicação é automática: todas as manhãs, o workflow
  `.github/workflows/publish-scheduled.yml` verifica se há algum artigo cuja
  data já chegou e que ainda não está no `sitemap.xml` do site; se houver,
  faz um commit vazio em `main`, o que leva a Cloudflare a reconstruir e
  publicar o site. Basta fazer push do artigo com a data certa.
- O `sitemap.xml` é gerado no build e inclui os artigos publicados.
- Ao rever um artigo, acrescente `updated: AAAA-MM-DD` ao cabeçalho: a data
  aparece no artigo e segue para o Google (`dateModified`, sitemap).

## Documentação

- [`docs/diagnostico-marketing-ads2grow-2026-11.md`](docs/diagnostico-marketing-ads2grow-2026-11.md)
  — diagnóstico de marketing digital da ADS2GROW (24/11/2026): o que falta no
  site (medição, páginas por serviço, escolas do transporte), concorrência,
  pesquisas dos pais, sazonalidade e oportunidades.
- [`docs/plano-artigos-2027.md`](docs/plano-artigos-2027.md) — calendário
  editorial do blog de dezembro de 2026 a dezembro de 2027: artigos ligados ao
  calendário escolar, feriados e provas, e um top 5 / top 10 por mês.

## Formulário de contacto

O formulário submete para o [Formspree](https://formspree.io) (`formEndpoint`
em `src/data/site.js`). Se o endpoint voltar ao valor de exemplo, o envio faz
fallback para o cliente de email do visitante.
