# Videos de los artículos

Proyecto [Remotion](https://www.remotion.dev/) 4 con los seis videos del blog: 1920×1080, 30 fps, sin sonido y con todo el texto en pantalla. La dirección visual y las reglas de escritura están en [`../AGENTS.md`](../AGENTS.md).

## Estructura

| Ruta | Qué es |
| --- | --- |
| `src/Root.tsx` | Registra cada video completo y cada escena por separado (`<Prefijo>-<n>-<Escena>`). |
| `src/<video>/index.tsx` | Lista de escenas del video, con su duración en cuadros. Una escena por archivo en la misma carpeta. |
| `src/comun/` | Piezas compartidas: `Escena`, `Parte`, `Titular`, `Texto`, `Tarjeta`, `Conclusion`, `Referencia`, la curva y el revelado (`animar.ts`). |
| `src/theme.ts` | Colores, tipografía y márgenes. |
| `scripts/renderizar.sh` | Renderiza un video y su portada (cuadro 160) en `out/`. |
| `scripts/sincronizar.py` | Copia `out/` al sitio y actualiza duración, título y transcripción en `v2/contenido.json`. |

Los textos de cada escena salen de `../propuesta-sin-slop/guiones.json`. Si cambia un texto en pantalla, cambia también ahí.

## Comandos

```bash
npm ci
npm run dev
npx tsc --noEmit && npx eslint src
bash scripts/renderizar.sh LaPosicionDaPistas
```

Sin argumentos, `renderizar.sh` renderiza los seis. Después, desde la raíz del repositorio:

```bash
python videos/scripts/sincronizar.py la-posicion-da-pistas
```

## Licencia de Remotion

Remotion es gratis para personas y empresas pequeñas; algunas entidades necesitan licencia comercial. Ver [los términos](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md).
