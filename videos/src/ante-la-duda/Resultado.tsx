import type React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { color, margen, mono, sans, serif } from "../theme";

type VeredictoProps = {
  readonly nombre: string;
  readonly texto: string;
  readonly bien: boolean;
  readonly inicio: number;
};

const Veredicto: React.FC<VeredictoProps> = ({
  nombre,
  texto,
  bien,
  inicio,
}) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        flex: 1,
        backgroundColor: color.hoja,
        border: `4px solid ${bien ? color.acento : color.linea}`,
        borderRadius: 32,
        padding: 54,
        opacity:
          interpolate(frame, [inicio, inicio + 18], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }) *
          (bien
            ? 1
            : interpolate(frame, [150, 175], [1, 0.5], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })),
        translate: interpolate(
          frame,
          [inicio, inicio + 18],
          ["0px 30px", "0px 0px"],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          },
        ),
      }}
    >
      <div
        style={{
          width: 132,
          height: 132,
          borderRadius: "50%",
          backgroundColor: bien ? color.acento : color.suave,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          scale: interpolate(frame, [inicio + 40, inicio + 56], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.34, 1.56, 0.64, 1),
            output: "perceptual-scale",
          }),
        }}
      >
        <svg viewBox="0 0 48 48" width={84} height={84}>
          {bien ? (
            <path
              d="M11 25 L21 35 L38 14"
              fill="none"
              stroke={color.hoja}
              strokeWidth={5.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : (
            <path
              d="M24 10 V28 M24 37 V38"
              fill="none"
              stroke={color.tinta}
              strokeWidth={5.5}
              strokeLinecap="round"
            />
          )}
        </svg>
      </div>
      <div
        style={{
          fontFamily: serif,
          fontWeight: 500,
          fontSize: 112,
          lineHeight: 1.05,
          color: color.tinta,
          marginTop: 34,
        }}
      >
        {nombre}
      </div>
      <p
        style={{
          fontFamily: sans,
          fontSize: 62,
          lineHeight: 1.22,
          color: color.gris,
          margin: "26px 0 0",
          opacity: interpolate(frame, [inicio + 44, inicio + 60], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {texto}
      </p>
    </div>
  );
};

const Comparacion: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        padding: `${margen.y - 20}px ${margen.x}px`,
        justifyContent: "center",
        opacity: interpolate(frame, [236, 250], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      <div
        style={{
          fontFamily: mono,
          fontWeight: 500,
          fontSize: 40,
          letterSpacing: "0.14em",
          color: color.gris,
          marginBottom: 36,
        }}
      >
        RESULTADO
      </div>
      <div style={{ display: "flex", gap: 60 }}>
        <Veredicto
          nombre="Balancear"
          texto="Posibles problemas de validez o de equidad."
          bien={false}
          inicio={6}
        />
        <Veredicto
          nombre="Aleatorizar"
          texto="Sin esos problemas asociados."
          bien
          inicio={60}
        />
      </div>
    </AbsoluteFill>
  );
};

const Conclusion: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        padding: `${margen.y}px ${margen.x}px`,
        justifyContent: "center",
        opacity: interpolate(frame, [0, 18], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      <h2
        style={{
          fontFamily: serif,
          fontWeight: 500,
          fontSize: 108,
          lineHeight: 1.1,
          letterSpacing: "-0.01em",
          color: color.tinta,
          margin: 0,
          maxWidth: 1580,
        }}
      >
        La aleatorización fue{" "}
        <span style={{ color: color.acento }}>la única regla</span> que no se
        asoció a posibles problemas de validez o de equidad.
      </h2>
    </AbsoluteFill>
  );
};

// Escena 4: qué regla resiste a las estrategias.
export const Resultado: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: color.papel }}>
      <Sequence
        name="Comparación"
        durationInFrames={250}
        premountFor={fps}
      >
        <Comparacion />
      </Sequence>
      <Sequence
        name="Conclusión"
        from={250}
        durationInFrames={140}
        premountFor={fps}
      >
        <Conclusion />
      </Sequence>
    </AbsoluteFill>
  );
};
