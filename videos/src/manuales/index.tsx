import type React from "react";
import { Conclusion } from "../comun/Conclusion";
import { Referencia } from "../comun/Referencia";
import { definirVideo } from "../comun/Video";
import { Gancho } from "./Gancho";
import { Guias } from "./Guias";
import { Hicimos } from "./Hicimos";
import { Resultado } from "./Resultado";

const Importa: React.FC = () => (
  <Conclusion
    frase="Quienes construyen pruebas pueden usar esas recomendaciones para revisar cómo ubican las alternativas."
  />
);

const Cierre: React.FC = () => (
  <Referencia
    autores="Lions, Blanco, Dartnell, Monsalve, Ortega y Lemarié (2024)"
    titulo="Item-Writing Guidelines on Response Option Placement: A Systematic Review"
    fuente="Applied Measurement in Education"
    enlace="doi.org/10.1080/08957347.2024.2424551"
  />
);

// Lo que recomiendan los manuales sobre el orden de las alternativas.
export const manuales = definirVideo("QueRecomiendanLosManuales", "Manuales", [
  { id: "Gancho", nombre: "Gancho", duracion: 210, Componente: Gancho },
  { id: "Guias", nombre: "Guías", duracion: 330, Componente: Guias },
  { id: "Hicimos", nombre: "Revisión", duracion: 480, Componente: Hicimos },
  { id: "Resultado", nombre: "Resultado", duracion: 370, Componente: Resultado },
  { id: "Importa", nombre: "Conclusión", duracion: 270, Componente: Importa },
  { id: "Cierre", nombre: "Cierre", duracion: 300, Componente: Cierre },
]);
