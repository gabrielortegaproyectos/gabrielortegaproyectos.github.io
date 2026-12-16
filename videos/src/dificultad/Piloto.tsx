import type React from "react";
import { Escena, Parte, Texto, Titular } from "../comun/piezas";

// Escena 2: el costo del piloto y la duda sobre los distractores.
export const Piloto: React.FC = () => (
  <Escena>
    <Parte nombre="Costo" duracion={295}>
      <Titular tamano={112}>Esa prueba piloto toma tiempo y cuesta dinero.</Titular>
      <Texto inicio={24} tamano={64}>
        Por eso se estudian modelos que estiman la dificultad leyendo el texto de la pregunta.
      </Texto>
    </Parte>
    <Parte nombre="Distractores" desde={295} duracion={225} ultima>
      <Titular tamano={92}>
        Los estudios anteriores no coinciden en si les sirve leer también los
        distractores, que son las alternativas incorrectas.
      </Titular>
    </Parte>
  </Escena>
);
