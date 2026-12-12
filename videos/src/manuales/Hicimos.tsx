import type React from "react";
import { useCurrentFrame } from "remotion";
import { Burbuja } from "../Burbuja";
import { entrada, rebote, tramo } from "../comun/animar";
import { Detalle, Encabezado, Escena, Fila, Rotulo } from "../comun/piezas";

const Paso: React.FC<{
  readonly numero: string;
  readonly titulo: string;
  readonly detalle?: string;
  readonly inicio: number;
}> = ({ numero, titulo, detalle, inicio }) => {
  const frame = useCurrentFrame();
  return (
    <Fila gap={44} alinear="flex-start" style={entrada(frame, inicio)}>
      <Burbuja
        letra={numero}
        tamano={96}
        marcada={tramo(frame, inicio + 12, inicio + 28, 0, 1, rebote)}
        style={{ flexShrink: 0 }}
      />
      <div style={{ paddingTop: 4 }}>
        <Encabezado tamano={76}>{titulo}</Encabezado>
        {detalle ? (
          <Detalle tamano={50} style={{ marginTop: 12 }}>
            {detalle}
          </Detalle>
        ) : null}
      </div>
    </Fila>
  );
};

// Escena 3: los tres pasos de la revisión.
export const Hicimos: React.FC = () => (
  <Escena>
    <Rotulo>Qué hicimos</Rotulo>
    <div style={{ display: "flex", flexDirection: "column", gap: 46 }}>
      <Paso numero="1" titulo="Revisamos sistemáticamente sus directrices." inicio={10} />
      <Paso
        numero="2"
        titulo="Identificamos las de consenso"
        detalle="y las de las guías con mejor fundamento teórico."
        inicio={100}
      />
      <Paso
        numero="3"
        titulo="Las contrastamos con la evidencia"
        detalle="sobre cómo influye la posición en las respuestas y dónde quedan las respuestas correctas en pruebas reales."
        inicio={190}
      />
    </div>
  </Escena>
);
