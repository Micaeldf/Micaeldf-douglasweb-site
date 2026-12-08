#!/usr/bin/env bash
# Build do site unificado Douglas Web.
# Monta a pasta dist/ com o site principal (arquivos estaticos da raiz)
# + o blog-ia compilado pelo Astro em dist/blog-ia/.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DIST="$ROOT/dist"

rm -rf "$DIST"
mkdir -p "$DIST"

# --- Site principal (estatico) ---
for f in index.html styles.css script.js robots.txt sitemap.xml ads.txt _headers favicon.ico; do
  if [ -f "$ROOT/$f" ]; then
    cp "$ROOT/$f" "$DIST/"
  fi
done

for d in assets blog clinicas kit projetos proposta sites; do
  if [ -d "$ROOT/$d" ]; then
    cp -r "$ROOT/$d" "$DIST/"
  fi
done

# --- Blog IA (Astro) ---
cd "$ROOT/blog-ia"
if [ ! -d node_modules ]; then
  npm ci
fi
npm run build
mkdir -p "$DIST/blog-ia"
cp -r "$ROOT/blog-ia/dist-root/blog-ia/." "$DIST/blog-ia/"

echo "Build concluido: $DIST"
