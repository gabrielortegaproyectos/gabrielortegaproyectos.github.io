import type React from "react";
import { useCurrentFrame } from "remotion";
import { entrada, rebote, suave, tramo } from "../comun/animar";
import { numeroChileno } from "../comun/formato";
import { Escena, Fila, Nota, Parte, Rotulo, Texto, Titular } from "../comun/piezas";
import { color, mono, sans } from "../theme";

const LARGO = 700;

const BarraR2: React.FC<{ readonly etiqueta: string; readonly valor: number; readonly inicio: number }> = ({
  etiqueta,
  valor,
  inicio,
}) => {
  const frame = useCurrentFrame();
  const progreso = tramo(frame, inicio + 10, inicio + 55, 0, 1, suave);
  return (
    <Fila gap={36} alinear="center" style={entrada(frame, inicio)}>
      <div style={{ width: 460, fontFamily: sans, fontSize: 52, color: color.tinta }}>{etiqueta}</div>
      <div style={{ width: LARGO, height: 40, borderRadius: 20, backgroundColor: color.linea }}>
        <div
          style={{
            width: LARGO * valor * progreso,
            height: 40,
            borderRadius: 20,
            backgroundColor: color.acento,
          }}
        />
      </div>
      <div style={{ fontFamily: mono, fontWeight: 500, fontSize: 52, color: color.tinta, whiteSpace: "nowrap" }}>
        R² = {numeroChileno(valor * progreso, 2)}
      </div>
    </Fila>
  );
};

const Prediccion: React.FC = () => (
  <>
    <Rotulo>Resultado</Rotulo>
    <Titular tamano={92}>
      Con los distractores como piezas separadas, el modelo predijo mejor
    </Titular>
    <Texto inicio={30} tamano={54}>
      que uno que solo lee el enunciado y la respuesta correcta.
    </Texto>
    <div style={{ display: "flex", flexDirection: "column", gap: 34, marginTop: 56 }}>
      <BarraR2 etiqueta="Ciencias Naturales" valor={0.83} inicio={70} />
      <BarraR2 etiqueta="Ciencias Sociales" valor={0.71} inicio={95} />
    </div>
    <Texto inicio={170} tamano={46}>
      R² indica qué parte de las diferencias de dificultad entre preguntas explica
      el modelo; 1 sería explicarlas todas.
    </Texto>
  </>
);

const Bloques: React.FC<{
  readonly cantidad: number;
  readonly etiqueta: string;
  readonly inicio: number;
  readonly resaltado?: boolean;
}> = ({ cantidad, etiqueta, inicio, resaltado = false }) => {
  const frame = useCurrentFrame();
  return (
    <div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${cantidad / 2}, 64px)`,
          gap: 14,
        }}
      >
        {Array.from({ length: cantidad }, (_, i) => (
          <div
            key={i}
            style={{
              width: 64,
              height: 64,
              borderRadius: 12,
              backgroundColor: resaltado ? color.acento : color.suave,
              scale: tramo(frame, inicio + i * 3, inicio + i * 3 + 14, 0, 1, rebote),
            }}
          />
        ))}
      </div>
      <div
        style={{
          fontFamily: sans,
          fontSize: 52,
          color: color.tinta,
          marginTop: 26,
          ...entrada(frame, inicio),
        }}
      >
        {etiqueta}
      </div>
    </div>
  );
};

const Eficiencia: React.FC = () => (
  <>
    <Titular tamano={100}>Sin tener en cuenta el orden, casi la misma precisión</Titular>
    <Texto inicio={30} tamano={70} tinta={color.acento}>
      con cerca de la mitad de los parámetros.
    </Texto>
    <Fila gap={140} alinear="flex-end" style={{ marginTop: 64 }}>
      <Bloques cantidad={12} etiqueta="Con orden" inicio={60} />
      <Bloques cantidad={6} etiqueta="Sin orden" inicio={95} resaltado />
    </Fila>
    <Nota inicio={60} />
  </>
);

// Escena 5: cuánto mejoró la predicción y a qué costo.
export const Resultado: React.FC = () => (
  <Escena>
    <Parte nombre="Predicción" duracion={270}>
      <Prediccion />
    </Parte>
    <Parte nombre="Eficiencia" desde={270} duracion={180} ultima>
      <Eficiencia />
    </Parte>
  </Escena>
);
