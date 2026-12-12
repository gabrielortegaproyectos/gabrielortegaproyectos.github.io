# Propuesta del sitio web personal

> La propuesta vigente es [v2](v2/README.md). Las propuestas A y B quedan como antecedente.

Borrador del 2026-11-19. Dos diseños con el contenido real del CV, sin datos sensibles (sin RUT, teléfono ni fecha de nacimiento). Abre cada `index.html` en el navegador para probar los efectos; las imágenes están en `imagenes/`.

| | A · Hoja de respuestas | B · Clásica académica |
|---|---|---|
| Inspiración | Brittany Chiang (columna fija) + Paco (entrada escalonada) | Jon Barron y Paul Bürkner |
| Estructura | Nombre, índice y enlaces fijos a la izquierda; contenido a la derecha | Una columna centrada, como una página académica tradicional |
| Tono | Papel cálido, tipografía editorial, detalles en monoespaciada | Blanco, sobrio, verde azulado; trabajo reciente resaltado en amarillo |
| Monito | Ojos pequeños sobre el nombre | Ojos dentro del círculo donde iría la foto |

## Efectos (los mismos en las dos, salvo donde se indica)

- **Ojos que siguen el cursor.** Parpadean cada pocos segundos y sonríen al pasar el mouse. Aluden al seguimiento ocular de tu investigación. En el celular miran hacia donde se toca.
- **Miniaturas animadas de publicaciones.** Cada artículo tiene un dibujo propio que se mueve al pasar el mouse: la burbuja marcada baja de A a C, las opciones pasan de horizontal a vertical, las barras muestran el sesgo de posición o la curva se ajusta a la predicción.
- **A:** el índice es una hoja de respuestas (A–E) y la burbuja de la sección visible queda rellena. Al pasar el mouse por una entrada se atenúan las demás, y hay un halo muy tenue que sigue al cursor.
- **B:** línea de tiempo cuyo punto se rellena al pasar el mouse.
- Modo claro/oscuro, entrada suave al cargar (una sola vez) y respeto por «reducir movimiento» del sistema.

Todo es HTML, CSS y menos de 100 líneas de JavaScript propio: GitHub Pages lo sirve sin compilar nada y sin gastar minutos de Actions.

## SEO para aparecer en Google

Ya incluido en los borradores:

- Título con nombre completo y área, meta descripción, `lang="es"`, URL canónica y Open Graph para vistas previas en redes.
- Datos estructurados JSON-LD (`Person` y `ScholarlyArticle`) que dicen a Google quién eres, dónde trabajas y qué publicaste.

Al publicar:

1. `sitemap.xml` y `robots.txt`.
2. Verificar el sitio en Google Search Console y enviar el sitemap (requiere tu cuenta de Google).
3. Enlazar el sitio desde tu perfil de GitHub, ORCID, Google Scholar y LinkedIn. Para posicionar un nombre propio, estos enlaces pesan más que cualquier ajuste técnico.
4. Imagen `og.png` para las vistas previas.
5. Opcional: versión en inglés (`/en/`, con `hreflang`), porque tus publicaciones están en inglés.
6. Opcional: dominio propio (por ejemplo, `gabrielortega.cl`), con costo anual. Sin él, la dirección es `gabrielortegaproyectos.github.io`.

## Datos pendientes

- Correo público: ¿institucional o personal?
- Enlaces de ORCID y Google Scholar.
- Foto: el portafolio antiguo tiene `profile-gabriel.jpg`, que podría reutilizarse.
- CV en PDF público: una versión sin RUT, teléfono ni fecha de nacimiento.
- Revisar los textos y qué experiencia mostrar.

## Portafolio antiguo en Vercel

`gabriel-portfolio` (React, en `gabriel-portafolio.vercel.app`) sigue en línea. Para darlo de baja:

1. Eliminar el proyecto en Vercel (Settings → Advanced → Delete Project). No se puede deshacer y requiere tu sesión en Vercel.
2. Archivar el repositorio en GitHub (reversible) y quitarle la URL de inicio.

Alternativa que conserva el posicionamiento, si Google ya lo indexó: dejar en Vercel una redirección 301 hacia el sitio nuevo en lugar de eliminarlo.
