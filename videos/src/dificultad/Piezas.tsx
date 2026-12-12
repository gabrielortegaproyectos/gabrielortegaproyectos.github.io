import type React from "react";
import { useCurrentFrame } from "remotion";
import { entrada, suave, tramo } from "../comun/animar";
import { Flecha } from "../comun/Flecha";
import {
  Aparecer,
  Detalle,
  Encabezado,
  Escena,
  Fila,
  Parte,
  Rotulo,
  Tarjeta,
  Titular,
} from "../comun/piezas";
import { Pregunta } from "../comun/Pregunta";
import { color, mono, sans } from "../theme";

type Tipo = "enunciado" | "clave" | "distractor";

const PIEZAS: readonly { texto: string; tipo: Tipo }[] = [
  { texto: "Enunciado", tipo: "enunciado" },
  { texto: "Respuesta correcta", tipo: "clave" },
  { texto: "Distractor 1", tipo: "distractor" },
  { texto: "Distractor 2", tipo: "distractor" },
  { texto: "Distractor 3", tipo: "distractor" },
];

const ESTILO: Record<Tipo, React.CSSProperties> = {
  enunciado: { backgroundColor: color.hoja, border: `3px solid ${color.tinta}`, color: color.tinta },
  clave: { backgroundColor: color.acento, border: `3px solid ${color.acento}`, color: color.hoja },
  distractor: { backgroundColor: color.hoja, border: `3px solid ${color.suave}`, color: color.tinta },
};

const Pieza: React.FC<{ readonly texto: string; readonly tipo: Tipo; readonly inicio: number }> = ({
  texto,
  tipo,
  inicio,
}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        width: 560,
        boxSizing: "border-box",
        padding: "12px 30px",
        borderRadius: 18,
        fontFamily: sans,
        fontWeight: 500,
        fontSize: 46,
        ...ESTILO[tipo],
        ...entrada(frame, inicio, 14),
      }}
    >
      {texto}
    </div>
  );
};

const Separar: React.FC = () => (
  <>
    <Rotulo>Qué hicimos</Rotulo>
    <Titular tamano={104}>Separamos la pregunta en piezas</Titular>
    <Fila gap={70} alinear="center" style={{ marginTop: 50 }}>
      <Aparecer inicio={14}>
        <Pregunta ancho={520} marcada={1} />
      </Aparecer>
      <Flecha inicio={30} />
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {PIEZAS.map((pieza, i) => (
          <Pieza key={pieza.texto} texto={pieza.texto} tipo={pieza.tipo} inicio={40 + i * 12} />
        ))}
      </div>
    </Fila>
  </>
);

const Ficha: React.FC<{ readonly texto: string; readonly style?: React.CSSProperties }> = ({
  texto,
  style,
}) => (
  <div
    style={{
      width: 140,
      height: 84,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: color.hoja,
      border: `3px solid ${color.suave}`,
      fontFamily: mono,
      fontWeight: 500,
      fontSize: 42,
      color: color.tinta,
      boxSizing: "border-box",
      ...style,
    }}
  >
    {texto}
  </div>
);

// Los tres distractores se juntan en una sola fila, en orden.
const EnFila: React.FC<{ readonly inicio: number }> = ({ inicio }) => {
  const frame = useCurrentFrame();
  const separacion = tramo(frame, inicio, inicio + 30, 36, 0, suave);
  return (
    <div style={{ display: "flex", gap: separacion, marginTop: 40, ...entrada(frame, inicio - 20) }}>
      {["D1", "D2", "D3"].map((texto, i) => (
        <Ficha
          key={texto}
          texto={texto}
          style={{
            borderRadius:
              separacion < 2 ? (i === 0 ? "18px 0 0 18px" : i === 2 ? "0 18px 18px 0" : 0) : 18,
            borderLeftWidth: separacion < 2 && i > 0 ? 0 : 3,
          }}
        />
      ))}
    </div>
  );
};

// Los tres distractores se suman: el orden no importa.
const Sumados: React.FC<{ readonly inicio: number }> = ({ inicio }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 40 }}>
      {["D1", "D2", "D3"].map((texto, i) => (
        <div key={texto} style={{ display: "flex", alignItems: "center", gap: 20, ...entrada(frame, inicio + i * 10) }}>
          {i > 0 ? (
            <span style={{ fontFamily: mono, fontWeight: 500, fontSize: 56, color: color.acento }}>+</span>
          ) : null}
          <Ficha texto={texto} style={{ borderRadius: 18 }} />
        </div>
      ))}
    </div>
  );
};

const Combinar: React.FC = () => (
  <>
    <Titular tamano={96}>
      Cada distractor se lee por separado. Luego se combinan de dos maneras:
    </Titular>
    <Fila gap={60} style={{ marginTop: 56 }}>
      <Tarjeta inicio={40}>
        <Encabezado>Conservando su orden</Encabezado>
        <EnFila inicio={70} />
        <Detalle>Se unen en fila; cada uno lleva su posición.</Detalle>
      </Tarjeta>
      <Tarjeta inicio={90}>
        <Encabezado>Sin considerar el orden</Encabezado>
        <Sumados inicio={110} />
        <Detalle>Se suman: cambiar el orden no cambia el resultado.</Detalle>
      </Tarjeta>
    </Fila>
  </>
);

// Escena 3: cómo se le presenta la pregunta al modelo.
export const Piezas: React.FC = () => (
  <Escena>
    <Parte nombre="Separar" duracion={180}>
      <Separar />
    </Parte>
    <Parte nombre="Combinar" desde={180} duracion={200} ultima>
      <Combinar />
    </Parte>
  </Escena>
);
