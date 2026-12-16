# Instrucciones para asistentes (Codex, ChatGPT, Claude)

Sitio personal de Gabriel Ortega Hernández, con un blog que explica sus artículos y un video corto por artículo. Se publica en <https://gabrielortegaproyectos.github.io/> desde `main` con GitHub Actions.

Lee esto completo antes de cambiar algo. Los pendientes están en los issues del repositorio.

## Reglas que no se negocian

1. **Datos personales.** El sitio no muestra RUT, teléfono, fecha de nacimiento ni correo personal. No agregues datos de contacto, foto ni CV en PDF sin que Gabriel los entregue en un issue o PR. Las fuentes del CV viven en otro repositorio, privado; no se copian aquí.
2. **Fidelidad.** Los textos del blog y de los videos salen solo del resumen de cada artículo. No agregues hallazgos, cifras ni interpretaciones que el resumen no diga. Las cifras que aparecen hoy (4.114 preguntas, R² de 0,83 y 0,71, 57 estudiantes, 24 preguntas, 110 pruebas de 80 preguntas) salen de los resúmenes. Un esquema que no muestra datos del estudio lleva la nota «Esquema ilustrativo, no son datos del estudio».
3. **Claves.** Ningún token va en un archivo, issue, PR, log o chat. Un script lee el token de una variable de entorno que Gabriel define en su terminal (por ejemplo `RUNWAYML_API_SECRET`) y nunca lo imprime.
4. **Publicación.** Todo cambio llega a `main` por pull request. Commits en local, un solo `push` al abrir el PR y uno más por cada ronda de correcciones. Mensajes en español con la forma `<tipo>: <resumen>` (`feat`, `fix`, `docs`, `chore`).

## Dónde está cada cosa

| Ruta | Qué es |
| --- | --- |
| `v2/contenido.json` | Todo el texto del sitio. |
| `v2/construir.py` | Genera el sitio en `v2/sitio/` (no se versiona). Sin dependencias. |
| `v2/verificar.py` | Revisa el sitio generado. La CI lo corre en cada PR. |
| `v2/fuente/` | Estilos, script del tema, imagen para redes (`og.png`) y los seis videos con sus portadas. |
| `videos/` | Proyecto Remotion (React) con los seis videos. Una carpeta por video en `src/`; piezas compartidas en `src/comun/`. |
| `videos/scripts/` | `renderizar.sh` (video y portada) y `sincronizar.py` (copia al sitio y actualiza duración, título y transcripción). |
| `propuesta-sin-slop/guiones.json` | Fuente única de títulos y textos de los videos, una entrada por escena. |
| `propuesta-sin-slop/README.md` | Diagnóstico del estilo anterior y las dos direcciones visuales; se eligió la A. |
| `.claude/skills/` | Skills de escritura y animación usadas por Claude (stop-slop, humanizer, motion-design). Sus reglas están resumidas abajo. |
| `a-hoja-de-respuestas/`, `b-clasica/`, `comun/`, `imagenes/` | Primer borrador, del 2026-11-19. Solo antecedente. |

## Comandos

Sitio, desde `v2/`:

```bash
python construir.py --produccion
python verificar.py
```

`python construir.py` sin `--produccion` deja enlaces con `index.html` para abrir los archivos sin servidor.

Videos, desde `videos/` (Node 20.19 o superior):

```bash
npm ci
npm run dev                             # Remotion Studio
npx tsc --noEmit && npx eslint src      # tipos y estilo
bash scripts/renderizar.sh DistractorMasTentador
```

Después de renderizar, desde la raíz: `python videos/scripts/sincronizar.py distractor-mas-tentador-al-medio`, reconstruir el sitio y correr `verificar.py`. Los ids y sus nombres de archivo están en `videos/scripts/renderizar.sh`.

## Dirección visual: hoja de respuestas

El sitio y los videos imitan una hoja de respuestas de lectura óptica.

- Papel blanco `#ffffff`. Tinta de exclusión rosada `#e0566c` (y `#fbe5e9` clara) solo para estructura: reglas, óvalos, ejes, rótulos. Grafito `#3a3a3f` para lo que marca una persona: respuestas, barras destacadas, recorridos. Texto en negro; secundario en `#5d5d64`; datos no destacados en `#d4d4d9`.
- Una sola familia: Atkinson Hyperlegible Next, pesos 400, 700 y 800. Sin monoespaciada, sin mayúsculas sostenidas.
- Marcas de sincronismo en el borde izquierdo y una regla rosada arriba. Óvalos con trazo de lápiz (filtro `feTurbulence`).
- Sin esquinas redondeadas, sin degradados, sin fondos grises, sin sombras, sin emojis ni íconos decorativos.
- Movimiento: una sola curva, `cubic-bezier(0.2, 0, 0, 1)`, sin rebote. Duraciones de 6, 12 y 18 cuadros a 30 fps. Las entradas se revelan de izquierda a derecha (`revelar` en `videos/src/comun/animar.ts`), no con fundido y desplazamiento. Una acción principal a la vez.
- Videos de 1920×1080 a 30 fps, fundido de 15 cuadros entre escenas. Cada texto queda en pantalla al menos 45 + 9 × palabras cuadros desde que termina de aparecer.

## Escritura

Español de Chile, claro y sin adornos. Se evitan los rasgos de texto genérico:

- preguntas retóricas y títulos con pregunta;
- «no es X, sino Y» y comparaciones para crear contraste;
- tríadas por costumbre y listas de adjetivos;
- rayas (—), flechas (→) y puntos medios ( · ) como conectores;
- rótulos que anuncian la sección («Por qué importa», «El dato clave»);
- frases de cierre de una línea y moralejas;
- adverbios de énfasis («realmente», «claramente») y anglicismos innecesarios.

Los títulos del blog dicen el hallazgo en una frase afirmativa. Los títulos originales, en inglés, van en la ficha del artículo.

## Procedencia

Repositorio personal, creado vacío con `gh repo create` el 2026-12-16 y sin GitHub Template: no usa templates ni skills de Diagnostika Labs, igual que el repositorio del CV. Gabriel aprobó esa excepción a la regla de templates el 2026-11-19 y la confirmó para este repositorio el 2026-12-16. Las reglas generales de `Diagnostika-Labs/knowledge-organizacion` sobre commits, pushes y CI sí se aplican.
