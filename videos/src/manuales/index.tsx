import type React from "react";
import { PorQueImporta } from "../comun/PorQueImporta";
import { Referencia } from "../comun/Referencia";
import { definirVideo } from "../comun/Video";
import { Gancho } from "./Gancho";
import { Guias } from "./Guias";
import { Hicimos } from "./Hicimos";
import { Resultado } from "./Resultado";

const Importa: React.FC = () => (
  <PorQueImporta
    tamano={128}
    primera="Una pregunta debe medir lo aprendido,"
    segunda="no la astucia ni la suerte."
    nota="Con estas recomendaciones, quienes construyen pruebas pueden revisar cómo ubican las alternativas."
  />
);

const Cierre: React.FC = () => (
  <Referencia
    titulo="Item-Writing Guidelines on Response Option Placement: A Systematic Review"
    cita="Lions, Blanco, Dartnell, Monsalve, Ortega y Lemarié (2024) · Applied Measurement in Education"
    enlace="doi.org/10.1080/08957347.2024.2424551"
  />
);

// ¿Qué recomiendan los manuales sobre el orden de las alternativas?
export const manuales = definirVideo("QueRecomiendanLosManuales", "Manuales", [
  { id: "Gancho", nombre: "Gancho", duracion: 200, Componente: Gancho },
  { id: "Guias", nombre: "Guías", duracion: 300, Componente: Guias },
  { id: "Hicimos", nombre: "Qué hicimos", duracion: 390, Componente: Hicimos },
  { id: "Resultado", nombre: "Resultado", duracion: 330, Componente: Resultado },
  { id: "Importa", nombre: "Por qué importa", duracion: 270, Componente: Importa },
  { id: "Cierre", nombre: "Cierre", duracion: 240, Componente: Cierre },
]);
