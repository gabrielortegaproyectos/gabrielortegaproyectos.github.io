import type React from "react";
import { useId } from "react";
import { color, fuente } from "./theme";
import { revelar } from "./comun/animar";

type BurbujaProps = {
  readonly letra: string;
  readonly tamano: number;
  /** De 0 (vacía) a 1 (rellena con lápiz). El relleno avanza de izquierda a derecha. */
  readonly marcada?: number;
  /** De 0 a 1: fondo rosado claro, para agrupar sin marcar. */
  readonly tinte?: number;
  readonly style?: React.CSSProperties;
};

// Óvalo de hoja de respuestas: contorno y letra en tinta de exclusión, marca en grafito.
export const Burbuja: React.FC<BurbujaProps> = ({
  letra,
  tamano,
  marcada = 0,
  tinte = 0,
  style,
}) => {
  const id = `lapiz-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const rx = tamano * 0.48;
  const ry = tamano * 0.36;
  const c = tamano / 2;
  const trazo = Math.max(3, tamano / 30);
  return (
    <svg
      width={tamano}
      height={tamano}
      viewBox={`0 0 ${tamano} ${tamano}`}
      style={{ overflow: "visible", flexShrink: 0, ...style }}
    >
      <filter id={id} x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency={0.35} numOctaves={2} seed={4} result="ruido" />
        <feDisplacementMap in="SourceGraphic" in2="ruido" scale={tamano / 16} />
      </filter>
      <ellipse cx={c} cy={c} rx={rx} ry={ry} fill={color.exclusionClara} opacity={tinte} />
      <ellipse cx={c} cy={c} rx={rx} ry={ry} fill="none" stroke={color.exclusion} strokeWidth={trazo} />
      <text
        x={c}
        y={c}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={fuente}
        fontWeight={700}
        fontSize={tamano * 0.36}
        fill={color.exclusion}
      >
        {letra}
      </text>
      {marcada > 0 ? (
        <ellipse
          cx={c}
          cy={c}
          rx={rx + trazo}
          ry={ry + trazo}
          fill={color.grafito}
          opacity={0.94}
          filter={`url(#${id})`}
          style={revelar(marcada)}
        />
      ) : null}
    </svg>
  );
};
