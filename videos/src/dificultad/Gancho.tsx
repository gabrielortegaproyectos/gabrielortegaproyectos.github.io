import type React from "react";
import { useCurrentFrame } from "remotion";
import { tramo, entrada } from "../comun/animar";
import { Aparecer, Escena, Fila, Titular } from "../comun/piezas";
import { Pregunta } from "../comun/Pregunta";
import { color, mono, sans } from "../theme";

const ANCHO_MEDIDOR = 760;

// Un marcador que oscila entre «fácil» y «difícil» sin decidirse.
const Medidor: React.FC<{ readonly inicio: number }> = ({ inicio }) => {
  const frame = useCurrentFrame();
  const posicion = 0.5 + 0.36 * Math.sin((frame - inicio) / 11) * tramo(frame, inicio, inicio + 25);
  return (
    <div style={{ marginTop: 90, width: ANCHO_MEDIDOR, ...entrada(frame, inicio) }}>
      <div style={{ position: "relative", height: 80 }}>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 37,
            height: 6,
            borderRadius: 3,
            backgroundColor: color.suave,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: posicion * ANCHO_MEDIDOR - 40,
            top: 0,
            width: 80,
            height: 80,
            borderRadius: "50%",
            backgroundColor: color.acento,
            color: color.hoja,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: mono,
            fontWeight: 500,
            fontSize: 46,
          }}
        >
          ?
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: 18,
          fontFamily: sans,
          fontSize: 48,
          color: color.gris,
        }}
      >
        <span>Fácil</span>
        <span>Difícil</span>
      </div>
    </div>
  );
};

// Escena 1: la pregunta que motiva el estudio.
export const Gancho: React.FC = () => (
  <Escena>
    <Fila gap={110} alinear="center">
      <div style={{ flex: 1 }}>
        <Titular tamano={132} ancho={880}>
          ¿Qué tan difícil es esta pregunta?
        </Titular>
        <Medidor inicio={50} />
      </div>
      <Aparecer inicio={18}>
        <Pregunta ancho={600} />
      </Aparecer>
    </Fila>
  </Escena>
);
