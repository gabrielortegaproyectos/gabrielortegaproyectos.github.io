import type React from "react";
import { useCurrentFrame } from "remotion";
import { Burbuja } from "../Burbuja";
import { entrada, suave, tramo } from "../comun/animar";
import { Escena, Fila, Nota, Rotulo, Texto, Titular } from "../comun/piezas";
import { color, mono, serif } from "../theme";

const ALTURAS = [0.55, 1, 0.42, 0.78] as const;

// Distribución desigual de las respuestas correctas; no corresponde a datos.
const Histograma: React.FC<{ readonly inicio: number }> = ({ inicio }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ flexShrink: 0 }}>
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          gap: 40,
          height: 380,
          borderBottom: `5px solid ${color.tinta}`,
          paddingInline: 20,
        }}
      >
        {ALTURAS.map((altura, i) => (
          <div
            key={i}
            style={{
              width: 100,
              height: 360 * altura,
              borderRadius: "12px 12px 0 0",
              backgroundColor: color.suave,
              transformOrigin: "50% 100%",
              scale: `1 ${tramo(frame, inicio + i * 6, inicio + 30 + i * 6, 0, 1, suave)}`,
            }}
          />
        ))}
      </div>
      <div style={{ display: "flex", gap: 40, paddingInline: 20, marginTop: 14 }}>
        {["A", "B", "C", "D"].map((letra) => (
          <div
            key={letra}
            style={{ width: 100, textAlign: "center", fontFamily: mono, fontWeight: 500, fontSize: 48, color: color.tinta }}
          >
            {letra}
          </div>
        ))}
      </div>
    </div>
  );
};

// Escena 4: el primer hallazgo.
export const Sesgo: React.FC = () => (
  <Escena>
    <Rotulo>Hallazgo 1</Rotulo>
    <Fila gap={110} alinear="center">
      <div style={{ flex: 1 }}>
        <Titular tamano={96}>
          Las respuestas correctas suelen quedar repartidas de forma sesgada.
        </Titular>
        <Texto inicio={120} tamano={66} tinta={color.acento}>
          Eso puede dar pistas para acertar.
        </Texto>
      </div>
      <Histograma inicio={30} />
    </Fila>
    <Nota inicio={40} />
  </Escena>
);

const VALORES = [12, 3, 45, 7] as const;
const ORDENADOS = [...VALORES].sort((a, b) => a - b);
const PASO = 300;

// Cuatro alternativas numéricas que pasan a orden creciente.
const Numeros: React.FC<{ readonly inicio: number }> = ({ inicio }) => {
  const frame = useCurrentFrame();
  const t = tramo(frame, inicio, inicio + 40, 0, 1, suave);
  const rotulo: React.CSSProperties = {
    position: "absolute",
    left: 0,
    top: 0,
    fontFamily: mono,
    fontWeight: 500,
    fontSize: 40,
    letterSpacing: "0.14em",
    textTransform: "uppercase",
  };
  return (
    <div style={{ marginTop: 56 }}>
      <div style={{ position: "relative", height: 56 }}>
        <div style={{ ...rotulo, color: color.gris, opacity: tramo(frame, inicio - 20, inicio, 1, 0) }}>Como aparecen</div>
        <div style={{ ...rotulo, color: color.acento, opacity: tramo(frame, inicio + 30, inicio + 50) }}>En orden numérico</div>
      </div>
      <div style={{ display: "flex", gap: PASO - 120, marginTop: 20 }}>
        {["A", "B", "C", "D"].map((letra, i) => (
          <Burbuja key={letra} letra={letra} tamano={120} style={entrada(frame, i * 5, 14)} />
        ))}
      </div>
      <div style={{ position: "relative", height: 140, marginTop: 24 }}>
        {VALORES.map((valor, i) => {
          const x = (i + (ORDENADOS.indexOf(valor) - i) * t) * PASO;
          return (
            <div
              key={valor}
              style={{
                position: "absolute",
                left: x - 50,
                top: 0,
                width: 220,
                height: 130,
                boxSizing: "border-box",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: color.hoja,
                border: `3px solid ${color.linea}`,
                borderRadius: 22,
                fontFamily: serif,
                fontWeight: 500,
                fontSize: 80,
                color: color.tinta,
                ...entrada(frame, 10 + i * 5, 14),
              }}
            >
              {valor}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Escena 5: el segundo hallazgo.
export const Orden: React.FC = () => (
  <Escena>
    <Rotulo>Hallazgo 2</Rotulo>
    <Titular tamano={104}>Las alternativas no siempre siguen un orden lógico,</Titular>
    <Texto inicio={30} tamano={60}>
      aunque se presten para ello, como cuando son números.
    </Texto>
    <Numeros inicio={130} />
  </Escena>
);
