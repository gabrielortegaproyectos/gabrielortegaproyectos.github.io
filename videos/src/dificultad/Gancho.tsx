import type React from "react";
import { useCurrentFrame } from "remotion";
import { Burbuja } from "../Burbuja";
import { DURACION, entrada, suave, tramo } from "../comun/animar";
import { Flecha } from "../comun/Flecha";
import { Aparecer, Escena, Fila, Titular } from "../comun/piezas";
import { Pregunta } from "../comun/Pregunta";

const LETRAS = ["A", "B", "C", "D"] as const;
// Lo que marca cada estudiante en la misma pregunta.
const MARCAS = [1, 1, 3, 1, 0] as const;

// Una fila por estudiante: la pregunta se prueba antes de usarla.
const Respuestas: React.FC<{ readonly inicio: number }> = ({ inicio }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {MARCAS.map((marca, fila) => {
        const marcar = inicio + 24 + fila * 3;
        return (
          <div
            key={`${fila}-${marca}`}
            style={{ display: "flex", gap: 16, ...entrada(frame, inicio + fila * 3) }}
          >
            {LETRAS.map((letra, i) => (
              <Burbuja
                key={letra}
                letra={letra}
                tamano={64}
                marcada={
                  i === marca
                    ? tramo(frame, marcar, marcar + DURACION.lenta, 0, 1, suave)
                    : 0
                }
              />
            ))}
          </div>
        );
      })}
    </div>
  );
};

// Escena 1: la dificultad se conoce probando la pregunta con estudiantes.
export const Gancho: React.FC = () => (
  <Escena>
    <Titular tamano={88}>
      Para saber qué tan difícil es una pregunta, hay que probarla antes con estudiantes.
    </Titular>
    <Fila gap={64} alinear="center" style={{ marginTop: 56 }}>
      <Aparecer inicio={22}>
        <Pregunta ancho={440} />
      </Aparecer>
      <Flecha inicio={34} largo={120} />
      <Respuestas inicio={44} />
    </Fila>
  </Escena>
);
