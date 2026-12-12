import type React from "react";
import { useCurrentFrame } from "remotion";
import { Burbuja } from "../Burbuja";
import { entrada, suave, tramo } from "../comun/animar";
import { Escena, Fila, Titular } from "../comun/piezas";
import { color } from "../theme";
import { GRAFICOS, LETRAS } from "./graficos";

const COLUMNA = (i: number) => ({ x: 60, y: i * 150, ancho: 480, alto: 126 });
const CUADRICULA = (i: number) => ({ x: (i % 2) * 300 + 10, y: Math.floor(i / 2) * 300 + 10, ancho: 280, alto: 280 });

// Cuatro alternativas con gráficos que pasan de columna a cuadrícula y vuelven.
const Mosaico: React.FC = () => {
  const frame = useCurrentFrame();
  const t = tramo(frame, 70, 100, 0, 1, suave) - tramo(frame, 145, 175, 0, 1, suave);
  return (
    <div style={{ position: "relative", width: 600, height: 600, flexShrink: 0 }}>
      {LETRAS.map((letra, i) => {
        const a = COLUMNA(i);
        const b = CUADRICULA(i);
        const mezcla = (p: number, q: number) => p + (q - p) * t;
        return (
          <div
            key={letra}
            style={{
              position: "absolute",
              left: mezcla(a.x, b.x),
              top: mezcla(a.y, b.y),
              width: mezcla(a.ancho, b.ancho),
              height: mezcla(a.alto, b.alto),
              boxSizing: "border-box",
              backgroundColor: color.hoja,
              border: `3px solid ${color.tinta}`,
              borderRadius: 16,
              ...entrada(frame, 14 + i * 6, 14),
            }}
          >
            <Burbuja letra={letra} tamano={50} style={{ position: "absolute", left: 14, top: 14, backgroundColor: color.hoja }} />
            <svg
              viewBox="0 0 100 60"
              preserveAspectRatio="none"
              style={{ position: "absolute", left: 84, right: 22, top: 22, bottom: 22, width: "calc(100% - 106px)", height: "calc(100% - 44px)" }}
            >
              <path d={GRAFICOS[i]} fill="none" stroke={color.acento} strokeWidth={5} vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
        );
      })}
    </div>
  );
};

// Escena 1: la pregunta.
export const Gancho: React.FC = () => (
  <Escena>
    <Fila gap={100} alinear="center">
      <Titular tamano={132} ancho={880} style={{ flex: 1 }}>
        ¿Alternativas en columna o en cuadrícula?
      </Titular>
      <Mosaico />
    </Fila>
  </Escena>
);
