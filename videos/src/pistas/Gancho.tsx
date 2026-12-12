import type React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { tramo } from "../comun/animar";
import { FilaBurbujas } from "../comun/FilaBurbujas";
import { Escena, Titular } from "../comun/piezas";
import { color } from "../theme";

// Una lupa que recorre las alternativas buscando una pista.
const Lupa: React.FC = () => {
  const frame = useCurrentFrame();
  const x = tramo(frame, 50, 175, -60, 600, Easing.inOut(Easing.cubic));
  return (
    <svg
      viewBox="0 0 220 220"
      width={220}
      height={220}
      style={{ position: "absolute", left: x, top: -40, opacity: tramo(frame, 40, 55) }}
    >
      <circle cx={90} cy={90} r={70} fill={color.papel} fillOpacity={0.25} stroke={color.tinta} strokeWidth={10} />
      <line x1={142} y1={142} x2={205} y2={205} stroke={color.tinta} strokeWidth={18} strokeLinecap="round" />
    </svg>
  );
};

// Escena 1: la pregunta.
export const Gancho: React.FC = () => (
  <Escena>
    <Titular tamano={124} ancho={1500}>
      ¿La posición de una alternativa puede delatar la respuesta?
    </Titular>
    <div style={{ position: "relative", marginTop: 80, width: 750 }}>
      <FilaBurbujas letras="ABCD" tamano={150} gap={50} inicio={20} />
      <Lupa />
    </div>
  </Escena>
);
