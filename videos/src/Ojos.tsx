import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { color } from "./theme";

type OjosProps = {
  readonly ancho: number;
  /** Hacia dónde miran, de -1 a 1 en cada eje. */
  readonly mirarX?: number;
  readonly mirarY?: number;
  /** Cuadros en los que parpadean. */
  readonly parpadeos?: readonly number[];
  readonly style?: React.CSSProperties;
};

// El «monito» del sitio: dos ojos que miran y parpadean.
export const Ojos: React.FC<OjosProps> = ({
  ancho,
  mirarX = 0,
  mirarY = 0,
  parpadeos = [],
  style,
}) => {
  const frame = useCurrentFrame();
  const abierto = parpadeos.reduce(
    (minimo, inicio) =>
      Math.min(
        minimo,
        interpolate(frame, [inicio, inicio + 3, inicio + 6], [1, 0.08, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      ),
    1,
  );

  return (
    <svg
      viewBox="0 0 64 32"
      width={ancho}
      height={ancho / 2}
      style={{ overflow: "visible", ...style }}
    >
      <g
        style={{
          transformBox: "fill-box",
          transformOrigin: "50% 50%",
          scale: `1 ${abierto}`,
        }}
      >
        <ellipse cx={18} cy={16} rx={12} ry={12} fill={color.hoja} stroke={color.tinta} strokeWidth={2} />
        <ellipse cx={46} cy={16} rx={12} ry={12} fill={color.hoja} stroke={color.tinta} strokeWidth={2} />
        <circle cx={18 + mirarX * 5} cy={16 + mirarY * 5} r={5} fill={color.tinta} />
        <circle cx={46 + mirarX * 5} cy={16 + mirarY * 5} r={5} fill={color.tinta} />
      </g>
    </svg>
  );
};
