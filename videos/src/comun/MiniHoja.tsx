import type React from "react";
import { random, useCurrentFrame } from "remotion";
import { Burbuja } from "../Burbuja";
import { color } from "../theme";
import { entrada } from "./animar";

type MiniHojaProps = {
  readonly filas: number;
  readonly semilla: string;
  readonly inicio?: number;
  readonly style?: React.CSSProperties;
};

/** Hoja de respuestas en miniatura: cada fila es una pregunta, con su respuesta correcta marcada. */
export const MiniHoja: React.FC<MiniHojaProps> = ({ filas, semilla, inicio = 0, style }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        gap: 10,
        padding: "26px 30px",
        borderTop: `3px solid ${color.exclusion}`,
        borderBottom: `3px solid ${color.exclusion}`,
        ...style,
      }}
    >
      {Array.from({ length: filas }, (_, fila) => {
        const clave = Math.floor(random(`${semilla}-${fila}`) * 4);
        return (
          <div
            key={fila}
            style={{ display: "flex", gap: 14, ...entrada(frame, inicio + fila * 3, 10) }}
          >
            {["A", "B", "C", "D"].map((letra, opcion) => (
              <Burbuja key={letra} letra={letra} tamano={58} marcada={opcion === clave ? 1 : 0} />
            ))}
          </div>
        );
      })}
    </div>
  );
};
