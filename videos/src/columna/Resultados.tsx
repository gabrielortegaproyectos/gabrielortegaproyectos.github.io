import type React from "react";
import { useCurrentFrame } from "remotion";
import { entrada, tramo } from "../comun/animar";
import { Escena, Fila, Parte, Rotulo, Tarjeta, Titular } from "../comun/piezas";
import { color, mono, sans, serif } from "../theme";
import { Disposicion } from "./Disposicion";
import { DISPOSICIONES } from "./Experimento";

const Reloj: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <svg viewBox="0 0 100 100" width={96} height={96}>
      <circle cx={50} cy={50} r={42} fill={color.hoja} stroke={color.acento} strokeWidth={7} />
      <line x1={50} y1={50} x2={50} y2={26} stroke={color.tinta} strokeWidth={6} strokeLinecap="round" />
      <line
        x1={50}
        y1={50}
        x2={50}
        y2={16}
        stroke={color.acento}
        strokeWidth={5}
        strokeLinecap="round"
        style={{ transformOrigin: "50px 50px", rotate: `${frame * 9}deg` }}
      />
    </svg>
  );
};

const Aciertos: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <Rotulo>Resultados</Rotulo>
      <Titular tamano={108}>Aciertos: casi iguales en las cuatro disposiciones.</Titular>
      <Fila gap={34} alinear="center" style={{ marginTop: 64 }}>
        {DISPOSICIONES.map(({ tipo }, i) => (
          <Fila key={tipo} gap={34} alinear="center" style={entrada(frame, 30 + i * 12)}>
            {i > 0 ? (
              <span style={{ fontFamily: serif, fontSize: 110, color: color.gris }}>≈</span>
            ) : null}
            <Disposicion tipo={tipo} alto={260} />
          </Fila>
        ))}
      </Fila>
    </>
  );
};

const Tiempo: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <Titular tamano={104}>Tiempo: solo la vertical con salto de página fue más lenta.</Titular>
      <Fila gap={110} alinear="flex-start" style={{ marginTop: 56 }}>
        {DISPOSICIONES.map(({ tipo }, i) => {
          const lenta = tipo === "salto";
          return (
            <div
              key={tipo}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 24,
                ...entrada(frame, 20 + i * 8),
                opacity: tramo(frame, 20 + i * 8, 38 + i * 8) * (lenta ? 1 : tramo(frame, 60, 80, 1, 0.35)),
              }}
            >
              <Disposicion tipo={tipo} alto={260} resaltada={lenta} />
              {lenta ? (
                <Fila gap={20} alinear="center" style={{ opacity: tramo(frame, 70, 85) }}>
                  <Reloj />
                  <span style={{ fontFamily: mono, fontWeight: 500, fontSize: 44, color: color.acento }}>más lenta</span>
                </Fila>
              ) : null}
            </div>
          );
        })}
      </Fila>
    </>
  );
};

const OPINIONES = [
  "La mayoría prefirió la vertical, que les parece más habitual.",
  "El salto de página no les gustó.",
  "La cuadrícula les ayuda a explorar y comparar las alternativas.",
] as const;

const Opiniones: React.FC = () => (
  <>
    <Rotulo>Lo que dijeron</Rotulo>
    <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
      {OPINIONES.map((texto, i) => (
        <Tarjeta
          key={texto}
          inicio={10 + i * 40}
          estado={i === 2 ? "resaltada" : "normal"}
          style={{ flex: "none", padding: "30px 44px", fontFamily: sans, fontSize: 60, lineHeight: 1.2, color: color.tinta }}
        >
          {texto}
        </Tarjeta>
      ))}
    </div>
  </>
);

// Escena 4: qué cambió y qué no.
export const Resultados: React.FC = () => (
  <Escena>
    <Parte nombre="Aciertos" duracion={150}>
      <Aciertos />
    </Parte>
    <Parte nombre="Tiempo" desde={150} duracion={150}>
      <Tiempo />
    </Parte>
    <Parte nombre="Opiniones" desde={300} duracion={180} ultima>
      <Opiniones />
    </Parte>
  </Escena>
);
