#!/usr/bin/env python3
"""Revisa el sitio generado antes de publicarlo. Sale con error si algo falla.

    python construir.py --produccion && python verificar.py

Revisa:
- que todo enlace, imagen, video y portada interna exista;
- que cada bloque JSON-LD se pueda leer;
- que no haya enlaces vacíos («#»);
- que no aparezcan RUT, teléfonos ni fechas de nacimiento;
- que no vuelvan los rasgos genéricos que se quitaron (rayas, flechas, «Por qué importa»,
  las tipografías y colores de la versión anterior).
"""
import json
import re
import sys
import urllib.parse
from pathlib import Path

AQUI = Path(__file__).resolve().parent
sitio = Path(sys.argv[1]) if len(sys.argv) > 1 else AQUI / "sitio"

PRIVADOS = {
    "RUT": r"\b\d{1,2}\.\d{3}\.\d{3}-[\dkK]\b",
    "teléfono": r"\+?56\s?9\s?\d{4}\s?\d{4}",
    "fecha de nacimiento": r"(?i)fecha de nacimiento",
}
GENERICOS = ["—", "→", "←", " · ", "Por qué importa", "Newsreader", "IBM Plex", "#f5f2ea", "#c2410c"]

errores = []
paginas = sorted(sitio.rglob("*.html"))
if not paginas:
    sys.exit(f"No hay páginas en {sitio}. Corre antes construir.py.")

bloques = 0
for f in paginas:
    rel = f.relative_to(sitio).as_posix()
    t = f.read_text(encoding="utf-8")
    for m in re.finditer(r'(?:href|src|poster)="([^"]*)"', t):
        u = m.group(1)
        if u == "#" or u == "":
            errores.append(f"{rel}: enlace vacío"); continue
        if u.startswith(("http:", "https:", "mailto:", "data:", "#")):
            continue
        ruta = urllib.parse.unquote(u.split("#")[0].split("?")[0])
        base = sitio if ruta.startswith("/") else f.parent  # la 404 usa rutas desde la raíz
        destino = (base / ruta.lstrip("/")).resolve()
        if destino.is_dir():
            destino = destino / "index.html"
        if not destino.exists():
            errores.append(f"{rel}: no existe {u}")
    for b in re.findall(r'<script type="application/ld\+json">(.*?)</script>', t, re.S):
        try:
            json.loads(b); bloques += 1
        except json.JSONDecodeError as e:
            errores.append(f"{rel}: JSON-LD inválido ({e})")
    for nombre, patron in PRIVADOS.items():
        if re.search(patron, t):
            errores.append(f"{rel}: aparece un dato privado ({nombre})")
    for g in GENERICOS:
        if g in t:
            errores.append(f"{rel}: aparece «{g}»")

for css in sitio.rglob("*.css"):
    t = css.read_text(encoding="utf-8")
    for g in GENERICOS[5:] + ["uppercase"]:
        if g in t:
            errores.append(f"{css.relative_to(sitio).as_posix()}: aparece «{g}»")

if not (sitio / "og.png").exists():
    errores.append("falta og.png")

print(f"{len(paginas)} páginas, {bloques} bloques JSON-LD.")
if errores:
    print("\n".join(errores))
    sys.exit(f"{len(errores)} problemas.")
print("Sin problemas.")
