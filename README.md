# gabrielortegaproyectos.github.io

Sitio personal de Gabriel Ortega Hernández: investigación en psicometría y evaluación educacional, publicaciones, trayectoria y un blog que explica cada artículo con un video corto.

Publicado en <https://gabrielortegaproyectos.github.io/>.

## Cómo se publica

GitHub Actions (`.github/workflows/pages.yml`) construye el sitio desde `v2/` con `construir.py --produccion`, lo revisa con `verificar.py` y lo publica en GitHub Pages cada vez que un cambio en `v2/` llega a `main`. En un pull request solo construye y revisa.

Los videos no se renderizan en la CI: se renderizan en local desde `videos/` y los mp4 se versionan en `v2/fuente/video/`.

## Para trabajar en el repositorio

Las reglas, los comandos y la dirección visual están en [`AGENTS.md`](AGENTS.md). El detalle del sitio está en [`v2/README.md`](v2/README.md) y la dirección visual elegida, en [`propuesta-sin-slop/README.md`](propuesta-sin-slop/README.md).

Lo que falta está en los issues.

## Historia

1. **2026-11-19.** Dos borradores, A (hoja de respuestas) y B (clásica académica), en `a-hoja-de-respuestas/` y `b-clasica/`, con capturas en `imagenes/`.
2. **2026-12-10.** Propuesta v2: trayectoria curada y una página por artículo con video.
3. **2026-12-16.** Se quitaron los rasgos genéricos del sitio y de los videos (fondo gris, tipografías, fundidos, preguntas retóricas) con la dirección «hoja de respuestas», y se publicó esta versión.
