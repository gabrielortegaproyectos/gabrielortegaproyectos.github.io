import type React from "react";
import { MiniHoja } from "../comun/MiniHoja";
import { Escena, Fila, Titular } from "../comun/piezas";

// Escena 1: para qué se usan estas pruebas.
export const Gancho: React.FC = () => (
  <Escena>
    <Fila gap={120} alinear="center">
      <Titular tamano={100} ancho={1000} style={{ flex: 1 }}>
        Las pruebas de selección múltiple se usan para tomar decisiones de altas consecuencias.
      </Titular>
      <MiniHoja filas={8} semilla="pistas" inicio={24} />
    </Fila>
  </Escena>
);
