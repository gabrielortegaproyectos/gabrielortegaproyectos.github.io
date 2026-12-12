import type React from "react";
import { interpolateColors, useCurrentFrame } from "remotion";
import { Burbuja } from "../Burbuja";
import { color } from "../theme";
import { entrada, rebote, tramo } from "./animar";

type FilaBurbujasProps = {
  readonly letras?: string;
  readonly tamano?: number;
  readonly gap?: number;
  readonly inicio?: number;
  /** Posición de la burbuja que se marca, y cuándo. */
  readonly marcada?: number;
  readonly inicioMarca?: number;
  /** Posiciones que se tiñen suavemente, y cuándo. */
  readonly suaves?: readonly number[];
  readonly inicioSuave?: number;
  readonly style?: React.CSSProperties;
};

/** Una fila de burbujas de hoja de respuestas. */
export const FilaBurbujas: React.FC<FilaBurbujasProps> = ({
  letras = "ABCDE",
  tamano = 120,
  gap = 34,
  inicio = 0,
  marcada,
  inicioMarca = 0,
  suaves = [],
  inicioSuave = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "flex", gap, ...style }}>
      {[...letras].map((letra, i) => (
        <Burbuja
          key={letra}
          letra={letra}
          tamano={tamano}
          marcada={
            i === marcada
              ? tramo(frame, inicioMarca, inicioMarca + 16, 0, 1, rebote)
              : 0
          }
          style={{
            ...entrada(frame, inicio + i * 5, 14),
            backgroundColor: suaves.includes(i)
              ? interpolateColors(
                  frame,
                  [inicioSuave, inicioSuave + 20],
                  [color.papel, color.acentoSuave],
                )
              : undefined,
          }}
        />
      ))}
    </div>
  );
};
