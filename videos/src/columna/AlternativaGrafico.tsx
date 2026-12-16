import type React from "react";
import { Burbuja } from "../Burbuja";
import { color } from "../theme";
import { GRAFICOS, LETRAS } from "./graficos";

type AlternativaGraficoProps = {
  readonly indice: number;
  readonly burbuja?: number;
  readonly style?: React.CSSProperties;
};

/** Alternativa cuyo contenido es un gráfico de línea: casilla impresa, óvalo y gráfico. */
export const AlternativaGrafico: React.FC<AlternativaGraficoProps> = ({
  indice,
  burbuja = 50,
  style,
}) => (
  <div
    style={{
      position: "relative",
      boxSizing: "border-box",
      border: `3px solid ${color.exclusion}`,
      backgroundColor: color.papel,
      ...style,
    }}
  >
    <Burbuja
      letra={LETRAS[indice]}
      tamano={burbuja}
      style={{ position: "absolute", left: 14, top: 14 }}
    />
    <svg
      viewBox="0 0 100 60"
      preserveAspectRatio="none"
      style={{
        position: "absolute",
        left: burbuja + 34,
        top: 22,
        width: `calc(100% - ${burbuja + 56}px)`,
        height: "calc(100% - 44px)",
        overflow: "visible",
      }}
    >
      <path
        d={GRAFICOS[indice]}
        fill="none"
        stroke={color.tinta}
        strokeWidth={4}
        strokeLinejoin="miter"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  </div>
);
