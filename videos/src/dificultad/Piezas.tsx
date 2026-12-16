import type React from "react";
import { useCurrentFrame } from "remotion";
import { Burbuja } from "../Burbuja";
import { DURACION, entrada, suave, tramo } from "../comun/animar";
import { Flecha } from "../comun/Flecha";
import {
  Aparecer,
  Encabezado,
  Escena,
  Fila,
  Parte,
  Tarjeta,
  Titular,
} from "../comun/piezas";
import { Pregunta } from "../comun/Pregunta";
import { color, fuente } from "../theme";

const LETRAS = ["A", "B", "C", "D"] as const;
/** Largos de las alternativas, los mismos que dibuja `Pregunta`. */
const LARGOS = [0.8, 0.55, 0.95, 0.65] as const;
const CLAVE = 1;
const DISTRACTORES = [0, 2, 3] as const;

const borde = `3px solid ${color.exclusion}`;

const etiqueta: React.CSSProperties = {
  fontFamily: fuente,
  fontWeight: 700,
  fontSize: 46,
  lineHeight: 1.15,
  color: color.tinta,
};

/** Una alternativa suelta: su óvalo y su texto. */
const Alternativa: React.FC<{
  readonly indice: number;
  readonly largo?: number;
  readonly burbuja?: number;
  readonly style?: React.CSSProperties;
}> = ({ indice, largo = 240, burbuja = 44, style }) => {
  const clave = indice === CLAVE;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 20,
        boxSizing: "border-box",
        border: borde,
        backgroundColor: color.papel,
        padding: "12px 20px",
        ...style,
      }}
    >
      <Burbuja letra={LETRAS[indice]} tamano={burbuja} marcada={clave ? 1 : 0} />
      <div
        style={{
          width: largo * LARGOS[indice],
          height: 16,
          backgroundColor: clave ? color.grafito : color.suave,
        }}
      />
    </div>
  );
};

const Enunciado: React.FC = () => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      gap: 10,
      boxSizing: "border-box",
      border: borde,
      padding: "18px 20px",
    }}
  >
    {[1, 0.92, 0.6].map((w) => (
      <div key={w} style={{ width: `${w * 100}%`, height: 14, backgroundColor: color.tinta }} />
    ))}
  </div>
);

// La pregunta deshecha en piezas: una fila por pieza, con su nombre al lado.
const Despiece: React.FC<{ readonly inicio: number }> = ({ inicio }) => {
  const frame = useCurrentFrame();
  const fila = (i: number) => entrada(frame, inicio + i * 3);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "380px 420px",
        columnGap: 36,
        rowGap: 12,
        alignItems: "center",
      }}
    >
      <div style={fila(0)}>
        <Enunciado />
      </div>
      <div style={{ ...etiqueta, ...fila(0) }}>Enunciado</div>
      <Alternativa indice={CLAVE} style={fila(1)} />
      <div style={{ ...etiqueta, ...fila(1) }}>Respuesta correcta</div>
      {DISTRACTORES.map((indice, i) => (
        <Alternativa
          key={indice}
          indice={indice}
          style={{ gridColumn: 1, gridRow: 3 + i, ...fila(2 + i) }}
        />
      ))}
      <div
        style={{
          ...etiqueta,
          gridColumn: 2,
          gridRow: "3 / span 3",
          alignSelf: "stretch",
          display: "flex",
          alignItems: "center",
          borderLeft: borde,
          paddingLeft: 30,
          ...fila(2),
        }}
      >
        Cada distractor por separado
      </div>
    </div>
  );
};

const Separar: React.FC = () => (
  <>
    <Titular tamano={96}>Separamos la pregunta en piezas:</Titular>
    <Fila gap={56} alinear="center" style={{ marginTop: 56 }}>
      <Aparecer inicio={20}>
        <Pregunta ancho={400} marcada={CLAVE} destacada={CLAVE} />
      </Aparecer>
      <Flecha inicio={30} largo={110} />
      <Despiece inicio={40} />
    </Fila>
  </>
);

// Los tres distractores se unen en una tira: cada uno conserva su lugar.
const EnOrden: React.FC<{ readonly inicio: number }> = ({ inicio }) => {
  const frame = useCurrentFrame();
  const separacion = tramo(frame, inicio, inicio + DURACION.lenta, 32, -3, suave);
  return (
    <div style={{ display: "flex", marginTop: 40 }}>
      {DISTRACTORES.map((indice, i) => (
        <Alternativa
          key={indice}
          indice={indice}
          largo={96}
          burbuja={54}
          style={{ marginLeft: i > 0 ? separacion : 0, padding: "14px 16px" }}
        />
      ))}
    </div>
  );
};

// Los tres distractores se suman: el orden no cuenta.
const Sumados: React.FC = () => (
  <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 40 }}>
    {DISTRACTORES.map((indice, i) => (
      <Fila key={indice} gap={14} alinear="center">
        {i > 0 ? (
          <span style={{ fontWeight: 700, fontSize: 56, color: color.tinta }}>+</span>
        ) : null}
        <Alternativa indice={indice} largo={96} burbuja={54} style={{ padding: "14px 16px" }} />
      </Fila>
    ))}
  </div>
);

const Combinar: React.FC = () => (
  <>
    <Titular tamano={100}>Probamos dos formas de combinar los distractores:</Titular>
    <Fila gap={48} style={{ marginTop: 64 }}>
      <Tarjeta inicio={22}>
        <Encabezado tamano={56}>Una conserva su orden</Encabezado>
        <EnOrden inicio={46} />
      </Tarjeta>
      <Tarjeta inicio={28}>
        <Encabezado tamano={56}>La otra lo ignora</Encabezado>
        <Sumados />
      </Tarjeta>
    </Fila>
  </>
);

// Escena 3: cómo se le presenta la pregunta al modelo.
export const Piezas: React.FC = () => (
  <Escena>
    <Parte nombre="Separar" duracion={220}>
      <Separar />
    </Parte>
    <Parte nombre="Combinar" desde={220} duracion={220} ultima>
      <Combinar />
    </Parte>
  </Escena>
);
