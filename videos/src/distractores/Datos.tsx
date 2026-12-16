import type React from "react";
import { useCurrentFrame } from "remotion";
import { entrada, suave, tramo } from "../comun/animar";
import { Cifra, Escena, Fila, Nota, Parte, Titular } from "../comun/piezas";
import { color } from "../theme";

const ATRACTIVO = [1, 0.62, 0.36, 0.12] as const;
const PUESTO = ["Primera", "Segunda", "Tercera", "Cuarta"] as const;
const LARGO = 900;

// Las cuatro alternativas incorrectas de una pregunta, de la más a la menos elegida; no son datos.
const Ranking: React.FC<{ readonly inicio: number }> = ({ inicio }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24, marginTop: 56 }}>
      {ATRACTIVO.map((valor, i) => {
        const primero = i === 0;
        const ultimo = i === ATRACTIVO.length - 1;
        return (
          <Fila key={valor} gap={30} alinear="center" style={entrada(frame, inicio + i * 10)}>
            <div style={{ width: 260, fontSize: 46, color: color.gris }}>{PUESTO[i]}</div>
            <div
              style={{
                width: LARGO * valor * tramo(frame, inicio + 10 + i * 10, inicio + 45 + i * 10, 0, 1, suave),
                height: 56,
                backgroundColor: primero ? color.grafito : color.suave,
              }}
            />
            {primero || ultimo ? (
              <span
                style={{
                  fontWeight: 700,
                  fontSize: 44,
                  color: primero ? color.tinta : color.gris,
                  opacity: tramo(frame, inicio + 60, inicio + 75),
                }}
              >
                {primero ? "la más elegida" : "la menos elegida"}
              </span>
            ) : null}
          </Fila>
        );
      })}
    </div>
  );
};

// Escena 3: el examen y cómo se ordenaron las alternativas incorrectas.
export const Datos: React.FC = () => (
  <Escena>
    <Parte nombre="Examen" duracion={190}>
      <Titular tamano={88}>
        Usamos un examen nacional chileno de admisión a la educación superior, en varias disciplinas.
      </Titular>
      <Fila gap={32} style={{ marginTop: 50 }}>
        <Cifra numero="110" etiqueta="pruebas" inicio={40} />
        <Cifra numero="80" etiqueta="preguntas en cada una" inicio={60} />
        <Cifra numero="5" etiqueta="alternativas por pregunta" inicio={80} />
        <Cifra numero="5" etiqueta="años seguidos" inicio={100} />
      </Fila>
    </Parte>
    <Parte nombre="Clasificación" desde={190} duracion={170} ultima>
      <Titular tamano={88}>
        En cada pregunta ordenamos las alternativas incorrectas según cuántas personas las marcaron.
      </Titular>
      <Ranking inicio={40} />
      <Nota inicio={40} />
    </Parte>
  </Escena>
);
