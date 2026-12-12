import type React from "react";
import { PorQueImporta } from "../comun/PorQueImporta";
import { Referencia } from "../comun/Referencia";
import { definirVideo } from "../comun/Video";
import { Experimento } from "./Experimento";
import { Gancho } from "./Gancho";
import { Regla } from "./Regla";
import { Resultados } from "./Resultados";

const Importa: React.FC = () => (
  <PorQueImporta
    tamano={112}
    primera="Con alternativas grandes, como gráficos o imágenes,"
    segunda="la vertical no ofrece ventajas claras frente a la cuadrícula."
  />
);

const Cierre: React.FC = () => (
  <Referencia
    titulo="The arrangement of response options in multiple-choice test items: verticality is not always better"
    cita="Soto, Lions, Ortega, Arjona, Blanco y Dartnell (2024) · Frontiers in Education · Acceso abierto"
    enlace="doi.org/10.3389/feduc.2024.1442047"
  />
);

// ¿Alternativas en columna o en cuadrícula?
export const columna = definirVideo("ColumnaOCuadricula", "Columna", [
  { id: "Gancho", nombre: "Gancho", duracion: 210, Componente: Gancho },
  { id: "Regla", nombre: "Regla", duracion: 300, Componente: Regla },
  { id: "Experimento", nombre: "Experimento", duracion: 420, Componente: Experimento },
  { id: "Resultados", nombre: "Resultados", duracion: 480, Componente: Resultados },
  { id: "Importa", nombre: "Por qué importa", duracion: 270, Componente: Importa },
  { id: "Cierre", nombre: "Cierre", duracion: 240, Componente: Cierre },
]);
