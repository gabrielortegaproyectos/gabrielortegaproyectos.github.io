import type React from "react";
import { useCurrentFrame } from "remotion";
import { suave, tramo } from "../comun/animar";
import { numeroChileno } from "../comun/formato";
import { Escena, Fila, Pastilla, Rotulo, Texto } from "../comun/piezas";
import { color, mono, serif } from "../theme";

// Escena 4: con qué datos se entrenó y evaluó.
export const Datos: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Escena>
      <Rotulo>Los datos</Rotulo>
      <Fila gap={64} alinear="baseline">
        <div
          style={{
            fontFamily: serif,
            fontWeight: 500,
            fontSize: 250,
            lineHeight: 1,
            color: color.acento,
            opacity: tramo(frame, 0, 12),
          }}
        >
          {numeroChileno(4114 * tramo(frame, 6, 60, 0, 1, suave))}
        </div>
        <Texto inicio={20} tamano={76} tinta={color.tinta} style={{ margin: 0 }}>
          preguntas de pruebas chilenas
        </Texto>
      </Fila>
      <Fila gap={28} alinear="center" style={{ marginTop: 64 }}>
        <Pastilla inicio={70}>Ciencias Naturales</Pastilla>
        <Pastilla inicio={88}>Ciencias Sociales</Pastilla>
        <span
          style={{
            marginLeft: 24,
            whiteSpace: "nowrap",
            fontFamily: mono,
            fontWeight: 500,
            fontSize: 52,
            color: color.gris,
            opacity: tramo(frame, 100, 115),
          }}
        >
          2016 — 2020
        </span>
      </Fila>
    </Escena>
  );
};
