import type React from "react";
import { FilaBurbujas } from "../comun/FilaBurbujas";
import { Escena, Fila, Rotulo, Texto, Titular } from "../comun/piezas";
import { color } from "../theme";

// Escena 1: el sesgo al medio.
export const Gancho: React.FC = () => (
  <Escena>
    <Rotulo>Sesgo al medio</Rotulo>
    <Titular tamano={112}>
      Se ha observado que las respuestas tienden a caer en las alternativas del medio.
    </Titular>
    <Fila gap={70} alinear="center" style={{ marginTop: 70 }}>
      <FilaBurbujas tamano={130} gap={36} inicio={20} suaves={[1, 2, 3]} inicioSuave={70} />
      <Texto inicio={130} tamano={88} tinta={color.acento} style={{ margin: 0 }}>
        ¿Por qué?
      </Texto>
    </Fila>
  </Escena>
);
