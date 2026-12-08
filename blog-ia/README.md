# Blog IA - Douglas Web

Blog completo sobre Inteligência Artificial, construído com **Astro + Tailwind CSS + Markdown (Content Collections)**, pronto para deploy na **Netlify**.

## Stack

- [Astro](https://astro.build/) — framework estático rápido, ótimo para SEO
- [Tailwind CSS](https://tailwindcss.com/) + `@tailwindcss/typography`
- [Content Collections](https://docs.astro.build/en/guides/content-collections/) — posts em Markdown com validação de frontmatter
- `@astrojs/sitemap` — sitemap automático
- `@astrojs/rss` — feed RSS

## Estrutura

```text
blog-ia/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── images/
├── src/
│   ├── components/
│   │   ├── AdSlot.astro
│   │   ├── Footer.astro
│   │   ├── Header.astro
│   │   ├── Newsletter.astro
│   │   ├── PostCard.astro
│   │   └── Search.astro
│   ├── content/
│   │   ├── config.ts
│   │   └── blog/*.md
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── sobre.astro
│   │   ├── contato.astro
│   │   ├── privacidade.astro
│   │   ├── termos.astro
│   │   ├── rss.xml.js
│   │   ├── blog/index.astro
│   │   ├── blog/[...slug].astro
│   │   └── categorias/[categoria].astro
│   ├── styles/global.css
│   └── utils/posts.ts
├── astro.config.mjs
├── tailwind.config.mjs
├── netlify.toml
└── package.json
```

## Como rodar

### 1. Instalar dependências

```bash
npm install
```

### 2. Rodar em desenvolvimento

```bash
npm run dev
```

O Astro vai mostrar a URL local (normalmente `http://localhost:4321/blog-ia`).

### 3. Build de produção

```bash
npm run build
```

### 4. Pré-visualizar build

```bash
npm run preview
```

## Deploy na Netlify

O arquivo `netlify.toml` já está configurado:

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node:** 20

Na Netlify, crie um site apontando para a pasta/projeto `blog-ia` (ou configure o *Base directory* como `blog-ia` se o repo estiver na raiz do workspace).

## Como adicionar um novo post

1. Crie um arquivo `.md` em `src/content/blog/`.
2. Use este frontmatter:

```md
---
title: "Título do artigo"
description: "Resumo claro do artigo com 120-160 caracteres."
date: 2026-11-28
categoria: "Ferramentas de IA"
tags: ["ia", "ferramentas", "produtividade"]
image: "/blog-ia/images/og-default.svg"
author: "Douglas Web"
---

## Seu primeiro subtítulo

Conteúdo em Markdown...
```

3. Salve o arquivo. No `npm run dev`, a página é gerada automaticamente.
4. Para links internos entre posts, use o caminho com base: `/blog-ia/blog/slug-do-post/`.

### Campos do frontmatter

| Campo | Tipo | Obrigatório | Descrição |
|---|---|---:|---|
| `title` | string | sim | Título do post |
| `description` | string | sim | Meta description / resumo |
| `date` | data | sim | Data de publicação |
| `categoria` | string | sim | Categoria exibida e usada em relacionados |
| `tags` | string[] | não | Tags do artigo |
| `image` | string | não | Imagem OG/social |
| `author` | string | não | Autor (padrão: Douglas Web) |

## AdSense

O componente `src/components/AdSlot.astro` é um placeholder seguro:

- Não quebra layout se vazio.
- Usa `IntersectionObserver` para lazy-load.
- Só marca carregamento quando `localStorage.blog-ia-cookie-consent === 'accepted'`.
- Inclui comentário `<!-- adsense aqui -->` para inserção do script/bloco real.

Para ativar AdSense real:

1. Adicione o script do AdSense no `BaseLayout.astro` (condicionado ao consentimento).
2. Substitua o placeholder pelo `<ins class="adsbygoogle">...</ins>` e `adsbygoogle.push({})`.
3. Atualize `public/robots.txt` e políticas conforme necessário.

## SEO incluído

- Meta `title`, `description`, `canonical`, `robots`
- Open Graph e Twitter Cards
- JSON-LD `Article` nas páginas de post
- Sitemap via `@astrojs/sitemap`
- `robots.txt`
- RSS em `/rss.xml`
- URLs legíveis com slug
- Breadcrumb e sumário automático nos posts

## Páginas obrigatórias

- `/sobre`
- `/contato`
- `/privacidade`
- `/termos`

## Observações

- O projeto usa `base: '/blog-ia'` no `astro.config.mjs` para publicar em subcaminho.
- Se publicar na raiz de um domínio próprio, ajuste `site` e `base`.
- Formulários (newsletter/contato) estão com atributos `data-netlify="true"` para Netlify Forms.