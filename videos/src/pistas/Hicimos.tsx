import type React from "react";
import { FilaBurbujas } from "../comun/FilaBurbujas";
import { Detalle, Encabezado, Escena, Fila, Tarjeta, Titular } from "../comun/piezas";

// Escena 3: la revisión sistemática y qué se distinguió en cada estudio.
export const Hicimos: React.FC = () => (
  <Escena>
    <Titular tamano={84}>
      Revisamos sistemáticamente los estudios que analizaron cómo se ubican las alternativas en
      pruebas reales.
    </Titular>
    <Fila gap={50} style={{ marginTop: 56 }}>
      <Tarjeta inicio={150}>
        <Encabezado>Quién hizo la prueba</Encabezado>
        <Detalle>Distinguimos las pruebas estandarizadas de las hechas por docentes.</Detalle>
      </Tarjeta>
      <Tarjeta inicio={200}>
        <Encabezado>Número de alternativas</Encabezado>
        <div style={{ display: "flex", flexDirection: "column", gap: 4, marginTop: 24 }}>
          <FilaBurbujas letras="ABC" tamano={56} gap={12} inicio={215} />
          <FilaBurbujas letras="ABCD" tamano={56} gap={12} inicio={222} />
          <FilaBurbujas letras="ABCDE" tamano={56} gap={12} inicio={229} />
        </div>
      </Tarjeta>
    </Fila>
  </Escena>
);
