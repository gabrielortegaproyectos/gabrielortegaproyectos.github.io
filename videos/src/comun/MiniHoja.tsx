import type React from "react";
import { random, useCurrentFrame } from "remotion";
import { color } from "../theme";
import { entrada } from "./animar";

type MiniHojaProps = {
  readonly filas: number;
  readonly semilla: string;
  readonly inicio?: number;
  readonly style?: React.CSSProperties;
};

/** Hoja de respuestas en miniatura: cada fila es una pregunta, con su respuesta correcta en color. */
export const MiniHoja: React.FC<MiniHojaProps> = ({ filas, semilla, inicio = 0, style }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        gap: 24,
        padding: "30px 36px",
        backgroundColor: color.hoja,
        border: `3px solid ${color.tinta}`,
        borderRadius: 16,
        ...style,
      }}
    >
      {Array.from({ length: filas }, (_, fila) => {
        const clave = Math.floor(random(`${semilla}-${fila}`) * 4);
        return (
          <div
            key={fila}
            style={{ display: "flex", gap: 22, ...entrada(frame, inicio + fila * 6, 12) }}
          >
            {[0, 1, 2, 3].map((opcion) => (
              <div
                key={opcion}
                style={{
                  width: 54,
                  height: 26,
                  borderRadius: 13,
                  backgroundColor: opcion === clave ? color.acento : color.suave,
                }}
              />
            ))}
          </div>
        );
      })}
    </div>
  );
};
