import type React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Burbuja } from "../Burbuja";
import { Ojos } from "../Ojos";
import { color, margen, sans, serif } from "../theme";

const LETRAS = ["A", "B", "C", "D"] as const;

// Escena 1: el dicho popular y la pregunta.
export const Gancho: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: color.papel,
        padding: `${margen.y}px ${margen.x}px`,
        justifyContent: "center",
      }}
    >
      <Ojos
        ancho={170}
        mirarX={interpolate(frame, [62, 80], [0, 0.9], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        })}
        mirarY={interpolate(frame, [62, 80], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        })}
        parpadeos={[40, 138]}
        style={{ marginBottom: 40 }}
      />
      <h1
        style={{
          fontFamily: serif,
          fontWeight: 500,
          fontSize: 168,
          lineHeight: 1.03,
          letterSpacing: "-0.015em",
          color: color.tinta,
          margin: 0,
          opacity: interpolate(frame, [0, 22], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [0, 22], ["0px 30px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        «Ante la duda,
        <br />
        marca la C»
      </h1>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 40,
          marginTop: 70,
        }}
      >
        {LETRAS.map((letra, i) => (
          <Burbuja
            key={letra}
            letra={letra}
            tamano={150}
            marcada={
              letra === "C"
                ? interpolate(frame, [72, 88], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
                  })
                : 0
            }
            style={{
              opacity: interpolate(frame, [24 + i * 6, 36 + i * 6], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          />
        ))}
        <p
          style={{
            fontFamily: sans,
            fontSize: 88,
            color: color.gris,
            margin: "0 0 0 56px",
            opacity: interpolate(frame, [105, 125], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          ¿De verdad sirve?
        </p>
      </div>
    </AbsoluteFill>
  );
};
