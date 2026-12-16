import type React from "react";
import { Aparecer, Escena, Fila, Texto, Titular } from "../comun/piezas";
import { Pregunta } from "../comun/Pregunta";

// Escena 2: la regla de los manuales y de dónde sale su evidencia.
export const Regla: React.FC = () => (
  <Escena>
    <Fila gap={110} alinear="center">
      <div style={{ flex: 1 }}>
        <Titular tamano={96} ancho={1000}>
          Muchos manuales piden ponerlas en columna.
        </Titular>
        <Texto inicio={36} tamano={56} ancho={1000}>
          La evidencia que respalda esa regla es escasa y viene solo de preguntas
          con alternativas de texto.
        </Texto>
      </div>
      <Aparecer inicio={20}>
        <Pregunta ancho={440} />
      </Aparecer>
    </Fila>
  </Escena>
);
