#!/usr/bin/env bash
# Build do site unificado Douglas Web.
# Monta a pasta dist/ com o site principal (arquivos estáticos da raiz)
# + o blog-ia compilado pelo Astro em dist/blog-ia/.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

rm -rf "$ROOT/dist"
mkdir -p "$ROOT/dist"

# --- Site principal (estático) ---
cp "$ROOT/index.html" "$ROOT/styles.css" "$ROOT/script.js" \
   "$ROOT/favicon.ico" "$ROOT/robots.txt" "$ROOT/sitemap.xml" "$ROOT/dist/"
cp -r "$ROOT/assets" "$ROOT/blog" "$ROOT/clinicas" "$ROOT/kit" \
      "$ROOT/projetos" "$ROOT/sites" "$ROOT/dist/"

# --- Blog IA (Astro) ---
cd "$ROOT/blog-ia"
if [ ! -d node_modules ]; then
  npm ci
fi
npm run build
cp -r "$ROOT/blog-ia/dist-root/blog-ia" "$ROOT/dist/blog-ia"

echo "Build concluído: $ROOT/dist"
