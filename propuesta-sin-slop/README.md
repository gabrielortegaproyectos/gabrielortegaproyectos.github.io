# Propuesta sin slop

Rama `diseno-sin-slop`, 12 de diciembre de 2026. Dos direcciones para el sitio y los videos, y un guion de ejemplo reescrito. El 16 de diciembre Gabriel eligió la dirección A, que es la que se aplica a `v2/` y a `videos/`.

## Qué tenía de genérico la versión anterior

La skill `frontend-design` de Anthropic lista los rasgos que más delatan un diseño generado. La v2 tenía casi todos:

| Rasgo que lista la skill | Cómo aparecía en la v2 |
| --- | --- |
| Fondo crema cercano a `#F4F1EA`, serif de alto contraste y acento terracota | Fondo `#f5f2ea`, Newsreader y acento `#c2410c` |
| Rótulo en mayúsculas espaciadas sobre cada título | «QUÉ HICIMOS», «RESULTADO», «¿POR QUÉ IMPORTA?» en monoespaciada |
| Metadatos unidos con «·» y flecha «→» en los enlaces | «Video · 1 min 4 s · sin sonido», «Todas explicadas →» |
| Una frase destacada en otro color dentro del titular | La segunda línea en terracota de cada «¿Por qué importa?» |
| Entradas con fundido y desplazamiento en todo | Cada texto y tarjeta de los videos entraba igual |

En los guiones, `stop-slop` y `humanizer` marcan: preguntas retóricas que se responden de inmediato, el bloque «¿Por qué importa?», contrastes del tipo «no la astucia ni la suerte», listas de tres por costumbre, rótulos que anuncian en vez de decir («Nuestra hipótesis») y cierres de una línea que repiten lo anterior.

## Dirección A: hoja de respuestas

Sale del objeto que más conoces del trabajo: la hoja que lee un lector óptico.

- Colores: papel blanco `#ffffff`; tinta de exclusión `#e0566c` para toda la estructura (las hojas se imprimen en un color que el lector ignora); grafito `#3a3a3f` solo para lo que marca una persona; negro `#000000` para el texto; gris `#5d5d64` para datos secundarios.
- Tipografía: Atkinson Hyperlegible Next en todo el sitio. La diseñó el Braille Institute para que se lea bien con baja visión, lo que calza con evaluar de forma justa.
- Lo memorable: tu nombre marcado en la grilla de letras de una hoja de respuestas, con la Ñ incluida. Las marcas se rellenan una vez al cargar.
- El efecto al pasar el mouse: la burbuja de cada publicación se rellena con lápiz.
- En los videos: la pantalla es una hoja; los datos se muestran rellenando burbujas.

Imágenes: `imagenes/a1-portada.png`, `a2-pagina-completa.png`, `a3-cuadro-video.png`, `a4-efecto-al-pasar.png`.

## Dirección B: cuaderno de matemáticas

Sale del cuaderno cuadriculado con margen rojo y lápiz pasta azul.

- Colores: papel blanco `#ffffff`; cuadrícula `#cfdcee`; margen `#e2453c`; tinta azul `#1d3d9a` para todo el texto; grafito `#55575e` para lo secundario; rojo de corrección `#d42a2a`, que aparece solo cuando la persona interactúa.
- Tipografía: STIX Two Text, la familia que se usa para componer matemática; las variables como *θ* van en su cursiva.
- Lo memorable: en la portada, la curva característica de un ítem dibujada sobre la cuadrícula. Al mover el cursor, un punto rojo muestra la probabilidad de acierto para cada habilidad.
- El margen guarda los años, como la fecha que se escribe en el margen del cuaderno.
- El efecto al pasar el mouse: el año de la publicación queda encerrado en un círculo rojo, como una corrección.
- En los videos: el texto se escribe en azul y las marcas importantes se hacen con lápiz rojo.

Imágenes: `imagenes/b1-portada.png`, `b2-pagina-completa.png`, `b3-cuadro-video.png`, `b4-efecto-al-pasar.png`.

Los títulos de las publicaciones quedan en inglés, como se publicaron; el enlace a la explicación va en español.

## Guion de ejemplo: el distractor más elegido

Reescrito con `stop-slop` y `humanizer`, y revisado contra el resumen del artículo. Cada línea es una pantalla.

| Antes | Después |
| --- | --- |
| SESGO AL MEDIO. Se ha observado que las respuestas tienden a caer en las alternativas del medio. ¿Por qué? | En las pruebas de selección múltiple, las respuestas se cargan hacia las alternativas del medio. |
| LA EXPLICACIÓN HABITUAL. Quienes construyen las pruebas pondrían la respuesta correcta en las alternativas del medio. | La explicación más citada es que quienes construyen las pruebas ponen ahí la respuesta correcta. |
| NUESTRA HIPÓTESIS. También podría deberse a que los distractores más tentadores están al medio. Distractor: una alternativa incorrecta. Tentador: muchas personas lo eligen. | Revisamos otra posibilidad: que al medio estén las alternativas incorrectas que más gente elige. |
| QUÉ HICIMOS. Usamos un examen nacional chileno de admisión a la educación superior: 110 pruebas, 80 preguntas en cada una, 5 alternativas por pregunta, 5 años seguidos. | Usamos 110 pruebas de un examen nacional chileno de admisión a la educación superior, de varias disciplinas y cinco años seguidos. Cada una tenía 80 preguntas de cinco alternativas. |
| Clasificamos cada distractor según cuántas personas lo eligieron. | En cada pregunta ordenamos las alternativas incorrectas según cuántas personas las marcaron. |
| RESULTADO. El más tentador: más a menudo al medio, sobre todo en la C. El menos tentador: más a menudo en la última, la E. | La más elegida quedó con más frecuencia al medio, sobre todo en la C. La menos elegida, en la última, la E. |
| El patrón casi no cambió entre disciplinas ni entre años. Y en pruebas de otros países apareció un sesgo parecido. | El patrón casi no cambió entre disciplinas ni entre años, y en pruebas de otros países apareció un sesgo parecido. |
| ¿POR QUÉ IMPORTA? La ubicación de los distractores es otra posible explicación del sesgo al medio. Importa a quienes construyen, rinden e investigan pruebas. | Así, la ubicación de las alternativas incorrectas también podría explicar el sesgo al medio. |

Lo que cambió: sin rótulos en mayúsculas, sin pregunta retórica al inicio, sin «¿Por qué importa?», sin la lista de tres del cierre y sin la palabra «distractor» sin explicar. El guion sigue la forma «y, pero, por lo tanto» que se usa en comunicación científica: lo que se sabe, lo que no calza y lo que se hizo.

## Skills

Instaladas en esta rama, en `.claude/skills/` (procedencia en `PROCEDENCIA.md`): `stop-slop` y `humanizer`. `frontend-design` está activa como plugin de Anthropic.

Candidatas para guion y animación:

| Skill | Para qué | Estado |
| --- | --- | --- |
| [motion-design](https://github.com/LottieFiles/motion-design-skill) de LottieFiles | Tiempos, curvas de aceleración, coreografía y estructura narrativa de la animación | MIT, 4.623 estrellas, 20 archivos Markdown (unos 70 KB), sin scripts. Recomendada |
| [sci-communication](https://github.com/krmdel/organon) de Organon | Textos de divulgación científica | MIT, 8 estrellas, pensada para blogs y redes, no para guiones de video |
| [abt-narrative-critique](https://github.com/kangning-huang/science_narrative_skills) | Revisar la estructura «y, pero, por lo tanto» | Sin licencia: no se puede copiar |
| [vibe-knowledge-film](https://github.com/HeyChengC/vibe-knowledge-film) | Videos de divulgación con su propio motor | MIT, 2.004 estrellas, en chino, trae scripts de Python y apunta a videos virales |
