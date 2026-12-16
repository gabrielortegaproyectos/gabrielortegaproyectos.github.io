# Propuesta v2: sitio personal con un blog por artículo

Reemplaza a las propuestas A y B y agrega lo que pediste el 10 de diciembre de 2026: una trayectoria curada y, por cada artículo, una página de divulgación con video. El 16 de diciembre se rehízo con la dirección A de `../propuesta-sin-slop/`, la hoja de respuestas.

Nada de esto está publicado.

## Qué hay en esta carpeta

| Ruta | Qué es |
| --- | --- |
| `contenido.json` | Todo el texto del sitio. Se edita aquí. |
| `construir.py` | Genera el sitio. No necesita dependencias. |
| `fuente/` | Hoja de estilos, script del tema claro u oscuro y videos. |
| `sitio/` | El sitio generado: portada, blog, seis artículos, 404, sitemap y robots. |
| `imagenes/` | Capturas de la propuesta. |
| `../videos/` | Proyecto Remotion con los seis videos. |

```powershell
python construir.py
```

```powershell
python construir.py --produccion
```

El primero deja enlaces con `index.html`, para abrir `sitio/index.html` con doble clic. El segundo deja URLs limpias para GitHub Pages.

## Diseño

Una hoja de respuestas de lectura óptica. Las reglas están en `fuente/site.css`.

| Uso | Color | Valor |
| --- | --- | --- |
| Papel | Blanco | `#ffffff` |
| Estructura: líneas, contornos de burbujas, números, títulos de sección | Tinta de exclusión, la que el lector óptico ignora | `#e0566c` |
| Fondo de filas alternas | Exclusión clara | `#fbe5e9` |
| Lo que marca una persona: burbujas rellenas | Grafito, con un filtro de borde de lápiz | `#3a3a3f` |
| Texto | Negro | `#000000` |
| Texto secundario | Gris | `#5d5d64` |

- Una sola familia tipográfica: Atkinson Hyperlegible Next (400, 700 y 800), diseñada por el Braille Institute para leerse bien con baja visión.
- Marcas de sincronización en el borde izquierdo de cada página, como en una hoja óptica.
- La portada muestra el nombre marcado en la grilla de letras de una hoja de respuestas, con la Ñ. Las marcas aparecen una vez al cargar, columna por columna.
- En publicaciones y en el blog, la burbuja de cada fila se rellena al pasar el mouse o al llegar con el teclado. La burbuja de «Texto del video» queda rellena cuando el texto está abierto.
- El modo oscuro sigue al sistema y se puede cambiar con «Claro u oscuro»: papel casi negro, exclusión más clara y grafito claro.
- Con «reducir movimiento» activado, las marcas aparecen sin animación.
- Sin rótulos en mayúsculas espaciadas, sin metadatos unidos con puntos medios y sin flechas en los enlaces.

## Cómo tratan los trabajos las 19 referencias

Revisión hecha el 10 de diciembre de 2026 sobre las páginas indicadas. No se abrieron los CV en PDF de Crane ni de Chiang.

| Sitio | Trabajos en la portada | Qué no aparece | CV completo |
| --- | --- | --- | --- |
| jonbarron.info | Tres frases, un empleador, sin años | Cinco prácticas y siete cargos que sí están en su CV | PDF |
| paulbuerkner.com | Una frase, un empleador | Tres puestos anteriores | Página `/cv` con PDF |
| al-folio (plantilla) | Nada | Todo lo de CV va en `/cv` | `/cv` y PDF |
| academicpages (plantilla) | Nada | Todo lo de CV va en `/cv` | `/cv` |
| karpathy.ai | Línea de tiempo: cuatro trabajos y tres grados | Tres prácticas quedan en una frase | No enlaza |
| mine-cr.com | Un párrafo, un empleador, roles fusionados | Un cargo docente anterior | PDF de 18 páginas |
| djnavarro.net | Una línea de identidad, sin empleador | Tres años de su historia y las ayudantías | Résumé aparte, de una página |
| cs.cmu.edu/~kmcrane | Un párrafo, tres empleadores, sin años | Prácticas, ayudantías, habilidades | PDF |
| andymatuschak.org | Una frase, dos empleadores | Cargos, formación, habilidades | No hay |
| gwern.net | Nada; en `/me`, una frase con sus clientes | Cargos, formación | No hay |
| brittanychiang.com | Línea de tiempo: seis empleadores, tres cargos fusionados | Formación, certificados | PDF y LinkedIn |
| paco.me | Dos frases, dos empleadores | Todo lo demás | No hay |
| jhey.dev | Dos líneas, tres empleadores | Todo lo demás | No hay |
| maggieappleton.com | Una línea; en `/about`, cinco roles | Los años de freelance van en un párrafo, sin empleadores | Solo LinkedIn |
| lynnandtonic.com | Nada; en `/about`, un empleador | Historial, habilidades | No hay |
| ines.io | Prosa, un empleador | Los empleadores anteriores, resumidos en media frase | Solo LinkedIn |
| wattenberger.com | Una frase, un empleador | Trabajos pasados | No hay |
| ncase.me | Nada | Empleadores, CV | No hay |
| joshwcomeau.com | Nada; en `/about`, una frase con tres empleadores | Cargos, línea de tiempo | Solo LinkedIn |

Lo que se repite:

- Ningún sitio abre con la lista de trabajos. 15 de los 17 sitios reales abren con una frase de identidad o de investigación.
- La portada nombra tres empleadores o menos en 17 de los 19. Seis no nombran ninguno. Solo dos usan línea de tiempo.
- Solo dos ponen fechas de trabajos en la portada.
- Varios cargos en una misma institución se fusionan en una entrada (Barron, Çetinkaya-Rundel, Chiang).
- Prácticas y ayudantías aparecen en 3 de 19, y en dos de ellos reducidas a una frase o al final.
- Listas de habilidades, certificados y referencias viven en el CV, no en la portada.
- 7 de los 10 académicos enlazan el CV completo. Ahí queda el detalle.
- 8 de los 10 académicos tienen alguna página propia por trabajo. Video por artículo: Barron y Crane.

## Qué hace la propuesta con tu trayectoria

Tu CV tiene unos catorce cargos. Leídos en lista dan la impresión de picoteo. Agrupados son una sola línea de trabajo en cuatro instituciones de evaluación educacional.

| En la web | Qué fusiona |
| --- | --- |
| CIAE, 2019-2026 | Práctica FONDEF, ayudante FONDECYT Postdoctorado, ayudante, científico de datos y personal técnico FONDECYT Iniciación |
| Instituto de Estudios Avanzados en Educación, 2026 | Banco de ítems |
| MIDE UC, 2024-2025 | Profesional de apoyo técnico |
| DEMRE, 2022-2023 | Tesista y analista |
| Formación | Magíster e Ingeniería Civil Matemática. La licenciatura queda implícita |

Queda solo en el CV en PDF: los tres cargos en la UBO, la práctica en Viña Concha y Toro, la práctica en el CMM, la ayudantía en la U. Santo Tomás, el trabajo de monitor ARPA, los certificados y la lista de habilidades. De las siete presentaciones se muestran cuatro.

Antes de la trayectoria va «Investigación»: tres líneas de trabajo que ordenan los seis artículos. Eso responde al picoteo mejor que la poda.

## Blog y video

Cada artículo tiene su página en `blog/<nombre>/` con la misma estructura: video, «En una frase», contexto, qué hicimos, resultados con un párrafo de conclusión, la ficha del artículo con coautores y DOI, y el texto del video.

- Los textos se escribieron solo a partir del resumen de cada artículo. Hay que revisarlos como autor.
- Las figuras son dibujos propios. No se reutiliza ninguna figura de las revistas.
- Los seis artículos tienen video: entre 54 s y 1 min 4 s, 1920×1080, sin sonido y con todo el texto en pantalla. La página de cada artículo incluye la transcripción.
- Los esquemas que no vienen de los datos del artículo llevan la marca «Esquema ilustrativo». Las cifras que aparecen (4.114 preguntas, R² de 0,83 y 0,71, 57 estudiantes, 24 preguntas, 110 pruebas de 80 preguntas) salen de los resúmenes.
- Los videos se editan en `../videos/` con `npm run dev`. Cada video tiene su carpeta en `src/` con una escena por archivo; las piezas compartidas están en `src/comun/`.
- Para renderizar uno: `npx remotion render <Id> out/<nombre>.mp4`. Luego se copia a `fuente/video/` junto con su portada.

## SEO incluido

- Título y descripción propios por página, URL canónica y Open Graph.
- Datos estructurados: `Person` y `WebSite` en la portada; `BlogPosting`, `ScholarlyArticle`, `VideoObject` y `BreadcrumbList` en cada artículo.
- `sitemap.xml`, `robots.txt` y página 404.
- Los títulos del blog dicen el hallazgo o el tema en una frase afirmativa, en español. Los títulos originales de los artículos, en inglés, quedan en la ficha y en los datos estructurados.

Al publicar falta registrar el sitio en Google Search Console y enlazarlo desde GitHub, ORCID y Google Scholar.

## Antes de publicar

1. AEA-Europe 2026 (26 al 28 de noviembre) figura como charla. En el CV estaba aceptada y pendiente: confirmar que se presentó.
2. El preprint figura como «en revisión»: confirmar el estado.
3. El banco de ítems no nombra al mandante. Decidir si se nombra.
4. La página no menciona Diagnostika Labs ni una afiliación actual. Decidir si corresponde.
5. Revisar los seis videos como autor. En particular: «adivinar balanceado» y la frase sobre validez y equidad (ante la duda), la explicación de R² (dificultad) y la lectura de «más tentador» (distractores).
6. Avisar a los coautores de las explicaciones.
7. Faltan: correo público, ORCID, Google Scholar y un CV en PDF sin RUT, teléfono ni fecha de nacimiento.
8. Falta la imagen `og.png` para compartir en redes. Las tipografías se cargan desde Google Fonts; conviene alojarlas en el sitio.
9. Decidir si el portafolio de Vercel se elimina o se redirige.
