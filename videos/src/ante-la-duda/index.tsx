import type React from "react";
import { Referencia } from "../comun/Referencia";
import { definirVideo } from "../comun/Video";
import { Gancho } from "./Gancho";
import { Importa } from "./Importa";
import { Reglas } from "./Reglas";
import { Resultado } from "./Resultado";
import { Simulacion } from "./Simulacion";

const Cierre: React.FC = () => (
  <Referencia
    autores="Ortega, Lions y Dartnell (2025)"
    titulo="Toward Evidence-Based Guidelines on Answer Keys’ Placement in Multiple-Choice Tests: A Simulation Study"
    fuente="Applied Measurement in Education"
    enlace="doi.org/10.1080/08957347.2025.2608017"
  />
);

// «Ante la duda, marca la C»: Ortega, Lions y Dartnell (2025).
// Cada escena dura al menos 45 + 9 × palabras cuadros desde que su texto termina de aparecer.
export const anteLaDuda = definirVideo("AnteLaDudaMarcaLaC", "AnteLaDuda", [
  { id: "Gancho", nombre: "Gancho", duracion: 250, Componente: Gancho },
  { id: "Reglas", nombre: "Reglas", duracion: 540, Componente: Reglas },
  { id: "Simulacion", nombre: "Simulación", duracion: 580, Componente: Simulacion },
  { id: "Resultado", nombre: "Resultado", duracion: 360, Componente: Resultado },
  { id: "Importa", nombre: "Conclusión", duracion: 320, Componente: Importa },
  { id: "Cierre", nombre: "Cierre", duracion: 300, Componente: Cierre },
]);
