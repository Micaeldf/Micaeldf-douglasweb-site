# Douglas Web — site unificado

Repositório único do site https://douglaswebjlle.netlify.app/ — site principal
+ blog-ia. Um push na branch `main` atualiza tudo na Netlify.

## Estrutura

```text
douglasweb-site/
├── index.html, styles.css, script.js   # site principal (página inicial)
├── assets/                             # imagens do site principal
├── blog/                               # blog estático antigo (HTML)
├── clinicas/  kit/  sites/  projetos/  # páginas do site principal
├── favicon.ico  robots.txt  sitemap.xml
├── blog-ia/                            # código-fonte Astro do blog-ia
│   ├── src/content/blog/*.md           # posts do blog-ia
│   ├── package.json  astro.config.mjs
│   └── README.md                       # detalhes do blog-ia
├── build.sh                            # monta a pasta dist/ final
├── netlify.toml                        # build: bash build.sh | publish: dist
└── README.md
```

## Como funciona o build

`bash build.sh` (ver `netlify.toml`):

1. Copia os arquivos estáticos do site principal para `dist/`.
2. Instala as dependências do `blog-ia/` e roda `npm run build` (Astro).
3. Copia o blog compilado para `dist/blog-ia/`.

Resultado: `dist/index.html` (site principal) e `dist/blog-ia/index.html`
(blog-ia), além de `dist/blog-ia/admin/` (Decap CMS).

## Testar localmente

```bash
bash build.sh
# servir a pasta dist/ com qualquer servidor estático, ex.:
npx serve dist
# ou: python3 -m http.server --directory dist 8000
```

## Publicar um post no blog-ia

1. Crie um arquivo `.md` em `blog-ia/src/content/blog/`.
2. Use o frontmatter descrito em `blog-ia/README.md`.
3. Commit + push na `main` — a Netlify publica sozinha.

## Deploy na Netlify

1. No painel da Netlify, abra o site **douglaswebjlle**.
2. Em **Site settings → Build & deploy → Continuous deployment**,
   aponte o repositório para **`Micaeldf/douglasweb-site`**, branch `main`.
3. **Build command:** `bash build.sh` — **Publish directory:** `dist`
   (os dois já estão no `netlify.toml` da raiz; a Netlify lê de lá).
4. Salve e faça um deploy. Não é preciso mudar mais nada: o domínio
   `douglaswebjlle.netlify.app` continua o mesmo.

## Origem dos arquivos

- `blog-ia/`: código-fonte Astro vindo do repo `Micaeldf/douglasweb-blog`
  (o repo `Micaeldf/blog-ia` contém só a saída já compilada e não foi usado).
- Site principal: o código-fonte não estava em nenhum repo Git — os arquivos
  foram espelhados do site ao vivo em 2026-12-08
  (https://douglaswebjlle.netlify.app/). A partir de agora, **o repo é a
  fonte**: edite aqui e faça push, não edite mais só no site ao vivo.

## O que ficou de fora (de propósito)

- `/blog-ia/` não foi espelhado do site ao vivo — ele é gerado pelo build
  Astro a partir de `blog-ia/`.
- `/demos/` e `/proposta/` (exemplo de proposta) não foram incluídos, pois
  são áreas internas. Atenção: algumas páginas do site principal têm links
  para `/proposta/` e `/proposta/exemplo/` — esses links vão dar 404 até que
  a proposta seja recriada no repo ou os links sejam removidos.
- `/crm/leads.csv` não foi incluído (dado interno; hoje retorna 404 no ar).
- `/assets/douglas.jpg` não existe no site ao vivo (retorna 404 lá também);
  as referências a ele nas páginas estão comentadas no HTML.
