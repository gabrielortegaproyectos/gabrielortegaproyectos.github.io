import type React from "react";
import { useCurrentFrame } from "remotion";
import { entrada, suave, tramo } from "../comun/animar";
import { Escena, Titular } from "../comun/piezas";
import { color } from "../theme";

const HOJAS = 7;

// Una pila de manuales que se separa hacia los lados, sin girar.
const Manuales: React.FC<{ readonly inicio: number }> = ({ inicio }) => {
  const frame = useCurrentFrame();
  const apertura = tramo(frame, inicio + 24, inicio + 54, 0, 1, suave);
  return (
    <div style={{ position: "relative", width: 640, height: 340, flexShrink: 0, marginTop: 50 }}>
      {Array.from({ length: HOJAS }, (_, i) => {
        const desvio = i - (HOJAS - 1) / 2;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 230,
              top: 30 + Math.abs(desvio) * 8,
              width: 180,
              height: 260,
              boxSizing: "border-box",
              padding: "26px 22px",
              display: "flex",
              flexDirection: "column",
              gap: 14,
              backgroundColor: color.papel,
              borderTop: `6px solid ${color.exclusion}`,
              outline: `2px solid ${color.suave}`,
              translate: `${desvio * 66 * apertura}px 0px`,
              zIndex: HOJAS - Math.abs(desvio),
              ...entrada(frame, inicio + i * 3, 10),
            }}
          >
            {[1, 0.8, 1, 0.6, 0.9].map((w, k) => (
              <div key={k} style={{ width: `${w * 100}%`, height: 10, backgroundColor: color.suave }} />
            ))}
          </div>
        );
      })}
    </div>
  );
};

// Escena 1: los manuales para escribir preguntas.
export const Gancho: React.FC = () => (
  <Escena>
    <Titular tamano={100} ancho={1400}>
      Cientos de manuales enseñan a escribir preguntas de selección múltiple.
    </Titular>
    <Manuales inicio={30} />
  </Escena>
);
