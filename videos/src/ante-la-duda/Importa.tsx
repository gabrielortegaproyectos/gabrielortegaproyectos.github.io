import type React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { color, margen, mono, serif } from "../theme";

// Escena 5: por qué importa.
export const Importa: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: color.papel,
        padding: `${margen.y}px ${margen.x}px`,
        justifyContent: "center",
      }}
    >
      <div
        style={{
          fontFamily: mono,
          fontWeight: 500,
          fontSize: 40,
          letterSpacing: "0.14em",
          color: color.gris,
          marginBottom: 40,
          opacity: interpolate(frame, [0, 15], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        ¿POR QUÉ IMPORTA?
      </div>
      <h2
        style={{
          fontFamily: serif,
          fontWeight: 500,
          fontSize: 138,
          lineHeight: 1.06,
          letterSpacing: "-0.015em",
          color: color.tinta,
          margin: 0,
          maxWidth: 1560,
          opacity: interpolate(frame, [8, 30], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [8, 30], ["0px 30px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        El puntaje debe reflejar lo que sabes,
      </h2>
      <h2
        style={{
          fontFamily: serif,
          fontWeight: 500,
          fontSize: 138,
          lineHeight: 1.06,
          letterSpacing: "-0.015em",
          color: color.acento,
          margin: "18px 0 0",
          maxWidth: 1560,
          opacity: interpolate(frame, [80, 102], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [80, 102], ["0px 30px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        no tu astucia para adivinar.
      </h2>
    </AbsoluteFill>
  );
};
