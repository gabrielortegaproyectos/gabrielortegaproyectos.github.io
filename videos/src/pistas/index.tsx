import type React from "react";
import { PorQueImporta } from "../comun/PorQueImporta";
import { Referencia } from "../comun/Referencia";
import { definirVideo } from "../comun/Video";
import { Contexto } from "./Contexto";
import { Gancho } from "./Gancho";
import { Orden, Sesgo } from "./Hallazgos";
import { Hicimos } from "./Hicimos";

const Importa: React.FC = () => (
  <PorQueImporta
    tamano={112}
    primera="Un sesgo en la posición puede dar pistas para acertar."
    segunda="El artículo sugiere cómo ordenar mejor las alternativas."
  />
);

const Cierre: React.FC = () => (
  <Referencia
    titulo="Does the Response Options Placement Provide Clues to the Correct Answers in Multiple-choice Tests? A Systematic Review"
    cita="Lions, Monsalve, Dartnell, Blanco, Ortega y Lemarié (2022) · Applied Measurement in Education"
    enlace="doi.org/10.1080/08957347.2022.2067539"
  />
);

// ¿La posición de las alternativas da pistas sobre la respuesta?
export const pistas = definirVideo("LaPosicionDaPistas", "Pistas", [
  { id: "Gancho", nombre: "Gancho", duracion: 200, Componente: Gancho },
  { id: "Contexto", nombre: "Contexto", duracion: 300, Componente: Contexto },
  { id: "Hicimos", nombre: "Qué hicimos", duracion: 330, Componente: Hicimos },
  { id: "Sesgo", nombre: "Hallazgo 1", duracion: 300, Componente: Sesgo },
  { id: "Orden", nombre: "Hallazgo 2", duracion: 330, Componente: Orden },
  { id: "Importa", nombre: "Por qué importa", duracion: 270, Componente: Importa },
  { id: "Cierre", nombre: "Cierre", duracion: 240, Componente: Cierre },
]);
