#!/usr/bin/env python3
"""Genera el sitio estático (portada, blog y una página por artículo) desde contenido.json.

    python construir.py                # enlaces con index.html, para abrir los archivos sin servidor
    python construir.py --produccion   # URLs limpias, para GitHub Pages

El resultado queda en sitio/. No necesita dependencias.

Diseño: una hoja de respuestas. La estructura va en tinta de exclusión (rosada, como la que el lector
óptico ignora), lo que marca una persona va en grafito y el contenido en negro.
"""
import argparse
import datetime
import html
import json
import re
import shutil
from pathlib import Path

AQUI = Path(__file__).resolve().parent
FUENTES = ("https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:ital,wght@0,400;0,700;0,800;1,400"
           "&display=swap")

# Dibujos propios, uno por artículo. Se animan cuando se pasa el mouse por su contenedor .vivo.
FIGURAS = {
    "dif": '<svg class="fig fig-dif" viewBox="0 0 160 100" aria-hidden="true"><rect class="fondo" width="160" height="100"/><path class="tinta" d="M16 86 H148 M16 86 V12" style="stroke-width:1.1;opacity:.55"/><path class="tinta pred" d="M34 80 C 88 80, 100 20, 150 20" style="stroke:var(--exclusion);stroke-dasharray:4 4"/><path class="tinta curva" d="M18 80 C 72 80, 84 20, 134 20" style="stroke-width:2.2"/><circle class="marca-fig" cx="42" cy="78" r="2.8"/><circle class="marca-fig" cx="66" cy="73" r="2.8"/><circle class="marca-fig" cx="93" cy="49" r="2.8"/><circle class="marca-fig" cx="116" cy="31" r="2.8"/><circle class="marca-fig" cx="136" cy="22" r="2.8"/></svg>',
    "clave": '<svg class="fig fig-clave" viewBox="0 0 160 100" aria-hidden="true"><rect class="fondo" width="160" height="100"/><ellipse class="ovalo" cx="24" cy="20" rx="8" ry="6.6"/><text class="letra" x="24" y="20">A</text><rect class="renglon" x="40" y="18" width="88" height="4"/><ellipse class="ovalo" cx="24" cy="40" rx="8" ry="6.6"/><text class="letra" x="24" y="40">B</text><rect class="renglon" x="40" y="38" width="70" height="4"/><ellipse class="ovalo" cx="24" cy="60" rx="8" ry="6.6"/><text class="letra" x="24" y="60">C</text><rect class="renglon" x="40" y="58" width="100" height="4"/><ellipse class="ovalo" cx="24" cy="80" rx="8" ry="6.6"/><text class="letra" x="24" y="80">D</text><rect class="renglon" x="40" y="78" width="58" height="4"/><ellipse class="marca-fig marca" cx="24" cy="20" rx="8.6" ry="7.2"/></svg>',
    "revision": '<svg class="fig fig-revision" viewBox="0 0 160 100" aria-hidden="true"><rect class="fondo" width="160" height="100"/><g class="hoja-fig h1"><rect class="papel" x="55" y="16" width="50" height="68"/></g><g class="hoja-fig h2"><rect class="papel" x="55" y="16" width="50" height="68"/></g><g class="hoja-fig h3"><rect class="papel" x="55" y="16" width="50" height="68"/><rect class="renglon" x="62" y="26" width="36" height="3"/><rect class="renglon" x="62" y="35" width="30" height="3"/><rect class="renglon" x="62" y="44" width="36" height="3"/><rect class="renglon" x="62" y="53" width="22" height="3"/><path class="tinta" d="M82 69 l5 5 l9 -11" style="stroke:var(--grafito);stroke-width:2.4"/></g></svg>',
    "disp": '<svg class="fig fig-disp" viewBox="0 0 160 100" aria-hidden="true"><rect class="fondo" width="160" height="100"/><g class="op o0"><rect class="papel" x="20" y="44" width="28" height="12"/><text class="letra" x="34" y="50">A</text></g><g class="op o1"><rect class="papel" x="55" y="44" width="28" height="12"/><text class="letra" x="69" y="50">B</text></g><g class="op o2"><rect class="papel" x="90" y="44" width="28" height="12"/><text class="letra" x="104" y="50">C</text></g><g class="op o3"><rect class="papel" x="125" y="44" width="28" height="12"/><text class="letra" x="139" y="50">D</text></g></svg>',
    "pistas": '<svg class="fig fig-pistas" viewBox="0 0 160 100" aria-hidden="true"><rect class="fondo" width="160" height="100"/><path class="tinta" d="M20 84 H144"/><rect class="barra b0" x="30" y="48" width="18" height="36"/><rect class="barra b1" x="60" y="48" width="18" height="36"/><rect class="barra marca-fig b2" x="90" y="48" width="18" height="36"/><rect class="barra b3" x="120" y="48" width="18" height="36"/><text class="letra" x="39" y="93">A</text><text class="letra" x="69" y="93">B</text><text class="letra" x="99" y="93">C</text><text class="letra" x="129" y="93">D</text></svg>',
    "distr": '<svg class="fig fig-distr" viewBox="0 0 160 100" aria-hidden="true"><rect class="fondo" width="160" height="100"/><path class="tinta" d="M20 84 H144"/><rect class="barra b0" x="30" y="54" width="18" height="30"/><rect class="barra b1" x="60" y="24" width="18" height="60"/><rect class="barra b2" x="90" y="64" width="18" height="20"/><rect class="barra b3" x="120" y="39" width="18" height="45"/><text class="letra" x="39" y="93">1</text><text class="letra" x="69" y="93">2</text><text class="letra" x="99" y="93">3</text><text class="letra" x="129" y="93">4</text></svg>',
}

# Filtro que da a los rellenos el borde irregular de un lápiz grafito.
FILTRO_LAPIZ = ('<svg class="defs" width="0" height="0" aria-hidden="true" focusable="false"><filter id="lapiz">'
                '<feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="4" result="ruido"/>'
                '<feDisplacementMap in="SourceGraphic" in2="ruido" scale="2.4"/></filter></svg>')

BURBUJA = ('<svg class="burbuja" width="26" height="22" viewBox="0 0 26 22" aria-hidden="true">'
           '<ellipse class="ovalo" cx="13" cy="11" rx="11" ry="8.6"/>'
           '<ellipse class="relleno" cx="13" cy="11" rx="11.6" ry="9.2"/></svg>')

e = html.escape


def grilla_nombre(nombre="GABRIEL ORTEGA"):
    """El nombre marcado en la grilla de letras de una hoja de respuestas, con la Ñ incluida."""
    abc = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ"
    col, fila, arriba = 23, 19.5, 34
    ancho, alto = len(nombre) * col + 2, arriba + len(abc) * fila + 6
    defs = "".join(f'<g id="g{i}"><ellipse class="g-ovalo" rx="8" ry="6.6"/><text class="g-letra" y="3">{b}</text></g>'
                   for i, b in enumerate(abc))
    casillas, burbujas, marcas = [], [], []
    for c, letra in enumerate(nombre):
        x = c * col + col / 2 + 1
        casillas.append(f'<rect class="g-casilla" x="{x - 10:g}" y="2" width="20" height="26"/>')
        if letra != " ":
            casillas.append(f'<text class="g-escrita" x="{x:g}" y="21">{letra}</text>')
        for f, b in enumerate(abc):
            y = arriba + f * fila + fila / 2
            burbujas.append(f'<use href="#g{f}" x="{x:g}" y="{y:g}"/>')
            if b == letra:
                marcas.append(f'<ellipse class="g-marca" cx="{x:g}" cy="{y:g}" rx="8.6" ry="7.2" style="--c:{c}" '
                              f'data-c="{c}" data-f="{f}"/>')
    # El botón del juego va sobre la casilla vacía entre el nombre y el apellido.
    x = nombre.index(" ") * col + col / 2 + 1 - 10
    pos = f"left:{x / ancho:.3%};top:{2 / alto:.3%};width:{20 / ancho:.3%};height:{26 / alto:.3%}"
    jugar = (f'<button class="jugar" type="button" data-jugar aria-label="Jugar" aria-expanded="false" aria-controls="juegos" '
             f'style="{pos}"><svg viewBox="0 0 20 26" aria-hidden="true"><path class="iniciar" d="M6.5 7.5 15.5 13 6.5 18.5Z"/>'
             '<path class="detener" d="M6 8.5h8v9H6Z"/></svg></button>'
             f'<div class="juegos" id="juegos" hidden style="left:{(x + 10) / ancho:.3%};top:{31 / alto:.3%}">'
             '<button type="button" data-juego="serpiente">Serpiente</button>'
             '<button type="button" data-juego="bolitas">Bolitas</button></div>'
             '<p class="marcador" aria-live="polite"></p>')
    return (f'<svg class="grilla" viewBox="0 0 {ancho:g} {alto:g}" width="{ancho * 1.06:g}" height="{alto * 1.06:g}" role="img" '
            f'data-col="{col:g}" data-fila="{fila:g}" data-arriba="{arriba:g}" data-columnas="{len(nombre)}" data-filas="{len(abc)}" '
            f'aria-label="El nombre {nombre} marcado en la grilla de letras de una hoja de respuestas. '
            f'Las burbujas se pueden marcar con el mouse.">'
            f'<defs>{defs}</defs>{"".join(casillas)}{"".join(burbujas)}<g class="g-marcas">{"".join(marcas)}</g></svg>{jugar}')


def apellidos(autores):
    """«Gabriel Ortega, Abelino Jiménez y Pablo Dartnell» → «Ortega, Jiménez y Dartnell»."""
    nombres = [a.strip() for a in re.split(r", | y ", autores) if a.strip()]
    solo = [n.split()[-1] for n in nombres]
    return solo[0] if len(solo) == 1 else ", ".join(solo[:-1]) + " y " + solo[-1]


class Sitio:
    def __init__(self, datos, produccion, fecha):
        self.d = datos
        self.s = datos["sitio"]
        self.base = self.s["url"]
        self.produccion = produccion
        self.fecha = fecha
        self.posts = {p["slug"]: p for p in datos["posts"]}
        self.persona_id = self.base + "#gabriel"

    # Rutas
    def ir(self, raiz, ruta=""):
        """Enlace interno a una carpeta del sitio ("" es la portada)."""
        if self.produccion:
            return (raiz + ruta) or "./"
        return raiz + ruta + "index.html"

    def canonica(self, ruta=""):
        return self.base + ruta

    def externo(self, href, raiz):
        """Los enlaces del contenido que no llevan esquema son rutas internas."""
        if href.startswith(("http", "#", "mailto:")):
            return href
        return self.ir(raiz, href)

    # Piezas comunes
    def cabeza(self, titulo, descripcion, ruta, raiz, tipo, jsonld, imagen=None):
        imagen = imagen or self.base + "og.png"
        return f"""<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(titulo)}</title>
<meta name="description" content="{e(descripcion)}">
<link rel="canonical" href="{self.canonica(ruta)}">
<meta name="author" content="{e(self.s['nombre'])}">
<meta name="color-scheme" content="light dark">
<meta property="og:type" content="{tipo}">
<meta property="og:locale" content="es_CL">
<meta property="og:site_name" content="{e(self.s['nombre'])}">
<meta property="og:title" content="{e(titulo)}">
<meta property="og:description" content="{e(descripcion)}">
<meta property="og:url" content="{self.canonica(ruta)}">
<meta property="og:image" content="{imagen}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">
{json.dumps({"@context": "https://schema.org", "@graph": jsonld}, ensure_ascii=False, indent=1)}
</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="{FUENTES}" rel="stylesheet">
<link rel="stylesheet" href="{raiz}assets/site.css">
</head>
"""

    def cabecera(self, raiz, actual=""):
        portada = "" if actual == "portada" else self.ir(raiz)
        marca = ' aria-current="page"' if actual == "blog" else ""
        return f"""<a class="saltar" href="#contenido">Ir al contenido</a>
{FILTRO_LAPIZ}
<div class="hoja">
<header class="cabecera">
  <a class="firma" href="{self.ir(raiz)}">{e(self.s['nombre'])}</a>
  <nav aria-label="Sitio">
    <ul>
      <li><a href="{portada}#publicaciones">Publicaciones</a></li>
      <li><a href="{portada}#trayectoria">Trayectoria</a></li>
      <li><a href="{self.ir(raiz, 'blog/')}"{marca}>Blog</a></li>
      <li><button class="tema" data-tema type="button">Claro u oscuro</button></li>
    </ul>
  </nav>
</header>
"""

    def pie(self, raiz):
        return f"""<footer class="pie">
  <p>Actualizado en {e(self.s["actualizado"])}. Sitio estático publicado en GitHub Pages.</p>
</footer>
</div>
<script src="{raiz}assets/site.js"></script>
</body>
</html>
"""

    def persona(self):
        return {
            "@type": "Person", "@id": self.persona_id, "name": self.s["nombre"], "alternateName": "Gabriel Ortega",
            "url": self.base, "jobTitle": "Ingeniero civil matemático", "description": self.s["descripcion"],
            "alumniOf": {"@type": "CollegeOrUniversity", "name": "Universidad de Chile"},
            "knowsAbout": ["Psicometría", "Evaluación educacional", "Pruebas de selección múltiple", "Teoría de respuesta al ítem",
                           "Inferencia bayesiana", "Estimación automática de dificultad de ítems", "Seguimiento ocular"],
            "sameAs": [x["href"] for x in self.s["enlaces"] if x["href"].startswith("http")],
        }

    def articulo(self, paper):
        autores = [a.strip() for a in re.split(r", | y ", paper["autores"]) if a.strip()]
        return {
            "@type": "ScholarlyArticle", "headline": paper["titulo"],
            "author": [{"@type": "Person", "name": a} for a in autores],
            "isPartOf": {"@type": "Periodical", "name": paper["revista"]},
            "datePublished": paper["anio"], "inLanguage": "en", "sameAs": "https://doi.org/" + paper["doi"],
        }

    @staticmethod
    def fuente(paper):
        """Revista y volumen. En los preprints el detalle ya nombra el repositorio."""
        if paper["detalle"].startswith(paper["revista"]):
            texto = e(paper["detalle"])
        else:
            texto = f'<i>{e(paper["revista"])}</i>, {e(paper["detalle"])}'
        if paper.get("estado"):
            texto += f'. {e(paper["estado"])}'
        if paper.get("abierto"):
            texto += ". Acceso abierto"
        return texto + "."

    # Portada
    def portada(self):
        d, s, raiz = self.d, self.s, ""
        enlaces = "\n".join(f'        <li><a href="{self.externo(x["href"], raiz)}">{e(x["texto"])}</a></li>'
                            for x in s["enlaces"] if not x["href"].startswith("blog"))
        sobre = "\n".join(f"        <p>{p}</p>" for p in d["sobre"])

        lineas = []
        for n, l in enumerate(d["lineas"], 1):
            items = "\n".join(
                f'          <li><a href="{self.ir(raiz, "blog/" + slug + "/")}">{e(self.posts[slug]["titulo"])}</a></li>'
                for slug in l["posts"])
            lineas.append(f"""      <li class="linea">
        <span class="num" aria-hidden="true">{n}</span>
        <div>
          <h3>{e(l['titulo'])}</h3>
          <p class="periodo">{e(l['periodo'])}</p>
          <p>{e(l['texto'])}</p>
          <ul class="explicados">
{items}
          </ul>
        </div>
      </li>""")

        pubs = []
        for n, p in enumerate(d["posts"], 1):
            paper, destino = p["paper"], self.ir(raiz, "blog/" + p["slug"] + "/")
            explica = (f'Explicación en español y video de {e(p["video"]["duracion_texto"])}' if p.get("video")
                       else "Explicación en español")
            otros = "".join(f' <a href="{x["href"]}">{e(x["texto"])}</a>' for x in paper.get("enlaces", []))
            pubs.append(f"""      <li class="fila">
        {BURBUJA}
        <span class="num" aria-hidden="true">{n}</span>
        <div class="cuerpo">
          <h3>{e(paper['titulo'])}</h3>
          <p class="meta">{e(apellidos(paper['autores']))}. {self.fuente(paper)}</p>
          <p class="otros"><a href="https://doi.org/{paper['doi']}">DOI</a>{otros}</p>
        </div>
        <p class="explica"><a href="{destino}">{explica}</a></p>
      </li>""")

        tray = "\n".join(f"""      <dt>{e(t['periodo'])}</dt>
      <dd><strong>{e(t['lugar'])}</strong><span class="rol">{e(t['rol'])}</span><p>{e(t['texto'])}</p></dd>"""
                         for t in d["trayectoria"])
        form = []
        for f in d["formacion"]:
            enlace = (f' <a href="{f["enlace"]["href"]}">{e(f["enlace"]["texto"])}</a>' if f.get("enlace") else "")
            form.append(f"""      <dt>{e(f['periodo'])}</dt>
      <dd><strong>{e(f['titulo'])}</strong><span class="rol">{e(f['lugar'])}</span><p>{e(f['texto'])}{enlace}</p></dd>""")
        charlas = "\n".join(f"""      <dt>{e(c["anio"])}</dt>
      <dd><span class="charla">{e(c["titulo"])}</span><span class="rol">{e(c["evento"])}</span></dd>"""
                            for c in d["charlas"])

        jsonld = [self.persona(),
                  {"@type": "WebSite", "@id": self.base + "#sitio", "url": self.base, "name": s["nombre"], "inLanguage": "es",
                   "author": {"@id": self.persona_id}}]
        titulo = f"{s['nombre']} | Psicometría y evaluación educacional"
        return self.cabeza(titulo, s["descripcion"], "", raiz, "profile", jsonld) + f"""<body>
{self.cabecera(raiz, 'portada')}<main id="contenido">
  <div class="portada">
    <div>
      <h1>{e(s['nombre'])}</h1>
      <p class="lema">{e(s['lema'])}</p>
      <ul class="enlaces">
{enlaces}
      </ul>
      <section id="sobre" aria-labelledby="t-sobre">
        <h2 id="t-sobre">Sobre mí</h2>
{sobre}
      </section>
    </div>
    <figure class="grilla-nombre">
      {grilla_nombre()}
    </figure>
  </div>

  <section id="investigacion" aria-labelledby="t-investigacion">
    <h2 id="t-investigacion">Investigación</h2>
    <p class="entradilla">{e(d['investigacion_entrada'])}</p>
    <ol class="lineas">
{chr(10).join(lineas)}
    </ol>
  </section>

  <section id="publicaciones" aria-labelledby="t-publicaciones">
    <h2 id="t-publicaciones">Publicaciones</h2>
    <p class="entradilla">Cada artículo tiene una explicación en español con un video corto. Están todas en el <a href="{self.ir(raiz, 'blog/')}">blog</a>.</p>
    <ol class="filas">
{chr(10).join(pubs)}
    </ol>
  </section>

  <section id="trayectoria" aria-labelledby="t-trayectoria">
    <h2 id="t-trayectoria">Trayectoria</h2>
    <p class="entradilla">{e(d['trayectoria_entrada'])}</p>
    <dl class="tray">
{tray}
    </dl>
    <h3 class="subsec">Formación</h3>
    <dl class="tray">
{chr(10).join(form)}
    </dl>
    <p class="nota">{d['trayectoria_nota']}</p>
  </section>

  <section id="charlas" aria-labelledby="t-charlas">
    <h2 id="t-charlas">Charlas</h2>
    <dl class="tray">
{charlas}
    </dl>
  </section>
</main>
{self.pie(raiz)}"""

    # Blog
    def blog(self):
        raiz, ruta = "../", "blog/"
        descripcion = "Los artículos en los que he participado, explicados en español y con un video corto cada uno."
        filas = []
        for n, p in enumerate(self.d["posts"], 1):
            paper = p["paper"]
            video = f' Video de {e(p["video"]["duracion_texto"])}.' if p.get("video") else ""
            destino = self.ir("", p["slug"] + "/")
            filas.append(f"""    <li class="fila vivo">
      {BURBUJA}
      <span class="num" aria-hidden="true">{n}</span>
      <div class="cuerpo">
        <h2><a href="{destino}">{e(p['titulo'])}</a></h2>
        <p class="resumen">{e(p['bajada'])}</p>
        <p class="meta"><i>{e(paper['revista'])}</i>, {e(paper['anio'])}.{video}</p>
      </div>
      <a class="mini" href="{destino}" tabindex="-1" aria-hidden="true">{FIGURAS[p['fig']]}</a>
    </li>""")
        jsonld = [{
            "@type": "Blog", "@id": self.canonica(ruta) + "#blog", "url": self.canonica(ruta), "name": "Artículos explicados",
            "description": descripcion, "inLanguage": "es", "author": {"@id": self.persona_id},
            "blogPost": [{"@type": "BlogPosting", "headline": p["titulo"], "url": self.canonica("blog/" + p["slug"] + "/")}
                         for p in self.d["posts"]],
        }, self.persona()]
        return self.cabeza(f"Artículos explicados | {self.s['nombre']}", descripcion, ruta, raiz, "website", jsonld) + f"""<body>
{self.cabecera(raiz, 'blog')}<main id="contenido" class="blog">
  <h1>Artículos explicados</h1>
  <p class="bajada">Cada artículo en el que he participado, explicado en español en pocos párrafos y con un video corto.</p>
  <ol class="filas">
{chr(10).join(filas)}
  </ol>
</main>
{self.pie(raiz)}"""

    def post(self, i):
        p = self.d["posts"][i]
        paper, raiz, ruta = p["paper"], "../../", f"blog/{p['slug']}/"
        url, video = self.canonica(ruta), p.get("video")

        if video:
            bloque = f"""  <figure class="video">
    <video controls playsinline preload="metadata" poster="{raiz}assets/video/{video['poster']}">
      <source src="{raiz}assets/video/{video['archivo']}" type="video/mp4">
    </video>
    <figcaption>Video de {e(video['duracion_texto'])}, sin sonido. El texto aparece en pantalla.</figcaption>
  </figure>"""
            lineas = "\n".join(f"      <li>{e(t)}</li>" for t in video["transcripcion"])
            transcripcion = f"""  <details class="transcripcion">
    <summary>{BURBUJA}Texto del video</summary>
    <ol>
{lineas}
    </ol>
  </details>
"""
        else:
            bloque = f"""  <figure class="video vivo">
    <div class="marco">{FIGURAS[p['fig']]}<span class="aviso">Video en preparación</span></div>
  </figure>"""
            transcripcion = ""

        otros = "".join(f'<a href="{x["href"]}">{e(x["texto"])}</a>' for x in paper.get("enlaces", []))

        h1, bajada = f"<h1>{e(p['titulo'])}</h1>", f"<p class=\"bajada\">{e(p['bajada'])}</p>"
        titulo = f"  {h1}\n  {bajada}"
        pagina = paper.get("primera_pagina")
        if pagina:  # primera página del artículo publicado, enlazada al original
            titulo = f"""  <div class="encabezado">
    <div>
      {h1}
      {bajada}
    </div>
    <a class="primera-pagina" href="https://doi.org/{paper['doi']}">
      <img src="{raiz}assets/publicaciones/{pagina['archivo']}" width="{pagina['ancho']}" height="{pagina['alto']}" alt="Leer el artículo en {e(paper['revista'])}">
    </a>
  </div>"""

        vecinos = []
        if i > 0:
            a = self.d["posts"][i - 1]
            vecinos.append(f'<a class="ant" href="{self.ir("../", a["slug"] + "/")}"><span class="dir">Anterior</span><span class="t">{e(a["titulo"])}</span></a>')
        if i < len(self.d["posts"]) - 1:
            s = self.d["posts"][i + 1]
            vecinos.append(f'<a class="sig" href="{self.ir("../", s["slug"] + "/")}"><span class="dir">Siguiente</span><span class="t">{e(s["titulo"])}</span></a>')

        entrada = {
            "@type": "BlogPosting", "@id": url + "#post", "headline": p["titulo"], "description": p["frase"], "inLanguage": "es",
            "url": url, "mainEntityOfPage": url, "datePublished": self.fecha, "dateModified": self.fecha,
            "author": {"@id": self.persona_id}, "publisher": {"@id": self.persona_id}, "about": self.articulo(paper),
        }
        jsonld = [entrada, self.persona(), {
            "@type": "BreadcrumbList", "itemListElement": [
                {"@type": "ListItem", "position": 1, "name": "Inicio", "item": self.base},
                {"@type": "ListItem", "position": 2, "name": "Blog", "item": self.canonica("blog/")},
                {"@type": "ListItem", "position": 3, "name": p["titulo"], "item": url}]}]
        imagen = None
        if video:
            imagen = self.base + "assets/video/" + video["poster"]
            entrada["image"] = imagen
            entrada["video"] = {"@id": url + "#video"}
            jsonld.insert(1, {
                "@type": "VideoObject", "@id": url + "#video", "name": p["titulo"], "description": p["frase"],
                "thumbnailUrl": imagen, "contentUrl": self.base + "assets/video/" + video["archivo"],
                "uploadDate": self.fecha, "duration": video["duracion"], "inLanguage": "es",
                "transcript": " ".join(video["transcripcion"])})

        return self.cabeza(f"{p['titulo']} | {self.s['nombre']}", p["frase"], ruta, raiz, "article", jsonld, imagen) + f"""<body>
{self.cabecera(raiz)}<main id="contenido" class="post">
  <p class="volanta"><a href="{self.ir('../')}">Artículos explicados</a></p>
{titulo}
{bloque}
  <div class="recuadro frase">
    <p class="leyenda">En una frase</p>
    <p>{e(p['frase'])}</p>
  </div>
  <h2>Contexto</h2>
  <p>{e(p['pregunta'])}</p>
  <h2>Qué hicimos</h2>
  <p>{e(p['hicimos'])}</p>
  <h2>Resultados</h2>
  <p>{e(p['encontramos'])}</p>
  <p>{e(p['importa'])}</p>
  <aside class="recuadro ficha" aria-label="Datos del artículo">
    <p class="leyenda">El artículo</p>
    <h2>{e(paper['titulo'])}</h2>
    <p>{e(paper['autores'])}.</p>
    <p>{self.fuente(paper)}</p>
    <div class="botones"><a class="principal" href="https://doi.org/{paper['doi']}">Leer el artículo</a>{otros}</div>
  </aside>
{transcripcion}  <nav class="vecinos" aria-label="Otros artículos">{''.join(vecinos)}</nav>
</main>
{self.pie(raiz)}"""

    def no_encontrada(self):
        raiz = "/" if self.produccion else ""
        jsonld = [{"@type": "WebPage", "name": "Página no encontrada"}]
        cabeza = self.cabeza(f"Página no encontrada | {self.s['nombre']}", "Esta página no existe.", "404.html", raiz, "website", jsonld)
        cabeza = cabeza.replace('<meta name="description"', '<meta name="robots" content="noindex">\n<meta name="description"', 1)
        return cabeza + f"""<body>
{self.cabecera(raiz)}<main id="contenido" class="post">
  <h1>Esta página no existe</h1>
  <p class="bajada">Puede que el enlace haya cambiado. Vuelve a la <a href="{self.ir(raiz)}">portada</a> o revisa los <a href="{self.ir(raiz, 'blog/')}">artículos explicados</a>.</p>
</main>
{self.pie(raiz)}"""

    def sitemap(self):
        rutas = ["", "blog/"] + [f"blog/{p['slug']}/" for p in self.d["posts"]]
        urls = "\n".join(f"  <url><loc>{self.canonica(r)}</loc><lastmod>{self.fecha}</lastmod></url>" for r in rutas)
        return f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{urls}\n</urlset>\n'


def escribir(ruta, texto):
    ruta.parent.mkdir(parents=True, exist_ok=True)
    ruta.write_text(texto, encoding="utf-8", newline="\n")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--produccion", action="store_true", help="URLs limpias para GitHub Pages")
    ap.add_argument("--fecha", default=datetime.date.today().isoformat(), help="Fecha de publicación (AAAA-MM-DD)")
    ap.add_argument("--salida", default=str(AQUI / "sitio"))
    a = ap.parse_args()

    datos = json.loads((AQUI / "contenido.json").read_text(encoding="utf-8"))
    sitio, salida = Sitio(datos, a.produccion, a.fecha), Path(a.salida)
    if salida.exists():
        shutil.rmtree(salida)

    escribir(salida / "index.html", sitio.portada())
    escribir(salida / "blog" / "index.html", sitio.blog())
    for i, p in enumerate(datos["posts"]):
        escribir(salida / "blog" / p["slug"] / "index.html", sitio.post(i))
    escribir(salida / "404.html", sitio.no_encontrada())
    escribir(salida / "sitemap.xml", sitio.sitemap())
    escribir(salida / "robots.txt", f"User-agent: *\nAllow: /\n\nSitemap: {sitio.base}sitemap.xml\n")
    escribir(salida / ".nojekyll", "")

    (salida / "assets").mkdir(parents=True, exist_ok=True)
    for nombre in ("site.css", "site.js"):
        shutil.copy2(AQUI / "fuente" / nombre, salida / "assets" / nombre)
    shutil.copy2(AQUI / "fuente" / "og.png", salida / "og.png")  # vista previa al compartir
    for carpeta in ("video", "publicaciones"):
        if (AQUI / "fuente" / carpeta).is_dir():
            shutil.copytree(AQUI / "fuente" / carpeta, salida / "assets" / carpeta)

    paginas = sorted(str(x.relative_to(salida)).replace("\\", "/") for x in salida.rglob("*.html"))
    print(f"{len(paginas)} páginas en {salida}:")
    for x in paginas:
        print("  " + x)


if __name__ == "__main__":
    main()
