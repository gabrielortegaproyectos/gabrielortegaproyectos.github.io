import type React from "react";
import { random, useCurrentFrame } from "remotion";
import { Burbuja } from "../Burbuja";
import { entrada } from "../comun/animar";
import { FilaBurbujas } from "../comun/FilaBurbujas";
import {
  Encabezado,
  Escena,
  Fila,
  Parte,
  Rotulo,
  Tarjeta,
  Titular,
} from "../comun/piezas";
import { color } from "../theme";

const LETRAS = ["A", "B", "C", "D"] as const;

// Claves de tres pruebas de 4, 6 y 8 preguntas. Balanceadas: cada letra queda casi las mismas veces.
const BALANCEADAS = [
  [2, 0, 3, 1],
  [1, 3, 0, 2, 0, 3],
  [2, 0, 3, 1, 1, 3, 0, 2],
] as const;
// Aleatorizadas: la letra de cada clave se sortea.
const SORTEADAS = BALANCEADAS.map((prueba, p) =>
  prueba.map((_, fila) => Math.floor(random(`sorteo-${p}-${fila}`) * 4)),
);

/** Una prueba simulada: cada fila es una pregunta, con su respuesta correcta marcada. */
const PruebaSimulada: React.FC<{
  readonly claves: readonly number[];
  readonly inicio: number;
}> = ({ claves, inicio }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 6,
        padding: "18px 20px",
        borderTop: `3px solid ${color.exclusion}`,
        borderBottom: `3px solid ${color.exclusion}`,
        ...entrada(frame, inicio),
      }}
    >
      {claves.map((clave, fila) => (
        <div key={fila} style={{ display: "flex", gap: 8 }}>
          {LETRAS.map((letra, opcion) => (
            <Burbuja
              key={letra}
              letra={letra}
              tamano={36}
              marcada={opcion === clave ? 1 : 0}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

const Grupo: React.FC<{
  readonly nombre: string;
  readonly pruebas: readonly (readonly number[])[];
  readonly inicio: number;
}> = ({ nombre, pruebas, inicio }) => (
  <div>
    <Rotulo inicio={inicio}>{nombre}</Rotulo>
    <Fila gap={28} alinear="flex-start">
      {pruebas.map((claves, i) => (
        <PruebaSimulada key={claves.length} claves={claves} inicio={inicio + 4 + i * 4} />
      ))}
    </Fila>
  </div>
);

/** Lo que marca un estudiante simulado en cuatro preguntas que no sabe. */
const Estrategia: React.FC<{
  readonly texto: string;
  readonly marcas: readonly number[];
  readonly inicio: number;
}> = ({ texto, marcas, inicio }) => (
  <Tarjeta inicio={inicio}>
    <Encabezado tamano={64}>{texto}</Encabezado>
    <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 32 }}>
      {marcas.map((marca, fila) => (
        <FilaBurbujas
          key={fila}
          letras="ABCD"
          tamano={72}
          gap={20}
          inicio={inicio}
          marcada={marca}
          inicioMarca={inicio + 20 + fila * 4}
        />
      ))}
    </div>
  </Tarjeta>
);

// Escena 3: qué se simuló.
export const Simulacion: React.FC = () => (
  <Escena>
    <Parte nombre="Pruebas y estudiantes" duracion={265}>
      <Titular tamano={84}>
        Simulamos pruebas hechas con cada regla, de distinto largo, y estudiantes
        de distinto nivel.
      </Titular>
      <Fila gap={110} style={{ marginTop: 50 }}>
        <Grupo nombre="balancear" pruebas={BALANCEADAS} inicio={30} />
        <Grupo nombre="aleatorizar" pruebas={SORTEADAS} inicio={50} />
      </Fila>
    </Parte>
    <Parte nombre="Estrategias" desde={265} duracion={315} ultima>
      <Titular tamano={88}>
        Cuando no saben una respuesta, los estudiantes simulados
      </Titular>
      <Fila gap={60} style={{ marginTop: 50 }}>
        <Estrategia texto="marcan siempre la C" marcas={[2, 2, 2, 2]} inicio={34} />
        <Estrategia
          texto="o adivinan de forma balanceada."
          marcas={[1, 3, 0, 2]}
          inicio={90}
        />
      </Fila>
    </Parte>
  </Escena>
);
