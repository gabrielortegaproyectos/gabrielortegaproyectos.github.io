import type React from "react";
import { useCurrentFrame } from "remotion";
import { entrada, suave, tramo } from "../comun/animar";
import { Escena, Fila, Pastilla, Texto, Titular } from "../comun/piezas";
import { color } from "../theme";

const HOJAS = 7;

// Un abanico de manuales que se abre.
const Abanico: React.FC<{ readonly inicio: number }> = ({ inicio }) => {
  const frame = useCurrentFrame();
  const apertura = tramo(frame, inicio + 30, inicio + 70, 0, 1, suave);
  return (
    <div style={{ position: "relative", width: 600, height: 400, flexShrink: 0 }}>
      {Array.from({ length: HOJAS }, (_, i) => {
        const desvio = i - (HOJAS - 1) / 2;
        const ultima = i === HOJAS - 1;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 200,
              top: 80,
              width: 200,
              height: 290,
              boxSizing: "border-box",
              padding: "30px 24px",
              display: "flex",
              flexDirection: "column",
              gap: 16,
              backgroundColor: color.hoja,
              border: `3px solid ${color.tinta}`,
              borderRadius: 12,
              transformOrigin: "50% 100%",
              rotate: `${desvio * 11 * apertura}deg`,
              translate: `${desvio * 26 * apertura}px 0px`,
              ...entrada(frame, inicio + i * 4, 14),
            }}
          >
            {[1, 0.8, 1, 0.6].map((w, k) => (
              <div
                key={k}
                style={{ width: `${w * 100}%`, height: 12, borderRadius: 6, backgroundColor: color.suave }}
              />
            ))}
            {ultima ? (
              <svg viewBox="0 0 40 30" width={48} height={36} style={{ marginTop: 6 }}>
                <path
                  d="M4 15 L15 25 L36 4"
                  fill="none"
                  stroke={color.acento}
                  strokeWidth={6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : null}
          </div>
        );
      })}
    </div>
  );
};

// Escena 2: las guías para escribir preguntas.
export const Guias: React.FC = () => (
  <Escena>
    <Titular tamano={112}>Cientos de manuales enseñan a escribir preguntas.</Titular>
    <Fila gap={90} alinear="center" style={{ marginTop: 40 }}>
      <Abanico inicio={30} />
      <div style={{ flex: 1 }}>
        <Texto inicio={110} tamano={62} tinta={color.tinta} style={{ marginTop: 0 }}>
          Muchos dicen dónde poner la respuesta correcta y cómo ordenar las
          alternativas,
        </Texto>
        <Pastilla inicio={190} tamano={52} style={{ marginTop: 40 }}>
          para no dar pistas sin querer.
        </Pastilla>
      </div>
    </Fila>
  </Escena>
);
