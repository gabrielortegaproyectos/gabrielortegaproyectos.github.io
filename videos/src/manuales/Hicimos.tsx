import type React from "react";
import { useCurrentFrame } from "remotion";
import { Burbuja } from "../Burbuja";
import { entrada } from "../comun/animar";
import { Detalle, Encabezado, Escena, Fila } from "../comun/piezas";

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
        style={{ flexShrink: 0 }}
      />
      <div style={{ paddingTop: 4 }}>
        <Encabezado tamano={68}>{titulo}</Encabezado>
        {detalle ? (
          <Detalle tamano={48} style={{ marginTop: 12 }}>
            {detalle}
          </Detalle>
        ) : null}
      </div>
    </Fila>
  );
};

// Escena 3: cómo se hizo la revisión, en el orden en que se hizo.
export const Hicimos: React.FC = () => (
  <Escena>
    <div style={{ display: "flex", flexDirection: "column", gap: 46 }}>
      <Paso numero="1" titulo="Revisamos sistemáticamente esas indicaciones." inicio={10} />
      <Paso
        numero="2"
        titulo="Buscamos las que comparten muchos manuales"
        detalle="y las de las guías con mejor fundamento teórico."
        inicio={110}
      />
      <Paso
        numero="3"
        titulo="Después las comparamos con los estudios"
        detalle="sobre cómo influye la posición en las respuestas, y con datos de dónde quedan las respuestas correctas en pruebas reales."
        inicio={230}
      />
    </div>
  </Escena>
);
