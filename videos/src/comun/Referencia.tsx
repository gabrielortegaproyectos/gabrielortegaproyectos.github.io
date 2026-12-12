import type React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Ojos } from "../Ojos";
import { color, margen, mono, sans, serif } from "../theme";

type ReferenciaProps = {
  readonly titulo: string;
  /** Autores, año y revista. */
  readonly cita: string;
  readonly enlace: string;
};

// Escena final de cada video: la referencia del artículo.
export const Referencia: React.FC<ReferenciaProps> = ({ titulo, cita, enlace }) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: color.papel,
        padding: `${margen.y}px ${margen.x}px`,
        justifyContent: "center",
        opacity: interpolate(frame, [0, 18], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      <Ojos
        ancho={150}
        mirarX={0.5}
        mirarY={0.9}
        parpadeos={[70, 170]}
        style={{ marginBottom: 44 }}
      />
      <div
        style={{
          fontFamily: mono,
          fontWeight: 500,
          fontSize: 40,
          letterSpacing: "0.14em",
          color: color.gris,
          marginBottom: 28,
        }}
      >
        EL ARTÍCULO
      </div>
      <div
        style={{
          fontFamily: serif,
          fontWeight: 500,
          fontSize: 76,
          lineHeight: 1.14,
          color: color.tinta,
          maxWidth: 1560,
        }}
      >
        {titulo}
      </div>
      <div
        style={{
          fontFamily: sans,
          fontSize: 56,
          lineHeight: 1.3,
          color: color.gris,
          marginTop: 36,
          maxWidth: 1600,
        }}
      >
        {cita}
      </div>
      <div
        style={{
          fontFamily: mono,
          fontWeight: 500,
          fontSize: 46,
          color: color.acento,
          marginTop: 26,
        }}
      >
        {enlace}
      </div>
    </AbsoluteFill>
  );
};
