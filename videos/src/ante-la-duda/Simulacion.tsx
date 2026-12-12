import type React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { color, margen, sans, serif } from "../theme";

const LARGOS = [4, 6, 8, 10, 12] as const;

type HojaProps = {
  readonly filas: number;
  readonly indice: number;
};

// Una prueba en miniatura: cada fila es una pregunta con su respuesta correcta marcada.
const Hoja: React.FC<HojaProps> = ({ filas, indice }) => {
  const frame = useCurrentFrame();
  const inicio = 36 + indice * 9;

  return (
    <div
      style={{
        width: 280,
        padding: "26px 30px",
        backgroundColor: color.hoja,
        border: `3px solid ${color.tinta}`,
        borderRadius: 14,
        display: "flex",
        flexDirection: "column",
        gap: 15,
        opacity: interpolate(frame, [inicio, inicio + 14], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        translate: interpolate(
          frame,
          [inicio, inicio + 14],
          ["0px 26px", "0px 0px"],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          },
        ),
      }}
    >
      {Array.from({ length: filas }, (_, fila) => {
        const clave = Math.floor(random(`clave-${indice}-${fila}`) * 4);
        return (
          <div key={fila} style={{ display: "flex", gap: 20 }}>
            {[0, 1, 2, 3].map((opcion) => (
              <div
                key={opcion}
                style={{
                  width: 38,
                  height: 20,
                  borderRadius: 10,
                  backgroundColor:
                    opcion === clave ? color.acento : color.suave,
                }}
              />
            ))}
          </div>
        );
      })}
    </div>
  );
};

type EstrategiaProps = {
  readonly children: string;
  readonly inicio: number;
};

const Estrategia: React.FC<EstrategiaProps> = ({ children, inicio }) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        fontFamily: sans,
        fontWeight: 500,
        fontSize: 76,
        color: color.acento,
        backgroundColor: color.acentoSuave,
        borderRadius: 999,
        padding: "22px 54px",
        opacity: interpolate(frame, [inicio, inicio + 14], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        scale: interpolate(frame, [inicio, inicio + 14], [0.92, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.34, 1.56, 0.64, 1),
          output: "perceptual-scale",
        }),
      }}
    >
      {children}
    </div>
  );
};

const Pruebas: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        padding: `${margen.y}px ${margen.x}px`,
        opacity: interpolate(frame, [0, 18, 126, 140], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      <h2
        style={{
          fontFamily: serif,
          fontWeight: 500,
          fontSize: 112,
          lineHeight: 1.08,
          letterSpacing: "-0.01em",
          color: color.tinta,
          margin: 0,
        }}
      >
        Simulamos pruebas con cada regla, de distinto largo
      </h2>
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: 44,
          marginTop: 64,
        }}
      >
        {LARGOS.map((filas, i) => (
          <Hoja key={filas} filas={filas} indice={i} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

const Estudiantes: React.FC = () => {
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
          fontSize: 104,
          lineHeight: 1.1,
          letterSpacing: "-0.01em",
          color: color.tinta,
          margin: 0,
          maxWidth: 1560,
        }}
      >
        y estudiantes de distinto nivel que, cuando no saben, usan una
        estrategia:
      </h2>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 36,
          marginTop: 64,
        }}
      >
        <Estrategia inicio={60}>marcar siempre la C</Estrategia>
        <Estrategia inicio={84}>adivinar balanceado</Estrategia>
      </div>
    </AbsoluteFill>
  );
};

// Escena 3: qué se simuló.
export const Simulacion: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: color.papel }}>
      <Sequence
        name="Pruebas"
        durationInFrames={140}
        premountFor={fps}
      >
        <Pruebas />
      </Sequence>
      <Sequence
        name="Estudiantes"
        from={140}
        durationInFrames={190}
        premountFor={fps}
      >
        <Estudiantes />
      </Sequence>
    </AbsoluteFill>
  );
};
