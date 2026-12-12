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
const CAMBIOS = [55, 105, 155] as const;

const fila = (frame: number, alternativa: number) =>
  CAMBIOS.reduce<number>(
    (pos, inicio, k) =>
      pos +
      tramo(frame, inicio, inicio + 24, 0, ORDENES[k + 1][alternativa] - ORDENES[k][alternativa], suave),
    ORDENES[0][alternativa],
  );

// Escena 1: las alternativas cambian de lugar.
export const Gancho: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Escena>
      <Fila gap={110} alinear="center">
        <Titular tamano={140} ancho={860} style={{ flex: 1 }}>
          ¿En qué orden van las alternativas?
        </Titular>
        <Aparecer inicio={16}>
          <Pregunta
            ancho={620}
            largos={[0.85, 0.5, 0.95, 0.65]}
            posiciones={[0, 1, 2, 3].map((i) => fila(frame, i))}
          />
        </Aparecer>
      </Fila>
    </Escena>
  );
};
