import type React from "react";
import { Easing, interpolate } from "remotion";

export const FIJO = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Curva única del proyecto (personalidad «Corporate» de la skill motion-design): sin rebote.
export const suave = Easing.bezier(0.2, 0, 0, 1);
/** Se mantiene el nombre por compatibilidad; ya no rebota. */
export const rebote = suave;

/** Duraciones en cuadros a 30 fps: rápida, estándar y lenta. */
export const DURACION = { rapida: 6, estandar: 12, lenta: 18 } as const;

/** Valor que pasa de `de` a `a` entre los cuadros `desde` y `hasta`. */
export const tramo = (
  frame: number,
  desde: number,
  hasta: number,
  de = 0,
  a = 1,
  easing?: (t: number) => number,
) => interpolate(frame, [desde, hasta], [de, a], { ...FIJO, easing });

/** Recorte que se abre de izquierda a derecha, como el lector óptico recorre la hoja. */
export const revelar = (progreso: number): React.CSSProperties => ({
  clipPath: `inset(-15% ${(1 - progreso) * 115 - 15}% -15% -15%)`,
});

/** Entrada de todos los elementos: se revela de izquierda a derecha, sin desplazarse. */
export const entrada = (
  frame: number,
  inicio: number,
  duracion: number = DURACION.estandar,
): React.CSSProperties =>
  revelar(tramo(frame, inicio, inicio + duracion, 0, 1, suave));
