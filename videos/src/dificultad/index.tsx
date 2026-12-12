import type React from "react";
import { PorQueImporta } from "../comun/PorQueImporta";
import { Referencia } from "../comun/Referencia";
import { definirVideo } from "../comun/Video";
import { Datos } from "./Datos";
import { Gancho } from "./Gancho";
import { Piezas } from "./Piezas";
import { Piloto } from "./Piloto";
import { Resultado } from "./Resultado";

const Importa: React.FC = () => (
  <PorQueImporta
    tamano={108}
    primera="Lo que más aporta es el contenido de los distractores."
    segunda="Eso abre paso a modelos eficientes, viables para evaluaciones a gran escala."
  />
);

const Cierre: React.FC = () => (
  <Referencia
    titulo="Structure-Aware Modeling of Multiple-Choice Questions Improves Automatic Difficulty Estimation"
    cita="Ortega, Jiménez, Lions y Dartnell (2026) · arXiv, preprint"
    enlace="arxiv.org/abs/2606.08988"
  />
);

// ¿Puede un modelo estimar la dificultad de una pregunta con solo leerla?
export const dificultad = definirVideo("DificultadConSoloLeer", "Dificultad", [
  { id: "Gancho", nombre: "Gancho", duracion: 210, Componente: Gancho },
  { id: "Piloto", nombre: "Piloto", duracion: 285, Componente: Piloto },
  { id: "Piezas", nombre: "Piezas", duracion: 380, Componente: Piezas },
  { id: "Datos", nombre: "Datos", duracion: 200, Componente: Datos },
  { id: "Resultado", nombre: "Resultado", duracion: 450, Componente: Resultado },
  { id: "Importa", nombre: "Por qué importa", duracion: 270, Componente: Importa },
  { id: "Cierre", nombre: "Cierre", duracion: 240, Componente: Cierre },
]);
