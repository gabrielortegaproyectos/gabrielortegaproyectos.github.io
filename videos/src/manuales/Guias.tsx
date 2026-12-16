import type React from "react";
import { useCurrentFrame } from "remotion";
import { suave, tramo } from "../comun/animar";
import { Aparecer, Escena, Fila, Titular } from "../comun/piezas";
import { Pregunta } from "../comun/Pregunta";

// Fila que ocupa cada alternativa en cada momento.
const ORDENES = [
  [0, 1, 2, 3],
  [2, 0, 3, 1],
  [1, 3, 0, 2],
  [3, 2, 1, 0],
] as const;
const CAMBIOS = [90, 140, 190] as const;

const fila = (frame: number, alternativa: number) =>
  CAMBIOS.reduce<number>(
    (pos, inicio, k) =>
      pos +
      tramo(frame, inicio, inicio + 18, 0, ORDENES[k + 1][alternativa] - ORDENES[k][alternativa], suave),
    ORDENES[0][alternativa],
  );

// Escena 2: lo que indican los manuales; las alternativas cambian de lugar.
export const Guias: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Escena>
      <Fila gap={90} alinear="center">
        <Titular tamano={78} ancho={1060} style={{ flex: 1 }}>
          Muchos indican en qué letra poner la respuesta correcta y en qué orden van las
          alternativas, para no dar pistas sin querer.
        </Titular>
        <Aparecer inicio={30}>
          <Pregunta
            ancho={470}
            largos={[0.85, 0.5, 0.95, 0.65]}
            posiciones={[0, 1, 2, 3].map((i) => fila(frame, i))}
          />
        </Aparecer>
      </Fila>
    </Escena>
  );
};
