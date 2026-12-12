import type React from "react";
import { useCurrentFrame } from "remotion";
import { entrada, suave, tramo } from "../comun/animar";
import { Cifra, Escena, Fila, Nota, Parte, Rotulo, Titular } from "../comun/piezas";
import { color, mono, sans } from "../theme";

const ATRACTIVO = [1, 0.62, 0.36, 0.12] as const;
const LARGO = 900;

// Cuatro distractores de una pregunta, del más al menos elegido; no corresponde a datos.
const Ranking: React.FC<{ readonly inicio: number }> = ({ inicio }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24, marginTop: 56 }}>
      {ATRACTIVO.map((valor, i) => {
        const primero = i === 0;
        const ultimo = i === ATRACTIVO.length - 1;
        return (
          <Fila key={valor} gap={30} alinear="center" style={entrada(frame, inicio + i * 10)}>
            <div style={{ width: 290, fontFamily: sans, fontSize: 46, color: color.gris }}>
              Distractor {i + 1}
            </div>
            <div
              style={{
                width: LARGO * valor * tramo(frame, inicio + 10 + i * 10, inicio + 45 + i * 10, 0, 1, suave),
                height: 56,
                borderRadius: 14,
                backgroundColor: primero ? color.acento : color.suave,
              }}
            />
            {primero || ultimo ? (
              <span
                style={{
                  fontFamily: mono,
                  fontWeight: 500,
                  fontSize: 40,
                  color: primero ? color.acento : color.gris,
                  opacity: tramo(frame, inicio + 60, inicio + 75),
                }}
              >
                {primero ? "más tentador" : "menos tentador"}
              </span>
            ) : null}
          </Fila>
        );
      })}
    </div>
  );
};

// Escena 3: los datos y la clasificación de los distractores.
export const Datos: React.FC = () => (
  <Escena>
    <Parte nombre="Examen" duracion={190}>
      <Rotulo>Qué hicimos</Rotulo>
      <Titular tamano={92}>
        Usamos un examen nacional chileno de admisión a la educación superior.
      </Titular>
      <Fila gap={32} style={{ marginTop: 50 }}>
        <Cifra numero="110" etiqueta="pruebas" inicio={40} />
        <Cifra numero="80" etiqueta="preguntas en cada una" inicio={60} />
        <Cifra numero="5" etiqueta="alternativas por pregunta" inicio={80} />
        <Cifra numero="5" etiqueta="años seguidos" inicio={100} />
      </Fila>
    </Parte>
    <Parte nombre="Clasificación" desde={190} duracion={170} ultima>
      <Titular tamano={96}>
        Clasificamos cada distractor según cuántas personas lo eligieron.
      </Titular>
      <Ranking inicio={40} />
      <Nota inicio={40} />
    </Parte>
  </Escena>
);
