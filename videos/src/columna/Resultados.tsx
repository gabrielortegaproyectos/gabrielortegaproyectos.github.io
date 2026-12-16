import type React from "react";
import { useCurrentFrame } from "remotion";
import { DURACION, entrada, tramo } from "../comun/animar";
import { Escena, Fila, Parte, Tarjeta, Titular } from "../comun/piezas";
import { color } from "../theme";
import { Disposicion, type TipoDisposicion } from "./Disposicion";
import { DISPOSICIONES } from "./Experimento";

const Aciertos: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <Titular tamano={100}>
        Los aciertos fueron casi iguales en las cuatro disposiciones.
      </Titular>
      <Fila gap={34} alinear="center" style={{ marginTop: 64 }}>
        {DISPOSICIONES.map(({ tipo }, i) => (
          <Fila key={tipo} gap={34} alinear="center" style={entrada(frame, 22 + i * 3)}>
            {i > 0 ? (
              <span style={{ fontWeight: 700, fontSize: 96, color: color.gris }}>≈</span>
            ) : null}
            <Disposicion tipo={tipo} alto={260} />
          </Fila>
        ))}
      </Fila>
    </>
  );
};

// Solo la vertical con salto de página se destaca; las demás se atenúan.
const Tiempo: React.FC = () => {
  const frame = useCurrentFrame();
  const foco = tramo(frame, 40, 40 + DURACION.estandar);
  return (
    <>
      <Titular tamano={100}>
        Solo la vertical con salto de página alargó los tiempos de respuesta.
      </Titular>
      <Fila gap={110} alinear="center" style={{ marginTop: 56 }}>
        {DISPOSICIONES.map(({ tipo }, i) => {
          const lenta = tipo === "salto";
          return (
            <div
              key={tipo}
              style={{
                ...entrada(frame, 22 + i * 3),
                opacity: lenta ? 1 : 1 - 0.65 * foco,
              }}
            >
              <Disposicion tipo={tipo} alto={260} tinte={lenta ? foco : 0} />
            </div>
          );
        })}
      </Fila>
    </>
  );
};

const OPINIONES: readonly { tipo: TipoDisposicion; texto: string }[] = [
  {
    tipo: "vertical",
    texto: "La mayoría prefirió la vertical porque es la más habitual,",
  },
  { tipo: "salto", texto: "no le gustó el salto de página" },
  {
    tipo: "z",
    texto: "y dijo que la cuadrícula ayuda a comparar las alternativas.",
  },
];

const Opiniones: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
    {OPINIONES.map(({ tipo, texto }, i) => (
      <Tarjeta
        key={tipo}
        inicio={i * 4}
        estado={i === 2 ? "resaltada" : "normal"}
        style={{
          flex: "none",
          display: "flex",
          alignItems: "center",
          gap: 48,
          padding: "22px 36px",
        }}
      >
        <Disposicion tipo={tipo} alto={170} />
        <div style={{ fontSize: 58, lineHeight: 1.2, color: color.tinta, textWrap: "balance" }}>
          {texto}
        </div>
      </Tarjeta>
    ))}
  </div>
);

// Escena 4: aciertos, tiempos y opiniones.
export const Resultados: React.FC = () => (
  <Escena>
    <Parte nombre="Aciertos" duracion={150}>
      <Aciertos />
    </Parte>
    <Parte nombre="Tiempo" desde={150} duracion={175}>
      <Tiempo />
    </Parte>
    <Parte nombre="Opiniones" desde={325} duracion={310} ultima>
      <Opiniones />
    </Parte>
  </Escena>
);
