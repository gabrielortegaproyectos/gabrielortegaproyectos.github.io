import type React from "react";
import { FilaBurbujas } from "../comun/FilaBurbujas";
import { Escena, Titular } from "../comun/piezas";

// Escena 1: el sesgo al medio.
export const Gancho: React.FC = () => (
  <Escena>
    <Titular tamano={100}>
      En las pruebas de selección múltiple, las respuestas se cargan hacia las alternativas del medio.
    </Titular>
    <FilaBurbujas
      tamano={140}
      gap={40}
      inicio={30}
      suaves={[1, 2, 3]}
      inicioSuave={80}
      style={{ marginTop: 80 }}
    />
  </Escena>
);
