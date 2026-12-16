import type React from "react";
import { useCurrentFrame } from "remotion";
import { entrada, suave, tramo } from "../comun/animar";
import { Escena, Fila, Titular } from "../comun/piezas";
import { AlternativaGrafico } from "./AlternativaGrafico";
import { LETRAS } from "./graficos";

const LADO = 560;
const COLUMNA = (i: number) => ({ x: 40, y: i * 145, ancho: 480, alto: 125 });
const CUADRICULA = (i: number) => ({
  x: (i % 2) * 290,
  y: Math.floor(i / 2) * 290,
  ancho: 270,
  alto: 270,
});

// Las mismas cuatro alternativas pasan de columna a cuadrícula.
const Mosaico: React.FC = () => {
  const frame = useCurrentFrame();
  const t = tramo(frame, 60, 84, 0, 1, suave);
  const mezcla = (p: number, q: number) => p + (q - p) * t;
  return (
    <div style={{ position: "relative", width: LADO, height: LADO, flexShrink: 0 }}>
      {LETRAS.map((letra, i) => {
        const a = COLUMNA(i);
        const b = CUADRICULA(i);
        return (
          <AlternativaGrafico
            key={letra}
            indice={i}
            style={{
              position: "absolute",
              left: mezcla(a.x, b.x),
              top: mezcla(a.y, b.y),
              width: mezcla(a.ancho, b.ancho),
              height: mezcla(a.alto, b.alto),
              ...entrada(frame, 20 + i * 3),
            }}
          />
        );
      })}
    </div>
  );
};

// Escena 1: dos maneras de poner las alternativas.
export const Gancho: React.FC = () => (
  <Escena>
    <Fila gap={100} alinear="center">
      <Titular tamano={100} ancho={920} style={{ flex: 1 }}>
        Las alternativas de una pregunta se pueden poner en columna o en cuadrícula.
      </Titular>
      <Mosaico />
    </Fila>
  </Escena>
);
