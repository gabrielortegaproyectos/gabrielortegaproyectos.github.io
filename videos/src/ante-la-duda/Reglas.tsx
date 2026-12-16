import type React from "react";
import { useCurrentFrame } from "remotion";
import { Burbuja } from "../Burbuja";
import { DURACION, suave, tramo } from "../comun/animar";
import {
  Aparecer,
  Detalle,
  Encabezado,
  Escena,
  Fila,
  Parte,
  Tarjeta,
  Titular,
} from "../comun/piezas";
import { Pregunta } from "../comun/Pregunta";
import { color } from "../theme";

const LETRAS = ["A", "B", "C", "D"] as const;
const ANCHO_BARRA = 104;
const SEPARACION = 36;

/** Cuántas veces queda la respuesta correcta en cada letra con una regla. Es un esquema. */
const Histograma: React.FC<{
  readonly alturas: readonly number[];
  readonly inicio: number;
}> = ({ alturas, inicio }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ marginTop: 36 }}>
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          gap: SEPARACION,
          height: 210,
          borderBottom: `3px solid ${color.exclusion}`,
        }}
      >
        {alturas.map((altura, i) => (
          <div
            key={LETRAS[i]}
            style={{
              width: ANCHO_BARRA,
              height:
                altura *
                tramo(frame, inicio + i * 3, inicio + i * 3 + DURACION.lenta, 0, 1, suave),
              backgroundColor: color.suave,
            }}
          />
        ))}
      </div>
      <div style={{ display: "flex", gap: SEPARACION, marginTop: 10 }}>
        {LETRAS.map((letra) => (
          <div
            key={letra}
            style={{ width: ANCHO_BARRA, display: "flex", justifyContent: "center" }}
          >
            <Burbuja letra={letra} tamano={84} />
          </div>
        ))}
      </div>
    </div>
  );
};

const Regla: React.FC<{
  readonly nombre: string;
  readonly texto: string;
  readonly alturas: readonly number[];
  readonly inicio: number;
}> = ({ nombre, texto, alturas, inicio }) => (
  <Tarjeta inicio={inicio}>
    <Encabezado tamano={68}>{nombre}</Encabezado>
    <Histograma alturas={alturas} inicio={inicio + DURACION.estandar} />
    <Detalle tamano={50} style={{ marginTop: 24 }}>
      {texto}
    </Detalle>
  </Tarjeta>
);

// Escena 2: quién ubica la respuesta correcta y las dos reglas habituales.
export const Reglas: React.FC = () => {
  return (
    <Escena>
      <Parte nombre="Quién decide" duracion={195}>
        <Fila gap={110} alinear="center">
          <Titular tamano={84} ancho={900} style={{ flex: 1 }}>
            Quien construye una prueba decide en qué letra queda cada respuesta
            correcta.
          </Titular>
          <Aparecer inicio={30}>
            <MarcaClave />
          </Aparecer>
        </Fila>
      </Parte>
      <Parte nombre="Dos reglas" desde={195} duracion={345} ultima>
        <Titular tamano={88}>Hay dos reglas habituales.</Titular>
        <Fila gap={60} style={{ marginTop: 50 }}>
          <Regla
            nombre="Balancear"
            texto="Cada letra es la correcta un número parecido de veces."
            alturas={[150, 150, 150, 150]}
            inicio={30}
          />
          <Regla
            nombre="Aleatorizar"
            texto="La posición se sortea."
            alturas={[105, 185, 85, 200]}
            inicio={90}
          />
        </Fila>
      </Parte>
    </Escena>
  );
};

/** Una pregunta esquemática en la que se marca la alternativa correcta. */
const MarcaClave: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Pregunta
      ancho={520}
      marcada={1}
      progresoMarca={tramo(frame, 60, 60 + DURACION.lenta, 0, 1, suave)}
    />
  );
};
