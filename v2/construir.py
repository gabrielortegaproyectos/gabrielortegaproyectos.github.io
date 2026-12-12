#!/usr/bin/env python3
"""Genera el sitio estático (portada, blog y una página por artículo) desde contenido.json.

    python construir.py                # enlaces con index.html, para abrir los archivos sin servidor
    python construir.py --produccion   # URLs limpias, para GitHub Pages

El resultado queda en sitio/. No necesita dependencias.
"""
import argparse
import datetime
import html
import json
import re
import shutil
from pathlib import Path

AQUI = Path(__file__).resolve().parent
FUENTES = ("https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500"
           "&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400"
           "&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&display=swap")

# Dibujos propios, uno por artículo. Se animan cuando se pasa el mouse por su contenedor .vivo.
FIGURAS = {
    "dif": '<svg class="fig fig-dif" viewBox="0 0 160 100" aria-hidden="true"><rect class="fondo" width="160" height="100" rx="6"/><path class="tinta" d="M16 86 H148 M16 86 V12" style="stroke-width:1.1;opacity:.55"/><path class="tinta pred" d="M34 80 C 88 80, 100 20, 150 20" style="stroke:var(--fig-accent);stroke-dasharray:4 4"/><path class="tinta curva" d="M18 80 C 72 80, 84 20, 134 20" style="stroke-width:2.2"/><circle class="acento" cx="42" cy="78" r="2.6"/><circle class="acento" cx="66" cy="73" r="2.6"/><circle class="acento" cx="93" cy="49" r="2.6"/><circle class="acento" cx="116" cy="31" r="2.6"/><circle class="acento" cx="136" cy="22" r="2.6"/></svg>',
    "clave": '<svg class="fig fig-clave" viewBox="0 0 160 100" aria-hidden="true"><rect class="fondo" width="160" height="100" rx="6"/><circle class="tinta" cx="24" cy="20" r="7"/><text class="letra" x="24" y="20">A</text><rect class="suave" x="40" y="17" width="88" height="6" rx="3"/><circle class="tinta" cx="24" cy="40" r="7"/><text class="letra" x="24" y="40">B</text><rect class="suave" x="40" y="37" width="70" height="6" rx="3"/><circle class="tinta" cx="24" cy="60" r="7"/><text class="letra" x="24" y="60">C</text><rect class="suave" x="40" y="57" width="100" height="6" rx="3"/><circle class="tinta" cx="24" cy="80" r="7"/><text class="letra" x="24" y="80">D</text><rect class="suave" x="40" y="77" width="58" height="6" rx="3"/><circle class="acento marca" cx="24" cy="20" r="7"/></svg>',
    "revision": '<svg class="fig fig-revision" viewBox="0 0 160 100" aria-hidden="true"><rect class="fondo" width="160" height="100" rx="6"/><g class="hoja h1"><rect class="papel" x="55" y="16" width="50" height="68" rx="3"/></g><g class="hoja h2"><rect class="papel" x="55" y="16" width="50" height="68" rx="3"/></g><g class="hoja h3"><rect class="papel" x="55" y="16" width="50" height="68" rx="3"/><rect class="suave" x="62" y="26" width="36" height="4" rx="2"/><rect class="suave" x="62" y="35" width="30" height="4" rx="2"/><rect class="suave" x="62" y="44" width="36" height="4" rx="2"/><rect class="suave" x="62" y="53" width="22" height="4" rx="2"/><path class="tinta" d="M82 69 l5 5 l9 -11" style="stroke:var(--fig-accent);stroke-width:2.2"/></g></svg>',
    "disp": '<svg class="fig fig-disp" viewBox="0 0 160 100" aria-hidden="true"><rect class="fondo" width="160" height="100" rx="6"/><g class="op o0"><rect class="papel" x="20" y="44" width="28" height="12" rx="6"/><text class="letra" x="34" y="50">A</text></g><g class="op o1"><rect class="papel" x="55" y="44" width="28" height="12" rx="6"/><text class="letra" x="69" y="50">B</text></g><g class="op o2"><rect class="papel" x="90" y="44" width="28" height="12" rx="6"/><text class="letra" x="104" y="50">C</text></g><g class="op o3"><rect class="papel" x="125" y="44" width="28" height="12" rx="6"/><text class="letra" x="139" y="50">D</text></g></svg>',
    "pistas": '<svg class="fig fig-pistas" viewBox="0 0 160 100" aria-hidden="true"><rect class="fondo" width="160" height="100" rx="6"/><path class="tinta" d="M20 84 H144"/><rect class="suave barra b0" x="30" y="48" width="18" height="36" rx="2"/><rect class="suave barra b1" x="60" y="48" width="18" height="36" rx="2"/><rect class="acento barra b2" x="90" y="48" width="18" height="36" rx="2"/><rect class="suave barra b3" x="120" y="48" width="18" height="36" rx="2"/><text class="letra" x="39" y="92">A</text><text class="letra" x="69" y="92">B</text><text class="letra" x="99" y="92">C</text><text class="letra" x="129" y="92">D</text></svg>',
    "distr": '<svg class="fig fig-distr" viewBox="0 0 160 100" aria-hidden="true"><rect class="fondo" width="160" height="100" rx="6"/><path class="tinta" d="M20 84 H144"/><rect class="suave barra b0" x="30" y="54" width="18" height="30" rx="2"/><rect class="suave barra b1" x="60" y="24" width="18" height="60" rx="2"/><rect class="suave barra b2" x="90" y="64" width="18" height="20" rx="2"/><rect class="suave barra b3" x="120" y="39" width="18" height="45" rx="2"/><text class="letra" x="39" y="92">1</text><text class="letra" x="69" y="92">2</text><text class="letra" x="99" y="92">3</text><text class="letra" x="129" y="92">4</text></svg>',
}

e = html.escape


def ojos(ancho):
    return (f'<svg viewBox="0 0 64 32" width="{ancho}" height="{ancho // 2}" aria-hidden="true"><g class="parpado">'
            '<ellipse class="esclera" cx="18" cy="16" rx="12" ry="12"/><ellipse class="esclera" cx="46" cy="16" rx="12" ry="12"/>'
            '<circle class="pupila" cx="18" cy="16" r="5"/><circle class="pupila" cx="46" cy="16" r="5"/></g>'
            '<path class="feliz" d="M8 19 q10 -11 20 0 M36 19 q10 -11 20 0"/></svg>')


class Sitio:
    def __init__(self, datos, produccion, fecha):
        self.d = datos
        self.s = datos["sitio"]
        self.base = self.s["url"]
        self.produccion = produccion
        self.fecha = fecha
        self.posts = {p["slug"]: p for p in datos["posts"]}
        self.persona_id = self.base + "#gabriel"

    # ── Rutas ──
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

    # ── Piezas comunes ──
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
        marca = ' aria-current="page"' if actual == "blog" else ""
        return f"""<header class="cabecera">
  <div class="cabecera-in">
    <a class="sitio" href="{self.ir(raiz)}" aria-label="Ir a la portada"><span class="ojos" data-ojos>{ojos(40)}</span><span>{e(self.s['nombre'])}</span></a>
    <nav aria-label="Sitio">
      <a href="{self.ir(raiz)}">Inicio</a>
      <a href="{self.ir(raiz, 'blog/')}"{marca}>Blog</a>
      <button class="tema" data-tema type="button">Claro / oscuro</button>
    </nav>
  </div>
</header>
"""

    def pie(self):
        return f'<footer class="pie">Actualizado en {e(self.s["actualizado"])} · Sitio estático en GitHub Pages.</footer>'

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

    # ── Portada ──
    def portada(self):
        d, s, raiz = self.d, self.s, ""
        letras = [("sobre", "A", "Sobre mí"), ("investigacion", "B", "Investigación"), ("publicaciones", "C", "Publicaciones"),
                  ("trayectoria", "D", "Trayectoria"), ("charlas", "E", "Charlas")]
        indice = "\n".join(f'        <li><a href="#{i}"><span class="burbuja">{l}</span><span class="raya"></span>{e(t)}</a></li>'
                           for i, l, t in letras)
        enlaces = "\n".join(f'      <li><a href="{self.externo(x["href"], raiz)}">{e(x["texto"])}</a></li>' for x in s["enlaces"])
        sobre = "\n".join(f"      <p>{p}</p>" for p in d["sobre"])

        lineas = []
        for n, l in enumerate(d["lineas"], 1):
            items = "\n".join(
                f'            <li><a href="{self.ir(raiz, "blog/" + slug + "/")}">{e(self.posts[slug]["titulo"])}</a></li>'
                for slug in l["posts"])
            lineas.append(f"""        <li class="linea">
          <span class="num" aria-hidden="true">{n}</span>
          <h3>{e(l['titulo'])}</h3>
          <span class="periodo">{e(l['periodo'])}</span>
          <p>{e(l['texto'])}</p>
          <ul>
{items}
          </ul>
        </li>""")

        pubs = []
        for p in d["posts"]:
            paper, destino = p["paper"], self.ir(raiz, "blog/" + p["slug"] + "/")
            etiqueta = f'<span class="etiqueta">{e(paper["estado"])}</span>\n            ' if paper.get("estado") else ""
            if p.get("video"):
                explica = f'<a class="explica" href="{destino}"><span class="play"></span>Explicación y video ({e(p["video"]["duracion_texto"])})</a>'
            else:
                explica = f'<a class="explica" href="{destino}">Explicación</a>'
            otros = "".join(f'<a href="{x["href"]}">{e(x["texto"])}</a>' for x in paper.get("enlaces", []))
            pubs.append(f"""        <li class="pub vivo">
          <a class="mini" href="{destino}" tabindex="-1" aria-hidden="true">{FIGURAS[p['fig']]}</a>
          <div>
            {etiqueta}<h3><a href="{destino}">{e(paper['titulo'])}</a></h3>
            <p class="autores">{paper['autores_corto']}</p>
            <p class="revista"><i>{e(paper['revista'])}</i>, {e(paper['detalle'])}</p>
            <p class="mas">{explica}{otros}<a href="https://doi.org/{paper['doi']}">DOI</a></p>
          </div>
        </li>""")

        tray = "\n".join(f"""        <li class="exp"><span class="periodo">{e(t['periodo'])}</span><div><h3>{e(t['lugar'])}</h3><p class="inst">{e(t['rol'])}</p><p>{e(t['texto'])}</p></div></li>"""
                         for t in d["trayectoria"])
        form = []
        for f in d["formacion"]:
            enlace = (f' <a class="subrayado" href="{f["enlace"]["href"]}">{e(f["enlace"]["texto"])}</a>' if f.get("enlace") else "")
            form.append(f"""        <li class="exp"><span class="periodo">{e(f['periodo'])}</span><div><h3>{e(f['titulo'])}</h3><p class="inst">{e(f['lugar'])}</p><p>{e(f['texto'])}{enlace}</p></div></li>""")
        charlas = "\n".join(
            f'        <li><span class="anio">{e(c["anio"])}</span><span>{e(c["titulo"])}<span class="evento">{e(c["evento"])}</span></span></li>'
            for c in d["charlas"])

        jsonld = [self.persona(),
                  {"@type": "WebSite", "@id": self.base + "#sitio", "url": self.base, "name": s["nombre"], "inLanguage": "es",
                   "author": {"@id": self.persona_id}}]
        titulo = f"{s['nombre']} · Psicometría y evaluación educacional"
        return self.cabeza(titulo, s["descripcion"], "", raiz, "profile", jsonld) + f"""<body data-halo>
<div class="wrap">
  <aside>
    <button class="ojos entra" data-ojos style="--i:0" title="Estudio hacia dónde miramos al responder una prueba" aria-label="Ojos que siguen el cursor">{ojos(64)}</button>
    <h1 class="entra" style="--i:1">{e(s['nombre'])}</h1>
    <p class="rol entra" style="--i:2">{e(s['rol'])}</p>
    <p class="lema entra" style="--i:3">{e(s['lema'])}</p>
    <nav class="indice entra" data-indice style="--i:4" aria-label="Secciones">
      <ol>
{indice}
      </ol>
    </nav>
    <ul class="enlaces entra" style="--i:5">
{enlaces}
      <li><button class="tema" data-tema type="button">Claro / oscuro</button></li>
    </ul>
  </aside>

  <main class="portada">
    <section id="sobre" class="entra" style="--i:3">
      <h2 class="sec" data-letra="A">Sobre mí</h2>
{sobre}
    </section>

    <section id="investigacion">
      <h2 class="sec" data-letra="B">Investigación</h2>
      <p class="entrada">{e(d['investigacion_entrada'])}</p>
      <ol class="lineas">
{chr(10).join(lineas)}
      </ol>
    </section>

    <section id="publicaciones">
      <h2 class="sec" data-letra="C">Publicaciones <a href="{self.ir(raiz, 'blog/')}">Todas explicadas →</a></h2>
      <ol class="lista">
{chr(10).join(pubs)}
      </ol>
    </section>

    <section id="trayectoria">
      <h2 class="sec" data-letra="D">Trayectoria</h2>
      <p class="entrada">{e(d['trayectoria_entrada'])}</p>
      <ol class="lista">
{tray}
      </ol>
      <h3 class="subsec">Formación</h3>
      <ol class="lista">
{chr(10).join(form)}
      </ol>
      <p class="nota">{d['trayectoria_nota']}</p>
    </section>

    <section id="charlas">
      <h2 class="sec" data-letra="E">Charlas</h2>
      <ul class="charlas">
{charlas}
      </ul>
    </section>

    {self.pie()}
  </main>
</div>
<script src="{raiz}assets/site.js"></script>
</body>
</html>
"""

    # ── Blog ──
    def meta_post(self, p):
        paper = p["paper"]
        video = (f' · <span class="con-video"><span class="play"></span>video {e(p["video"]["duracion_texto"])}</span>'
                 if p.get("video") else "")
        return f'{e(paper["revista"])} · {e(paper["anio"])}{video}'

    def blog(self):
        raiz, ruta = "../", "blog/"
        descripcion = ("Los artículos en los que he participado, explicados en pocas líneas y sin jerga, "
                       "cada uno con un video breve.")
        tarjetas = "\n".join(f"""    <li class="tarjeta vivo">
      <a href="{self.ir('', p['slug'] + '/')}">
        <div class="lam">{FIGURAS[p['fig']]}</div>
        <div class="cuerpo">
          <span class="meta">{self.meta_post(p)}</span>
          <h2>{e(p['titulo'])}</h2>
          <p>{e(p['bajada'])}</p>
        </div>
      </a>
    </li>""" for p in self.d["posts"])
        jsonld = [{
            "@type": "Blog", "@id": self.canonica(ruta) + "#blog", "url": self.canonica(ruta), "name": "Artículos explicados",
            "description": descripcion, "inLanguage": "es", "author": {"@id": self.persona_id},
            "blogPost": [{"@type": "BlogPosting", "headline": p["titulo"], "url": self.canonica("blog/" + p["slug"] + "/")}
                         for p in self.d["posts"]],
        }, self.persona()]
        return self.cabeza(f"Artículos explicados · {self.s['nombre']}", descripcion, ruta, raiz, "website", jsonld) + f"""<body data-halo>
{self.cabecera(raiz, 'blog')}<main class="columna ancha">
  <p class="volanta entra">Blog</p>
  <h1 class="titular entra" style="--i:1">Artículos explicados</h1>
  <p class="bajada entra" style="--i:2">Cada artículo en el que he participado, contado en pocas líneas y sin jerga, con un video breve.</p>
  <ul class="rejilla">
{tarjetas}
  </ul>
</main>
<script src="{raiz}assets/site.js"></script>
</body>
</html>
"""

    def post(self, i):
        p = self.d["posts"][i]
        paper, raiz, ruta = p["paper"], "../../", f"blog/{p['slug']}/"
        url, video = self.canonica(ruta), p.get("video")

        if video:
            bloque = f"""  <figure class="video">
    <video controls playsinline preload="metadata" poster="{raiz}assets/video/{video['poster']}">
      <source src="{raiz}assets/video/{video['archivo']}" type="video/mp4">
    </video>
    <figcaption>Video · {e(video['duracion_texto'])} · sin sonido, con el texto en pantalla</figcaption>
  </figure>"""
            lineas = "\n".join(f"      <li>{e(t)}</li>" for t in video["transcripcion"])
            transcripcion = f"""  <details class="transcripcion">
    <summary>Texto del video</summary>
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

        notas = [x for x in (paper.get("estado"), "Acceso abierto" if paper.get("abierto") else None) if x]
        nota = f' · {e(" · ".join(notas))}' if notas else ""
        otros = "".join(f'<a href="{x["href"]}">{e(x["texto"])}</a>' for x in paper.get("enlaces", []))

        vecinos = []
        if i > 0:
            a = self.d["posts"][i - 1]
            vecinos.append(f'<a class="ant" href="{self.ir("../", a["slug"] + "/")}"><span class="dir">← Anterior</span><span class="t">{e(a["titulo"])}</span></a>')
        if i < len(self.d["posts"]) - 1:
            s = self.d["posts"][i + 1]
            vecinos.append(f'<a class="sig" href="{self.ir("../", s["slug"] + "/")}"><span class="dir">Siguiente →</span><span class="t">{e(s["titulo"])}</span></a>')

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

        return self.cabeza(f"{p['titulo']} · {self.s['nombre']}", p["frase"], ruta, raiz, "article", jsonld, imagen) + f"""<body data-halo>
{self.cabecera(raiz)}<main class="columna post">
  <p class="volanta entra"><a href="{self.ir('../')}">Artículos explicados</a> · {e(paper['revista'])}, {e(paper['anio'])}</p>
  <h1 class="titular entra" style="--i:1">{e(p['titulo'])}</h1>
  <p class="bajada entra" style="--i:2">{e(p['bajada'])}</p>
{bloque}
  <div class="frase">
    <p class="rotulo">En una frase</p>
    <p>{e(p['frase'])}</p>
  </div>
  <h2>La pregunta</h2>
  <p>{e(p['pregunta'])}</p>
  <h2>Qué hicimos</h2>
  <p>{e(p['hicimos'])}</p>
  <h2>Qué encontramos</h2>
  <p>{e(p['encontramos'])}</p>
  <h2>Por qué importa</h2>
  <p>{e(p['importa'])}</p>
  <aside class="ficha">
    <p class="rotulo">El artículo</p>
    <h2>{e(paper['titulo'])}</h2>
    <p>{e(paper['autores'])}</p>
    <p><i>{e(paper['revista'])}</i>, {e(paper['detalle'])}{nota}</p>
    <div class="botones"><a class="principal" href="https://doi.org/{paper['doi']}">Leer el artículo</a>{otros}</div>
  </aside>
{transcripcion}  <nav class="vecinos" aria-label="Otros artículos">{''.join(vecinos)}</nav>
</main>
<script src="{raiz}assets/site.js"></script>
</body>
</html>
"""

    def no_encontrada(self):
        raiz = "/" if self.produccion else ""
        jsonld = [{"@type": "WebPage", "name": "Página no encontrada"}]
        cabeza = self.cabeza(f"Página no encontrada · {self.s['nombre']}", "Esta página no existe.", "404.html", raiz, "website", jsonld)
        cabeza = cabeza.replace('<meta name="description"', '<meta name="robots" content="noindex">\n<meta name="description"', 1)
        return cabeza + f"""<body data-halo>
{self.cabecera(raiz)}<main class="columna">
  <p class="volanta">Error 404</p>
  <h1 class="titular">Esta página no está entre las alternativas.</h1>
  <p class="bajada">Puede que el enlace haya cambiado. <a class="subrayado" href="{self.ir(raiz)}">Volver a la portada</a> o <a class="subrayado" href="{self.ir(raiz, 'blog/')}">ver los artículos explicados</a>.</p>
</main>
<script src="{raiz}assets/site.js"></script>
</body>
</html>
"""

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
    if (AQUI / "fuente" / "video").is_dir():
        shutil.copytree(AQUI / "fuente" / "video", salida / "assets" / "video")

    paginas = sorted(str(x.relative_to(salida)).replace("\\", "/") for x in salida.rglob("*.html"))
    print(f"{len(paginas)} páginas en {salida}:")
    for x in paginas:
        print("  " + x)


if __name__ == "__main__":
    main()
