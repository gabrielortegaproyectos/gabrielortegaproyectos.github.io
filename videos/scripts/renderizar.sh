#!/usr/bin/env bash
# Uso, desde videos/: bash scripts/renderizar.sh [id ...]
# Renderiza los videos y su portada (cuadro 160) en videos/out/.
set -euo pipefail
cd "$(dirname "$0")/.."
declare -A SLUG=(
  [AnteLaDudaMarcaLaC]=ante-la-duda-marca-la-c
  [ColumnaOCuadricula]=columna-o-cuadricula
  [DificultadConSoloLeer]=dificultad-con-solo-leer-la-pregunta
  [DistractorMasTentador]=distractor-mas-tentador-al-medio
  [QueRecomiendanLosManuales]=que-recomiendan-los-manuales
  [LaPosicionDaPistas]=la-posicion-da-pistas
)
IDS=("$@"); [ ${#IDS[@]} -eq 0 ] && IDS=("${!SLUG[@]}")
mkdir -p out
for id in "${IDS[@]}"; do
  s=${SLUG[$id]}
  npx remotion render "$id" "out/$s.mp4" --log=error
  npx remotion still "$id" "out/$s.jpg" --frame=160 --image-format=jpeg --jpeg-quality=88 --log=error
  echo "listo $id"
done
