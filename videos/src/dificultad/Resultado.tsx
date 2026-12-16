import type React from "react";
import { useCurrentFrame } from "remotion";
import { DURACION, entrada, suave, tramo } from "../comun/animar";
import { numeroChileno } from "../comun/formato";
import { Fila, Escena, Nota, Parte, Titular } from "../comun/piezas";
import { color, fuente } from "../theme";

const LARGO = 700;

// El recuadro rosado es la escala completa (R² = 1); el grafito, lo que explica el modelo.
const BarraR2: React.FC<{
  readonly etiqueta: string;
  readonly valor: number;
  readonly inicio: number;
}> = ({ etiqueta, valor, inicio }) => {
  const frame = useCurrentFrame();
  const progreso = tramo(frame, inicio + 6, inicio + 6 + DURACION.lenta, 0, 1, suave);
  return (
    <Fila gap={36} alinear="center" style={entrada(frame, inicio)}>
      <div style={{ width: 420, fontSize: 50, color: color.tinta }}>{etiqueta}</div>
      <div
        style={{
          width: LARGO,
          height: 52,
          boxSizing: "border-box",
          border: `3px solid ${color.exclusion}`,
        }}
      >
        <div
          style={{
            width: (LARGO - 6) * valor * progreso,
            height: "100%",
            backgroundColor: color.grafito,
          }}
        />
      </div>
      <div
        style={{
          fontFamily: fuente,
          fontWeight: 700,
          fontSize: 52,
          color: color.tinta,
          whiteSpace: "nowrap",
          ...entrada(frame, inicio + 20),
        }}
      >
        R² = {numeroChileno(valor, 2)}
      </div>
    </Fila>
  );
};

const Prediccion: React.FC = () => (
  <>
    <Titular tamano={80}>
      Con los distractores como piezas separadas, el modelo estimó la dificultad
      mejor que uno que lee solo el enunciado y la respuesta correcta:
    </Titular>
    <div style={{ display: "flex", flexDirection: "column", gap: 30, marginTop: 64 }}>
      <BarraR2 etiqueta="Ciencias Naturales" valor={0.83} inicio={24} />
      <BarraR2 etiqueta="Ciencias Sociales" valor={0.71} inicio={30} />
    </div>
  </>
);

// Parámetros de cada versión del modelo, en bloques.
const Bloques: React.FC<{
  readonly cantidad: number;
  readonly etiqueta: string;
  readonly inicio: number;
  readonly resaltado?: boolean;
}> = ({ cantidad, etiqueta, inicio, resaltado = false }) => {
  const frame = useCurrentFrame();
  return (
    <div style={entrada(frame, inicio)}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${cantidad / 2}, 56px)`,
          gap: 12,
        }}
      >
        {Array.from({ length: cantidad }, (_, i) => (
          <div
            key={i}
            style={{
              width: 56,
              height: 56,
              backgroundColor: resaltado ? color.grafito : color.suave,
            }}
          />
        ))}
      </div>
      <div style={{ fontWeight: 700, fontSize: 48, color: color.tinta, marginTop: 24 }}>
        {etiqueta}
      </div>
    </div>
  );
};

const Eficiencia: React.FC = () => (
  <>
    <Titular tamano={84}>
      La versión que ignora el orden logró casi la misma precisión con cerca de
      la mitad de los parámetros.
    </Titular>
    <Fila gap={140} alinear="flex-end" style={{ marginTop: 64 }}>
      <Bloques cantidad={12} etiqueta="Conserva su orden" inicio={24} />
      <Bloques cantidad={6} etiqueta="Ignora el orden" inicio={30} resaltado />
    </Fila>
    <Nota inicio={24} />
  </>
);

// Escena 5: cuánto explica el modelo y con cuántos parámetros.
export const Resultado: React.FC = () => (
  <Escena>
    <Parte nombre="Predicción" duracion={390}>
      <Prediccion />
    </Parte>
    <Parte nombre="Qué mide R²" desde={390} duracion={225}>
      <Titular tamano={92}>
        R² mide qué parte de las diferencias de dificultad entre preguntas explica
        el modelo; 1&nbsp;sería explicarlas todas.
      </Titular>
    </Parte>
    <Parte nombre="Eficiencia" desde={615} duracion={375} ultima>
      <Eficiencia />
    </Parte>
  </Escena>
);
