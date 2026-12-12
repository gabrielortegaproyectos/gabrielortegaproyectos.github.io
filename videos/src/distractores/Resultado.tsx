import type React from "react";
import { useCurrentFrame } from "remotion";
import { entrada } from "../comun/animar";
import { FilaBurbujas } from "../comun/FilaBurbujas";
import { Detalle, Encabezado, Escena, Fila, Parte, Rotulo, Texto, Titular } from "../comun/piezas";

const Posicion: React.FC<{
  readonly titulo: string;
  readonly detalle: string;
  readonly marcada: number;
  readonly suaves?: readonly number[];
  readonly inicio: number;
}> = ({ titulo, detalle, marcada, suaves = [], inicio }) => {
  const frame = useCurrentFrame();
  return (
    <Fila gap={60} alinear="center" style={entrada(frame, inicio)}>
      <Encabezado tamano={68} style={{ width: 480, flexShrink: 0 }}>
        {titulo}
      </Encabezado>
      <div>
        <FilaBurbujas
          tamano={110}
          gap={28}
          inicio={inicio}
          marcada={marcada}
          inicioMarca={inicio + 35}
          suaves={suaves}
          inicioSuave={inicio + 25}
        />
        <Detalle tamano={50} style={{ marginTop: 18 }}>
          {detalle}
        </Detalle>
      </div>
    </Fila>
  );
};

// Escena 4: dónde quedan los distractores más y menos tentadores.
export const Resultado: React.FC = () => (
  <Escena>
    <Parte nombre="Posiciones" duracion={260}>
      <Rotulo>Resultado</Rotulo>
      <div style={{ display: "flex", flexDirection: "column", gap: 70 }}>
        <Posicion
          titulo="El más tentador"
          detalle="Más a menudo al medio, sobre todo en la C."
          marcada={2}
          suaves={[1, 3]}
          inicio={10}
        />
        <Posicion
          titulo="El menos tentador"
          detalle="Más a menudo en la última, la E."
          marcada={4}
          inicio={120}
        />
      </div>
    </Parte>
    <Parte nombre="Estabilidad" desde={260} duracion={160} ultima>
      <Titular tamano={104}>El patrón casi no cambió entre disciplinas ni entre años.</Titular>
      <Texto inicio={60} tamano={62}>
        Y en pruebas de otros países apareció un sesgo parecido.
      </Texto>
    </Parte>
  </Escena>
);
