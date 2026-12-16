import type React from "react";
import { FilaBurbujas } from "../comun/FilaBurbujas";
import { Escena, Texto, Titular } from "../comun/piezas";

// Escena 1: el consejo conocido.
export const Gancho: React.FC = () => (
  <Escena>
    <Titular tamano={150}>
      «Ante la duda,
      <br />
      marca la C»
    </Titular>
    <Texto inicio={24} tamano={64}>
      es un consejo conocido para las pruebas de selección múltiple.
    </Texto>
    <FilaBurbujas
      letras="ABCD"
      tamano={140}
      gap={40}
      inicio={54}
      marcada={2}
      inicioMarca={84}
      style={{ marginTop: 72 }}
    />
  </Escena>
);
