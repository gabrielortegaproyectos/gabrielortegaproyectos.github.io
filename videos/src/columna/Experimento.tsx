import type React from "react";
import { useCurrentFrame } from "remotion";
import { suave, tramo } from "../comun/animar";
import { Cifra, Encabezado, Escena, Fila, Parte, Rotulo, Tarjeta, Texto } from "../comun/piezas";
import { Disposicion, type TipoDisposicion } from "./Disposicion";

export const DISPOSICIONES: readonly { tipo: TipoDisposicion; nombre: string }[] = [
  { tipo: "vertical", nombre: "Vertical" },
  { tipo: "salto", nombre: "Vertical con salto de página" },
  { tipo: "z", nombre: "En Z" },
  { tipo: "n", nombre: "En N invertida" },
];

const ConRecorrido: React.FC<{ readonly tipo: TipoDisposicion; readonly inicio: number }> = ({ tipo, inicio }) => {
  const frame = useCurrentFrame();
  return <Disposicion tipo={tipo} alto={250} recorrido={tramo(frame, inicio, inicio + 40, 0, 1, suave)} />;
};

// Escena 3: el experimento.
export const Experimento: React.FC = () => (
  <Escena>
    <Parte nombre="Participantes" duracion={170}>
      <Rotulo>Qué hicimos</Rotulo>
      <Fila gap={40}>
        <Cifra numero="57" etiqueta="estudiantes de enseñanza media" inicio={10} />
        <Cifra numero="24" etiqueta="preguntas de ciencias y matemática" inicio={40} />
        <Cifra numero="4" etiqueta="alternativas por pregunta: gráficos o imágenes" inicio={70} />
      </Fila>
    </Parte>
    <Parte nombre="Disposiciones" desde={170} duracion={250} ultima>
      <Rotulo>Cuatro disposiciones</Rotulo>
      <Fila gap={36}>
        {DISPOSICIONES.map(({ tipo, nombre }, i) => (
          <Tarjeta key={tipo} inicio={10 + i * 22} style={{ padding: 36 }}>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <ConRecorrido tipo={tipo} inicio={30 + i * 22} />
            </div>
            <Encabezado tamano={46} style={{ marginTop: 26 }}>
              {nombre}
            </Encabezado>
          </Tarjeta>
        ))}
      </Fila>
      <Texto inicio={140} tamano={50}>
        Medimos aciertos, tiempo de respuesta y dificultad percibida. Después,
        cada estudiante contó su experiencia en una entrevista.
      </Texto>
    </Parte>
  </Escena>
);
