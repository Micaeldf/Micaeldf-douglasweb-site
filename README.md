# Douglas Web — site unificado

Repositório único do site https://douglaswebjlle.netlify.app/ — site principal
+ blog-ia. Um push na branch `main` atualiza tudo na Netlify.

## Estrutura

```text
Micaeldf/Micaeldf-douglasweb-site/
├── index.html, styles.css, script.js   # site principal (página inicial)
├── assets/                             # imagens do site principal (og-image + thumbs)
├── blog/                               # blog estático antigo (HTML)
├── clinicas/  kit/  sites/  projetos/  # páginas do site principal
├── proposta/                           # proposta comercial (index + exemplo)
├── ads.txt  _headers  robots.txt  sitemap.xml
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

1. Copia os arquivos estáticos do site principal para `dist/`
   (incluindo `assets/`, `proposta/`, `ads.txt` e `_headers`).
2. Instala as dependências do `blog-ia/` e roda `npm run build` (Astro).
3. Copia o blog compilado para `dist/blog-ia/`.

Resultado: `dist/index.html` (site principal) e `dist/blog-ia/index.html`
(blog-ia), além de `dist/blog-ia/admin/` (Decap CMS).

> `demos/` fica de fora de propósito: as demos não são publicadas na raiz do
> site (a URL `/demos/` responde 404 no site atual).

## Testar localmente

```bash
bash build.sh
npx serve dist
```

## Publicar um post no blog-ia

1. Crie um arquivo `.md` em `blog-ia/src/content/blog/`.
2. Use o frontmatter descrito em `blog-ia/README.md`.
3. Commit + push na `main` — a Netlify publica sozinha.

## Deploy na Netlify

1. No painel da Netlify, abra o site **douglaswebjlle**.
2. Em **Project configuration → Build & deploy → Repository**,
   aponte para **`Micaeldf/Micaeldf-douglasweb-site`**, branch `main`.
3. **Build command:** `bash build.sh` — **Publish directory:** `dist`
   (os dois já estão no `netlify.toml` da raiz; a Netlify lê de lá).
4. Salve e faça um deploy.

## Origem dos arquivos

- `blog-ia/`: código-fonte Astro do repo `Micaeldf/douglasweb-blog`.
- Site principal: espelhado do site ao vivo em 2026-12-08
  (https://douglaswebjlle.netlify.app/). A partir de agora, **o repo é a
  fonte**: edite aqui e faça push, não edite mais só no site ao vivo.
