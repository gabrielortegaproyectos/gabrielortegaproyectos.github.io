import type React from "react";
import { Easing, interpolate } from "remotion";

export const FIJO = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const suave = Easing.bezier(0.16, 1, 0.3, 1);
export const rebote = Easing.bezier(0.34, 1.56, 0.64, 1);

/** Valor que pasa de `de` a `a` entre los cuadros `desde` y `hasta`. */
export const tramo = (
  frame: number,
  desde: number,
  hasta: number,
  de = 0,
  a = 1,
  easing?: (t: number) => number,
) => interpolate(frame, [desde, hasta], [de, a], { ...FIJO, easing });

/** Aparece desde abajo, subiendo 30 px. */
export const entrada = (
  frame: number,
  inicio: number,
  duracion = 18,
): React.CSSProperties => ({
  opacity: tramo(frame, inicio, inicio + duracion),
  translate: `0px ${tramo(frame, inicio, inicio + duracion, 30, 0, suave)}px`,
});
