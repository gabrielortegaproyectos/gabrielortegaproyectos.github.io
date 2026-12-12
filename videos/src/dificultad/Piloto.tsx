import type React from "react";
import { Escena, Parte, Texto, Titular } from "../comun/piezas";
import { color } from "../theme";

// Escena 2: por qué conviene estimar la dificultad sin aplicar la pregunta.
export const Piloto: React.FC = () => (
  <Escena>
    <Parte nombre="Piloto" duracion={135}>
      <Titular tamano={116}>
        Para saberlo, se prueba antes con estudiantes en un piloto.
      </Titular>
      <Texto inicio={45} tamano={76} tinta={color.acento}>
        Eso toma tiempo y dinero.
      </Texto>
    </Parte>
    <Parte nombre="La idea" desde={135} duracion={150} ultima>
      <Titular tamano={116}>
        ¿Y si un modelo pudiera estimarla con solo leer el texto?
      </Titular>
      <Texto inicio={55} tamano={58}>
        Los estudios previos tenían resultados mixtos sobre si sirve agregarle
        los distractores, es decir, las alternativas incorrectas.
      </Texto>
    </Parte>
  </Escena>
);
