import type React from "react";
import { Conclusion } from "../comun/Conclusion";
import { Referencia } from "../comun/Referencia";
import { definirVideo } from "../comun/Video";
import { Datos } from "./Datos";
import { Explicaciones } from "./Explicaciones";
import { Gancho } from "./Gancho";
import { Resultado } from "./Resultado";

const Importa: React.FC = () => (
  <Conclusion
    frase="Así, la ubicación de las alternativas incorrectas también podría explicar el sesgo al medio."
  />
);

const Cierre: React.FC = () => (
  <Referencia
    autores="Lions, Monsalve, Dartnell, Godoy, Córdova, Jiménez, Blanco, Ortega y Lemarié (2021)"
    titulo="The Position of Distractors in Multiple-Choice Test Items: The Strongest Precede the Weakest"
    fuente="Frontiers in Education, acceso abierto"
    enlace="doi.org/10.3389/feduc.2021.731763"
  />
);

// La alternativa incorrecta más elegida suele estar al medio.
export const distractores = definirVideo("DistractorMasTentador", "Distractores", [
  { id: "Gancho", nombre: "Gancho", duracion: 210, Componente: Gancho },
  { id: "Explicaciones", nombre: "Explicaciones", duracion: 330, Componente: Explicaciones },
  { id: "Datos", nombre: "Datos", duracion: 360, Componente: Datos },
  { id: "Resultado", nombre: "Resultado", duracion: 420, Componente: Resultado },
  { id: "Importa", nombre: "Conclusión", duracion: 270, Componente: Importa },
  { id: "Cierre", nombre: "Cierre", duracion: 300, Componente: Cierre },
]);
