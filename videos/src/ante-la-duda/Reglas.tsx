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

const LETRAS = ["A", "B", "C", "D"] as const;

type ReglaProps = {
  readonly nombre: string;
  readonly texto: string;
  readonly alturas: readonly number[];
  readonly inicio: number;
};

// Tarjeta de una regla, con el histograma de dónde queda la respuesta correcta.
const Regla: React.FC<ReglaProps> = ({ nombre, texto, alturas, inicio }) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        flex: 1,
        backgroundColor: color.hoja,
        border: `3px solid ${color.linea}`,
        borderRadius: 32,
        padding: 50,
        opacity: interpolate(frame, [inicio, inicio + 18], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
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
          fontFamily: serif,
          fontWeight: 500,
          fontSize: 112,
          lineHeight: 1.05,
          color: color.tinta,
        }}
      >
        {nombre}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          gap: 34,
          height: 230,
          marginTop: 30,
          borderBottom: `4px solid ${color.tinta}`,
        }}
      >
        {alturas.map((altura, i) => (
          <div
            key={LETRAS[i]}
            style={{
              width: 110,
              height: altura,
              borderRadius: "10px 10px 0 0",
              backgroundColor: color.suave,
              transformOrigin: "50% 100%",
              scale: `1 ${interpolate(
                frame,
                [inicio + 16 + i * 5, inicio + 40 + i * 5],
                [0, 1],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.bezier(0.16, 1, 0.3, 1),
                },
              )}`,
            }}
          />
        ))}
      </div>
      <div style={{ display: "flex", gap: 34, marginTop: 12 }}>
        {LETRAS.map((letra) => (
          <div
            key={letra}
            style={{
              width: 110,
              textAlign: "center",
              fontFamily: mono,
              fontWeight: 500,
              fontSize: 44,
              color: color.tinta,
            }}
          >
            {letra}
          </div>
        ))}
      </div>
      <p
        style={{
          fontFamily: sans,
          fontSize: 60,
          lineHeight: 1.22,
          color: color.gris,
          margin: "30px 0 0",
        }}
      >
        {texto}
      </p>
    </div>
  );
};

// Escena 2: las dos reglas habituales para ubicar la respuesta correcta.
export const Reglas: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: color.papel,
        padding: `${margen.y}px ${margen.x}px`,
      }}
    >
      <Sequence
        name="Quién decide"
        durationInFrames={100}
        premountFor={fps}
      >
        <AbsoluteFill
          style={{
            padding: `${margen.y}px ${margen.x}px`,
            justifyContent: "center",
            opacity: interpolate(frame, [0, 20, 86, 100], [0, 1, 1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <h2
            style={{
              fontFamily: serif,
              fontWeight: 500,
              fontSize: 128,
              lineHeight: 1.08,
              letterSpacing: "-0.01em",
              color: color.tinta,
              margin: 0,
              maxWidth: 1500,
            }}
          >
            Quien construye una prueba decide dónde va la respuesta correcta.
          </h2>
        </AbsoluteFill>
      </Sequence>
      <Sequence
        name="Dos reglas"
        from={100}
        durationInFrames={200}
        premountFor={fps}
      >
        <DosReglas />
      </Sequence>
    </AbsoluteFill>
  );
};

const DosReglas: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        padding: `${margen.y - 20}px ${margen.x}px`,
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
          marginBottom: 36,
          opacity: interpolate(frame, [0, 15], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        DOS REGLAS HABITUALES
      </div>
      <div style={{ display: "flex", gap: 60 }}>
        <Regla
          nombre="Balancear"
          texto="Cada letra es correcta casi las mismas veces."
          alturas={[160, 160, 160, 160]}
          inicio={8}
        />
        <Regla
          nombre="Aleatorizar"
          texto="La posición de la respuesta correcta se sortea."
          alturas={[115, 200, 95, 225]}
          inicio={70}
        />
      </div>
    </AbsoluteFill>
  );
};
