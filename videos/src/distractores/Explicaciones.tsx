import type React from "react";
import { FilaBurbujas } from "../comun/FilaBurbujas";
import { Escena, Parte, Titular } from "../comun/piezas";

// Escena 2: la explicación más citada y la que revisa el artículo.
export const Explicaciones: React.FC = () => (
  <Escena>
    <Parte nombre="Explicación más citada" duracion={160}>
      <Titular tamano={92}>
        La explicación más citada es que quienes construyen las pruebas ponen ahí la respuesta correcta.
      </Titular>
      <FilaBurbujas tamano={120} gap={34} inicio={30} marcada={2} inicioMarca={60} style={{ marginTop: 64 }} />
    </Parte>
    <Parte nombre="Otra posibilidad" desde={160} duracion={170} ultima>
      <Titular tamano={92}>
        Revisamos otra posibilidad: que al medio estén las alternativas incorrectas que más gente elige.
      </Titular>
    </Parte>
  </Escena>
);
