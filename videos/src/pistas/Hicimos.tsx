import type React from "react";
import { FilaBurbujas } from "../comun/FilaBurbujas";
import { Detalle, Encabezado, Escena, Fila, Rotulo, Tarjeta, Texto, Titular } from "../comun/piezas";

// Escena 3: la revisión sistemática.
export const Hicimos: React.FC = () => (
  <Escena>
    <Rotulo>Qué hicimos</Rotulo>
    <Titular tamano={100}>
      Revisamos sistemáticamente los estudios que analizaron si las pruebas siguen esas reglas.
    </Titular>
    <Texto inicio={50} tamano={54}>
      Consideramos, entre otras cosas:
    </Texto>
    <Fila gap={50} style={{ marginTop: 36 }}>
      <Tarjeta inicio={80}>
        <Encabezado>Su origen</Encabezado>
        <Detalle>Pruebas estandarizadas o hechas por docentes.</Detalle>
      </Tarjeta>
      <Tarjeta inicio={120}>
        <Encabezado>Su número de alternativas</Encabezado>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 30 }}>
          <FilaBurbujas letras="ABC" tamano={46} gap={14} inicio={140} />
          <FilaBurbujas letras="ABCD" tamano={46} gap={14} inicio={150} />
          <FilaBurbujas letras="ABCDE" tamano={46} gap={14} inicio={160} />
        </div>
      </Tarjeta>
    </Fila>
  </Escena>
);
