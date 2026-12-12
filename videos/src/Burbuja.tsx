import type React from "react";
import { color, mono } from "./theme";

type BurbujaProps = {
  readonly letra: string;
  readonly tamano: number;
  /** De 0 (vacía) a 1 (marcada). */
  readonly marcada?: number;
  readonly style?: React.CSSProperties;
};

// Burbuja de hoja de respuestas.
export const Burbuja: React.FC<BurbujaProps> = ({
  letra,
  tamano,
  marcada = 0,
  style,
}) => {
  return (
    <div
      style={{
        position: "relative",
        width: tamano,
        height: tamano,
        borderRadius: "50%",
        border: `${Math.max(3, tamano / 28)}px solid ${color.tinta}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: mono,
        fontWeight: 500,
        fontSize: tamano * 0.42,
        color: color.tinta,
        boxSizing: "border-box",
        ...style,
      }}
    >
      {letra}
      <div
        style={{
          position: "absolute",
          inset: -Math.max(3, tamano / 28),
          borderRadius: "50%",
          backgroundColor: color.acento,
          opacity: marcada,
          scale: 0.6 + 0.4 * marcada,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: color.hoja,
        }}
      >
        {letra}
      </div>
    </div>
  );
};
