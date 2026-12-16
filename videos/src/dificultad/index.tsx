import type React from "react";
import { Conclusion } from "../comun/Conclusion";
import { Referencia } from "../comun/Referencia";
import { definirVideo } from "../comun/Video";
import { Datos } from "./Datos";
import { Gancho } from "./Gancho";
import { Piezas } from "./Piezas";
import { Piloto } from "./Piloto";
import { Resultado } from "./Resultado";

const Importa: React.FC = () => (
  <Conclusion
    frase="La mejora viene sobre todo del contenido de los distractores."
    complemento="Eso apoya el uso de modelos más livianos en evaluaciones a gran escala."
  />
);

const Cierre: React.FC = () => (
  <Referencia
    autores="Ortega, Jiménez, Lions y Dartnell (2026)"
    titulo="Structure-Aware Modeling of Multiple-Choice Questions Improves Automatic Difficulty Estimation"
    fuente="Preprint en arXiv"
    enlace="arxiv.org/abs/2606.08988"
  />
);

// Un modelo estima mejor la dificultad si lee cada distractor por separado.
export const dificultad = definirVideo("DificultadConSoloLeer", "Dificultad", [
  { id: "Gancho", nombre: "Gancho", duracion: 195, Componente: Gancho },
  { id: "Piloto", nombre: "Piloto", duracion: 520, Componente: Piloto },
  { id: "Piezas", nombre: "Piezas", duracion: 440, Componente: Piezas },
  { id: "Datos", nombre: "Datos", duracion: 240, Componente: Datos },
  { id: "Resultado", nombre: "Resultado", duracion: 990, Componente: Resultado },
  { id: "Importa", nombre: "Conclusión", duracion: 340, Componente: Importa },
  { id: "Cierre", nombre: "Cierre", duracion: 300, Componente: Cierre },
]);
