import type React from "react";
import { Escena, Parte, Titular } from "../comun/piezas";

// Escena 2: hay reglas, pero no se sabía si se siguen.
export const Contexto: React.FC = () => (
  <Escena>
    <Parte nombre="Reglas" duracion={160}>
      <Titular tamano={96}>
        Hay reglas para que la posición de las alternativas no influya en los resultados.
      </Titular>
    </Parte>
    <Parte nombre="Práctica" desde={160} duracion={150} ultima>
      <Titular tamano={96}>
        No estaba claro si esas reglas se siguen en la práctica.
      </Titular>
    </Parte>
  </Escena>
);
