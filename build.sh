#!/usr/bin/env bash
# Build do site unificado Douglas Web.
# Monta a pasta dist/ com o site principal (arquivos estáticos da raiz)
# + o blog-ia compilado pelo Astro em dist/blog-ia/.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

rm -rf "$ROOT/dist"
mkdir -p "$ROOT/dist"

# --- Site principal (estático) ---
# favicon.ico e assets/ são binários e podem não estar no repo
# (o envio via GitHub só aceita texto) — copie-os só se existirem,
# para o build não quebrar na Netlify por falta deles.
cp "$ROOT/index.html" "$ROOT/styles.css" "$ROOT/script.js" \
   "$ROOT/robots.txt" "$ROOT/sitemap.xml" "$ROOT/dist/"
[ -f "$ROOT/favicon.ico" ] && cp "$ROOT/favicon.ico" "$ROOT/dist/"
for dir in assets blog clinicas kit projetos sites; do
  [ -d "$ROOT/$dir" ] && cp -r "$ROOT/$dir" "$ROOT/dist/"
done

# --- Blog IA (Astro) ---
cd "$ROOT/blog-ia"
if [ ! -d node_modules ]; then
  npm ci
fi
npm run build
cp -r "$ROOT/blog-ia/dist-root/blog-ia" "$ROOT/dist/blog-ia"

echo "Build concluído: $ROOT/dist"
