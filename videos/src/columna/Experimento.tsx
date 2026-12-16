import type React from "react";
import { useCurrentFrame } from "remotion";
import { DURACION, entrada, suave, tramo } from "../comun/animar";
import { Encabezado, Escena, Fila, Parte, Tarjeta, Texto, Titular } from "../comun/piezas";
import { color } from "../theme";
import { AlternativaGrafico } from "./AlternativaGrafico";
import { Disposicion, type TipoDisposicion } from "./Disposicion";
import { LETRAS } from "./graficos";

export const DISPOSICIONES: readonly { tipo: TipoDisposicion; nombre: string }[] = [
  { tipo: "vertical", nombre: "Vertical" },
  { tipo: "salto", nombre: "Vertical con salto de página" },
  { tipo: "z", nombre: "En Z" },
  { tipo: "n", nombre: "En N invertida" },
];

/** Cifra destacada dentro de una frase: fondo rosado claro. */
const Dato: React.FC<{ readonly children: React.ReactNode }> = ({ children }) => (
  <span style={{ backgroundColor: color.exclusionClara, padding: "0 0.12em" }}>{children}</span>
);

const Graficos: React.FC<{ readonly inicio: number }> = ({ inicio }) => {
  const frame = useCurrentFrame();
  return (
    <Fila gap={32} style={{ marginTop: 64 }}>
      {LETRAS.map((letra, i) => (
        <AlternativaGrafico
          key={letra}
          indice={i}
          style={{ width: 340, height: 200, ...entrada(frame, inicio + i * 3) }}
        />
      ))}
    </Fila>
  );
};

// Cada recorrido de lectura se dibuja cuando terminó el anterior.
const Recorrido: React.FC<{ readonly tipo: TipoDisposicion; readonly inicio: number }> = ({
  tipo,
  inicio,
}) => {
  const frame = useCurrentFrame();
  return (
    <Disposicion
      tipo={tipo}
      alto={220}
      recorrido={tramo(frame, inicio, inicio + DURACION.lenta, 0, 1, suave)}
    />
  );
};

// Escena 3: el experimento.
export const Experimento: React.FC = () => (
  <Escena>
    <Parte nombre="Gráficos" duracion={160}>
      <Titular tamano={96}>
        Probamos qué pasa cuando las alternativas son gráficos o imágenes.
      </Titular>
      <Graficos inicio={22} />
    </Parte>
    <Parte nombre="Disposiciones" desde={160} duracion={360}>
      <Titular tamano={70}>
        <Dato>57</Dato> estudiantes de enseñanza media respondieron <Dato>24</Dato>{" "}
        preguntas de ciencias y matemática, cada una en una de cuatro disposiciones:
      </Titular>
      <Fila gap={24} style={{ marginTop: 48 }}>
        {DISPOSICIONES.map(({ tipo, nombre }, i) => (
          <Tarjeta key={tipo} inicio={22 + i * 3} style={{ padding: "28px 20px 30px" }}>
            <Recorrido tipo={tipo} inicio={46 + i * DURACION.lenta} />
            <Encabezado tamano={42} style={{ marginTop: 22 }}>
              {nombre}
            </Encabezado>
          </Tarjeta>
        ))}
      </Fila>
    </Parte>
    <Parte nombre="Mediciones" desde={520} duracion={220} ultima>
      <Titular tamano={100}>
        Medimos aciertos, tiempo de respuesta y dificultad percibida,
      </Titular>
      <Texto inicio={24} tamano={72}>
        y después entrevistamos a cada estudiante.
      </Texto>
    </Parte>
  </Escena>
);
