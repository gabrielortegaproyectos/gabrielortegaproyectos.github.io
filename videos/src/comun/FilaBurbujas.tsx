import type React from "react";
import { useCurrentFrame } from "remotion";
import { Burbuja } from "../Burbuja";
import { DURACION, entrada, suave, tramo } from "./animar";

type FilaBurbujasProps = {
  readonly letras?: string;
  readonly tamano?: number;
  readonly gap?: number;
  readonly inicio?: number;
  /** Posición de la burbuja que se rellena con lápiz, y cuándo. */
  readonly marcada?: number;
  readonly inicioMarca?: number;
  /** Posiciones que se tiñen de rosado claro, y cuándo. */
  readonly suaves?: readonly number[];
  readonly inicioSuave?: number;
  readonly style?: React.CSSProperties;
};

/** Una fila de óvalos de hoja de respuestas. */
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
              ? tramo(frame, inicioMarca, inicioMarca + DURACION.lenta, 0, 1, suave)
              : 0
          }
          tinte={
            suaves.includes(i)
              ? tramo(frame, inicioSuave, inicioSuave + DURACION.estandar)
              : 0
          }
          style={entrada(frame, inicio + i * 3, DURACION.estandar)}
        />
      ))}
    </div>
  );
};
