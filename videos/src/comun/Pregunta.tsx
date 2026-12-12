import type React from "react";
import { Burbuja } from "../Burbuja";
import { color } from "../theme";

const LETRAS = ["A", "B", "C", "D", "E"] as const;

type PreguntaProps = {
  readonly ancho?: number;
  /** Largo relativo (0 a 1) del texto de cada alternativa. */
  readonly largos?: readonly number[];
  /** Fila en la que está cada alternativa; puede ser fraccionaria para animar un cambio de orden. */
  readonly posiciones?: readonly number[];
  /** Fila cuya burbuja aparece marcada. */
  readonly marcada?: number;
  readonly progresoMarca?: number;
  /** Alternativa cuyo texto va en color de acento. */
  readonly destacada?: number;
  readonly style?: React.CSSProperties;
};

/** Una pregunta de selección múltiple esquemática: enunciado y alternativas. */
export const Pregunta: React.FC<PreguntaProps> = ({
  ancho = 620,
  largos = [0.8, 0.55, 0.95, 0.65],
  posiciones,
  marcada,
  progresoMarca = 1,
  destacada,
  style,
}) => {
  const burbuja = Math.round(ancho * 0.1);
  const fila = burbuja + 26;
  const relleno = Math.round(ancho * 0.07);
  const util = ancho - 2 * relleno - burbuja - 28;
  const filas = posiciones ?? largos.map((_, i) => i);

  return (
    <div
      style={{
        width: ancho,
        boxSizing: "border-box",
        backgroundColor: color.hoja,
        border: `3px solid ${color.linea}`,
        borderRadius: 28,
        padding: relleno,
        ...style,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 14,
          marginBottom: 36,
        }}
      >
        {[1, 0.92, 0.6].map((w) => (
          <div
            key={w}
            style={{
              width: `${w * 100}%`,
              height: 18,
              borderRadius: 9,
              backgroundColor: color.tinta,
              opacity: 0.78,
            }}
          />
        ))}
      </div>
      <div style={{ position: "relative", height: largos.length * fila - 26 }}>
        {largos.map((_, i) => (
          <Burbuja
            key={LETRAS[i]}
            letra={LETRAS[i]}
            tamano={burbuja}
            marcada={i === marcada ? progresoMarca : 0}
            style={{ position: "absolute", left: 0, top: i * fila }}
          />
        ))}
        {largos.map((largo, i) => (
          <div
            key={`alternativa-${LETRAS[i]}`}
            style={{
              position: "absolute",
              left: burbuja + 28,
              top: filas[i] * fila + burbuja / 2 - 10,
              width: util * largo,
              height: 20,
              borderRadius: 10,
              backgroundColor: i === destacada ? color.acento : color.suave,
            }}
          />
        ))}
      </div>
    </div>
  );
};
