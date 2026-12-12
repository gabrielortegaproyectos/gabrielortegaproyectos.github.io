import type React from "react";
import { color } from "../theme";
import { GRAFICOS, LETRAS } from "./graficos";

export type TipoDisposicion = "vertical" | "salto" | "z" | "n";

type Caja = readonly [x: number, y: number, ancho: number, alto: number];

// Ubicación de A, B, C y D en cada disposición (viewBox 240 × 300).
const CAJAS: Record<TipoDisposicion, readonly Caja[]> = {
  vertical: [
    [40, 14, 160, 58],
    [40, 84, 160, 58],
    [40, 154, 160, 58],
    [40, 224, 160, 58],
  ],
  salto: [
    [40, 8, 160, 54],
    [40, 70, 160, 54],
    [40, 176, 160, 54],
    [40, 238, 160, 54],
  ],
  z: [
    [16, 46, 100, 100],
    [124, 46, 100, 100],
    [16, 154, 100, 100],
    [124, 154, 100, 100],
  ],
  n: [
    [16, 46, 100, 100],
    [16, 154, 100, 100],
    [124, 46, 100, 100],
    [124, 154, 100, 100],
  ],
};

type DisposicionProps = {
  readonly tipo: TipoDisposicion;
  readonly alto?: number;
  /** Cuánto del recorrido de lectura (A → B → C → D) está dibujado, de 0 a 1. */
  readonly recorrido?: number;
  readonly resaltada?: boolean;
  readonly style?: React.CSSProperties;
};

/** Esquema de cómo se disponen cuatro alternativas con gráficos en la página. */
export const Disposicion: React.FC<DisposicionProps> = ({
  tipo,
  alto = 260,
  recorrido = 1,
  resaltada = false,
  style,
}) => {
  const cajas = CAJAS[tipo];
  const centros = cajas.map(([x, y, w, h]) => [x + w / 2, y + h / 2] as const);
  const camino = centros.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`).join(" ");
  const borde = resaltada ? color.acento : color.tinta;

  return (
    <svg viewBox="0 0 240 300" width={(alto * 240) / 300} height={alto} style={{ overflow: "visible", ...style }}>
      {tipo === "salto" ? (
        <line x1={8} x2={232} y1={150} y2={150} stroke={color.gris} strokeWidth={3} strokeDasharray="10 8" />
      ) : null}
      {cajas.map(([x, y, w, h], i) => (
        <g key={LETRAS[i]}>
          <rect x={x} y={y} width={w} height={h} rx={8} fill={color.hoja} stroke={borde} strokeWidth={3} />
          <svg x={x + 30} y={y + 10} width={w - 40} height={h - 20} viewBox="0 0 100 60" preserveAspectRatio="none">
            <path d={GRAFICOS[i]} fill="none" stroke={color.suave} strokeWidth={4} vectorEffect="non-scaling-stroke" />
          </svg>
          <text
            x={x + 16}
            y={y + 20}
            textAnchor="middle"
            dominantBaseline="central"
            style={{ font: "600 18px 'IBM Plex Mono', monospace", fill: color.tinta }}
          >
            {LETRAS[i]}
          </text>
        </g>
      ))}
      <path
        d={camino}
        fill="none"
        stroke={color.acento}
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - recorrido}
        opacity={0.9}
      />
    </svg>
  );
};
