import type React from "react";
import { Escena, Parte, Texto, Titular } from "../comun/piezas";
import { color } from "../theme";

// Escena 2: por qué importa cómo se ordenan las alternativas.
export const Contexto: React.FC = () => (
  <Escena>
    <Parte nombre="Decisiones" duracion={135}>
      <Titular tamano={118}>
        Las pruebas de selección múltiple se usan para tomar decisiones importantes.
      </Titular>
    </Parte>
    <Parte nombre="Reglas" desde={135} duracion={165} ultima>
      <Titular tamano={108}>
        Hay reglas para que la posición de las alternativas no influya en los resultados.
      </Titular>
      <Texto inicio={60} tamano={76} tinta={color.acento}>
        Pero ¿cómo se ordenan en la práctica?
      </Texto>
    </Parte>
  </Escena>
);
