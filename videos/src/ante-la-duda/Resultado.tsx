import type React from "react";
import { Detalle, Encabezado, Escena, Fila, Tarjeta } from "../comun/piezas";

const Veredicto: React.FC<{
  readonly nombre: string;
  readonly texto: string;
  readonly inicio: number;
  readonly resaltada?: boolean;
}> = ({ nombre, texto, inicio, resaltada = false }) => (
  <Tarjeta inicio={inicio} estado={resaltada ? "resaltada" : "normal"}>
    <Encabezado tamano={80}>{nombre}</Encabezado>
    <Detalle tamano={58} style={{ marginTop: 28 }}>
      {texto}
    </Detalle>
  </Tarjeta>
);

// Escena 4: qué regla se asoció a problemas y cuál no.
export const Resultado: React.FC = () => (
  <Escena>
    <Fila gap={60}>
      <Veredicto
        nombre="Balancear"
        texto="se asoció a posibles problemas de validez o de equidad en los resultados."
        inicio={6}
      />
      <Veredicto
        nombre="Aleatorizar"
        texto="fue la única regla sin esos problemas."
        inicio={90}
        resaltada
      />
    </Fila>
  </Escena>
);
