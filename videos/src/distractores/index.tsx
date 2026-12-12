import type React from "react";
import { PorQueImporta } from "../comun/PorQueImporta";
import { Referencia } from "../comun/Referencia";
import { definirVideo } from "../comun/Video";
import { Datos } from "./Datos";
import { Explicaciones } from "./Explicaciones";
import { Gancho } from "./Gancho";
import { Resultado } from "./Resultado";

const Importa: React.FC = () => (
  <PorQueImporta
    tamano={108}
    primera="La ubicación de los distractores es otra posible explicación del sesgo al medio."
    segunda="Importa a quienes construyen, rinden e investigan pruebas."
  />
);

const Cierre: React.FC = () => (
  <Referencia
    titulo="The Position of Distractors in Multiple-Choice Test Items: The Strongest Precede the Weakest"
    cita="Lions, Monsalve, Dartnell, Godoy, Córdova, Jiménez, Blanco, Ortega y Lemarié (2021) · Frontiers in Education · Acceso abierto"
    enlace="doi.org/10.3389/feduc.2021.731763"
  />
);

// El distractor más tentador suele estar al medio.
export const distractores = definirVideo("DistractorMasTentador", "Distractores", [
  { id: "Gancho", nombre: "Gancho", duracion: 210, Componente: Gancho },
  { id: "Explicaciones", nombre: "Explicaciones", duracion: 330, Componente: Explicaciones },
  { id: "Datos", nombre: "Datos", duracion: 360, Componente: Datos },
  { id: "Resultado", nombre: "Resultado", duracion: 420, Componente: Resultado },
  { id: "Importa", nombre: "Por qué importa", duracion: 270, Componente: Importa },
  { id: "Cierre", nombre: "Cierre", duracion: 240, Componente: Cierre },
]);
