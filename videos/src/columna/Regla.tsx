import type React from "react";
import { Escena, Parte, Texto, Titular } from "../comun/piezas";

// Escena 2: la regla habitual y su evidencia.
export const Regla: React.FC = () => (
  <Escena>
    <Parte nombre="La regla" duracion={150}>
      <Titular tamano={120}>Una regla frecuente: poner las alternativas en vertical.</Titular>
      <Texto inicio={50} tamano={64}>
        Pero la evidencia que la respalda es escasa, y solo se ha obtenido con
        alternativas de texto.
      </Texto>
    </Parte>
    <Parte nombre="La pregunta" desde={150} duracion={150} ultima>
      <Titular tamano={120}>¿Qué pasa cuando las alternativas son gráficos o imágenes?</Titular>
    </Parte>
  </Escena>
);
