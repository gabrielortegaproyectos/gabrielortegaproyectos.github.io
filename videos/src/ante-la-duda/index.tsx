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
    titulo="Toward Evidence-Based Guidelines on Answer Keys’ Placement in Multiple-Choice Tests: A Simulation Study"
    cita="Ortega, Lions y Dartnell (2025) · Applied Measurement in Education"
    enlace="doi.org/10.1080/08957347.2025.2608017"
  />
);

// «Ante la duda, marca la C»: Ortega, Lions y Dartnell (2025).
export const anteLaDuda = definirVideo("AnteLaDudaMarcaLaC", "AnteLaDuda", [
  { id: "Gancho", nombre: "Gancho", duracion: 180, Componente: Gancho },
  { id: "Reglas", nombre: "Reglas", duracion: 300, Componente: Reglas },
  { id: "Simulacion", nombre: "Simulación", duracion: 330, Componente: Simulacion },
  { id: "Resultado", nombre: "Resultado", duracion: 390, Componente: Resultado },
  { id: "Importa", nombre: "Por qué importa", duracion: 270, Componente: Importa },
  { id: "Cierre", nombre: "Cierre", duracion: 240, Componente: Cierre },
]);
