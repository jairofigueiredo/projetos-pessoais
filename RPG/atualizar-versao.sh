#!/bin/sh
# Troca o número de versão dos scripts e estilos nas páginas, para o navegador
# baixar os arquivos novos depois de cada atualização (evita o cache antigo).
cd "$(dirname "$0")" || exit 1
V=$(date +%Y%m%d%H%M)
for f in fichas/*/index.html grimorios/*.html evolucao/*.html compras/*.html campanhas/*/index.html index.html; do
  sed -i -E "s#(src=\"[^\"]*(js|dados)/[a-z-]+\.js)(\?v=[0-9]+)?\"#\1?v=$V\"#g; s#(href=\"[^\"]*css/(paginas|pergaminho|evolucao|compras)\.css)(\?v=[0-9]+)?\"#\1?v=$V\"#g" "$f"
done
for f in diario/*.md personagens/*/*.md; do
  sed -i -E "s#((diario|topo)\.(js|css))(\?v=[0-9]+)?\"#\1?v=$V\"#g" "$f"
done
echo "Versão $V"
