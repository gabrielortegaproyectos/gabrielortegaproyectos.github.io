import type React from "react";
import { Conclusion } from "../comun/Conclusion";
import { Referencia } from "../comun/Referencia";
import { definirVideo } from "../comun/Video";
import { Experimento } from "./Experimento";
import { Gancho } from "./Gancho";
import { Regla } from "./Regla";
import { Resultados } from "./Resultados";

const Importa: React.FC = () => (
  <Conclusion
    frase="Con alternativas grandes, como gráficos o imágenes, ponerlas en columna no mostró ventajas claras frente a la cuadrícula."
  />
);

const Cierre: React.FC = () => (
  <Referencia
    autores="Soto, Lions, Ortega, Arjona, Blanco y Dartnell (2024)"
    titulo="The arrangement of response options in multiple-choice test items: verticality is not always better"
    fuente="Frontiers in Education, acceso abierto"
    enlace="doi.org/10.3389/feduc.2024.1442047"
  />
);

// Alternativas en columna o en cuadrícula, con gráficos e imágenes.
export const columna = definirVideo("ColumnaOCuadricula", "Columna", [
  { id: "Gancho", nombre: "Gancho", duracion: 185, Componente: Gancho },
  { id: "Regla", nombre: "Regla", duracion: 310, Componente: Regla },
  { id: "Experimento", nombre: "Experimento", duracion: 740, Componente: Experimento },
  { id: "Resultados", nombre: "Resultados", duracion: 635, Componente: Resultados },
  { id: "Importa", nombre: "Conclusión", duracion: 270, Componente: Importa },
  { id: "Cierre", nombre: "Cierre", duracion: 300, Componente: Cierre },
]);
