import type React from "react";
import { useCurrentFrame } from "remotion";
import { color } from "../theme";
import { suave, tramo } from "./animar";

/** Flecha horizontal que se dibuja de izquierda a derecha. */
export const Flecha: React.FC<{ readonly inicio?: number; readonly largo?: number }> = ({
  inicio = 0,
  largo = 140,
}) => {
  const frame = useCurrentFrame();
  const progreso = tramo(frame, inicio, inicio + 14, 0, 1, suave);
  return (
    <svg
      width={largo}
      height={48}
      viewBox={`0 0 ${largo} 48`}
      style={{ flexShrink: 0, overflow: "visible" }}
    >
      <path
        d={`M4 24 H${largo - 8} M${largo - 30} 6 L${largo - 6} 24 L${largo - 30} 42`}
        fill="none"
        stroke={color.tinta}
        strokeWidth={6}
        strokeLinecap="square"
        strokeLinejoin="miter"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - progreso}
      />
    </svg>
  );
};
