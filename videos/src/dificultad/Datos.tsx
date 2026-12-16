import type React from "react";
import { numeroChileno } from "../comun/formato";
import { Escena, Texto, Titular } from "../comun/piezas";
import { color } from "../theme";

// Escena 4: con qué preguntas se entrenó y evaluó el modelo.
export const Datos: React.FC = () => (
  <Escena>
    <Titular tamano={120} ancho={1500}>
      Usamos{" "}
      <span style={{ backgroundColor: color.exclusionClara, padding: "0 0.12em" }}>
        {numeroChileno(4114)}
      </span>{" "}
      preguntas de pruebas chilenas
    </Titular>
    <Texto inicio={24} tamano={64} ancho={1300}>
      de Ciencias Naturales y Ciencias Sociales, aplicadas entre 2016 y 2020.
    </Texto>
  </Escena>
);
