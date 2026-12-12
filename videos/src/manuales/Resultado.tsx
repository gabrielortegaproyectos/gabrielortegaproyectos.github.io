import type React from "react";
import { MiniHoja } from "../comun/MiniHoja";
import { Encabezado, Escena, Fila, Parte, Rotulo, Tarjeta, Titular } from "../comun/piezas";
import { Pregunta } from "../comun/Pregunta";

// Escena 4: qué entrega el artículo.
export const Resultado: React.FC = () => (
  <Escena>
    <Parte nombre="Recomendaciones" duracion={140}>
      <Rotulo>Resultado</Rotulo>
      <Titular tamano={124}>
        Un conjunto de recomendaciones consistentes y fáciles de seguir
      </Titular>
    </Parte>
    <Parte nombre="Dónde aplican" desde={140} duracion={190} ultima>
      <Titular tamano={96}>Sobre dónde y cómo ubicar las alternativas:</Titular>
      <Fila gap={60} style={{ marginTop: 50 }}>
        <Tarjeta inicio={30}>
          <Encabezado>Dentro de cada pregunta</Encabezado>
          <div style={{ display: "flex", justifyContent: "center", marginTop: 36 }}>
            <Pregunta ancho={400} />
          </div>
        </Tarjeta>
        <Tarjeta inicio={80}>
          <Encabezado>A lo largo de la prueba</Encabezado>
          <div style={{ display: "flex", justifyContent: "center", marginTop: 36 }}>
            <MiniHoja filas={7} semilla="manuales" inicio={100} />
          </div>
        </Tarjeta>
      </Fila>
    </Parte>
  </Escena>
);
