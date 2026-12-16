import type React from "react";
import { Conclusion } from "../comun/Conclusion";
import { Referencia } from "../comun/Referencia";
import { definirVideo } from "../comun/Video";
import { Contexto } from "./Contexto";
import { Gancho } from "./Gancho";
import { Orden, Sesgo } from "./Hallazgos";
import { Hicimos } from "./Hicimos";

const Importa: React.FC = () => (
  <Conclusion
    frase="El artículo discute por qué no se siguen las reglas y sugiere cómo ordenar mejor las alternativas."
  />
);

const Cierre: React.FC = () => (
  <Referencia
    autores="Lions, Monsalve, Dartnell, Blanco, Ortega y Lemarié (2022)"
    titulo="Does the Response Options Placement Provide Clues to the Correct Answers in Multiple-choice Tests? A Systematic Review"
    fuente="Applied Measurement in Education"
    enlace="doi.org/10.1080/08957347.2022.2067539"
  />
);

// Dónde quedan las respuestas correctas en las pruebas reales.
export const pistas = definirVideo("LaPosicionDaPistas", "Pistas", [
  { id: "Gancho", nombre: "Gancho", duracion: 210, Componente: Gancho },
  { id: "Contexto", nombre: "Contexto", duracion: 310, Componente: Contexto },
  { id: "Hicimos", nombre: "Revisión", duracion: 380, Componente: Hicimos },
  { id: "Sesgo", nombre: "Reparto desigual", duracion: 300, Componente: Sesgo },
  { id: "Orden", nombre: "Orden", duracion: 330, Componente: Orden },
  { id: "Importa", nombre: "Conclusión", duracion: 270, Componente: Importa },
  { id: "Cierre", nombre: "Cierre", duracion: 300, Componente: Cierre },
]);
