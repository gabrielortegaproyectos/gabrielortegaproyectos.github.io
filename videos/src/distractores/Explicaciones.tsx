import type React from "react";
import { FilaBurbujas } from "../comun/FilaBurbujas";
import { Escena, Parte, Rotulo, Texto, Titular } from "../comun/piezas";

// Escena 2: la explicación habitual y la hipótesis del artículo.
export const Explicaciones: React.FC = () => (
  <Escena>
    <Parte nombre="Explicación habitual" duracion={160}>
      <Rotulo>La explicación habitual</Rotulo>
      <Titular tamano={100}>
        Quienes construyen las pruebas pondrían la respuesta correcta en las alternativas del medio.
      </Titular>
      <FilaBurbujas tamano={120} gap={34} inicio={30} marcada={2} inicioMarca={60} style={{ marginTop: 60 }} />
    </Parte>
    <Parte nombre="Hipótesis" desde={160} duracion={170} ultima>
      <Rotulo>Nuestra hipótesis</Rotulo>
      <Titular tamano={100}>
        También podría deberse a que los distractores más tentadores están al medio.
      </Titular>
      <Texto inicio={60} tamano={54}>
        Distractor: una alternativa incorrecta. Tentador: muchas personas lo eligen.
      </Texto>
    </Parte>
  </Escena>
);
