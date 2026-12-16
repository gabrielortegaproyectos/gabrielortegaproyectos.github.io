import type React from "react";
import { useCurrentFrame } from "remotion";
import { color, fuente } from "../theme";
import { DURACION, entrada } from "./animar";
import { Escena } from "./piezas";

type ReferenciaProps = {
  /** Autores y año, como se citan. */
  readonly autores: string;
  readonly titulo: string;
  /** Revista o repositorio, y si es de acceso abierto. */
  readonly fuente: string;
  readonly enlace: string;
};

// Escena final de cada video: la referencia del artículo, escrita como una cita.
export const Referencia: React.FC<ReferenciaProps> = ({
  autores,
  titulo,
  fuente: publicacion,
  enlace,
}) => {
  const frame = useCurrentFrame();
  return (
    <Escena>
      <div
        style={{
          fontWeight: 700,
          fontSize: 50,
          lineHeight: 1.3,
          color: color.tinta,
          maxWidth: 1560,
          ...entrada(frame, 0, DURACION.lenta),
        }}
      >
        {autores}
      </div>
      <div
        style={{
          fontWeight: 800,
          fontSize: 72,
          lineHeight: 1.12,
          letterSpacing: "-0.01em",
          color: color.tinta,
          maxWidth: 1560,
          marginTop: 24,
          textWrap: "pretty",
          ...entrada(frame, 8, DURACION.lenta),
        }}
      >
        {titulo}
      </div>
      <div
        style={{
          fontSize: 50,
          lineHeight: 1.3,
          color: color.gris,
          marginTop: 32,
          ...entrada(frame, 16, DURACION.lenta),
        }}
      >
        {publicacion}
      </div>
      <div
        style={{
          fontFamily: fuente,
          fontWeight: 700,
          fontSize: 46,
          color: color.tinta,
          marginTop: 48,
          alignSelf: "flex-start",
          borderBottom: `4px solid ${color.exclusion}`,
          paddingBottom: 4,
          ...entrada(frame, 24, DURACION.lenta),
        }}
      >
        {enlace}
      </div>
    </Escena>
  );
};
