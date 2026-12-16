import type React from "react";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { color, fuente, margen } from "../theme";
import { DURACION, entrada, FIJO, tramo } from "./animar";

type Hijos = {
  readonly children?: React.ReactNode;
  readonly style?: React.CSSProperties;
};
type Aparece = Hijos & { readonly inicio?: number };
type TextoProps = Aparece & {
  readonly tamano?: number;
  readonly tinta?: string;
  readonly ancho?: number;
};

const relleno = `${margen.y}px ${margen.x}px`;

/** Marcas de sincronismo del borde izquierdo y regla superior, como en una hoja de lectura óptica. */
export const Hoja: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <div
      style={{
        position: "absolute",
        left: 60,
        top: 112,
        bottom: 112,
        width: 30,
        background: `repeating-linear-gradient(to bottom, ${color.tinta} 0 10px, transparent 10px 54px)`,
      }}
    />
    <div
      style={{
        position: "absolute",
        left: margen.x,
        right: 120,
        top: 96,
        borderTop: `3px solid ${color.exclusion}`,
      }}
    />
  </AbsoluteFill>
);

/** Fondo blanco con las marcas de la hoja y la zona segura. */
export const Escena: React.FC<Hijos> = ({ children, style }) => (
  <AbsoluteFill style={{ backgroundColor: color.papel }}>
    <Hoja />
    <AbsoluteFill
      style={{
        padding: relleno,
        justifyContent: "center",
        fontFamily: fuente,
        ...style,
      }}
    >
      {children}
    </AbsoluteFill>
  </AbsoluteFill>
);

type ParteProps = Hijos & {
  readonly nombre: string;
  readonly desde?: number;
  readonly duracion: number;
  /** La última parte de una escena no se va: de eso se encarga la transición. */
  readonly ultima?: boolean;
};

/** Un tramo de una escena. Lo de adentro se revela solo; al terminar, el tramo se desvanece. */
export const Parte: React.FC<ParteProps> = ({
  nombre,
  desde = 0,
  duracion,
  ultima = false,
  children,
  style,
}) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence
      name={nombre}
      from={desde}
      durationInFrames={duracion}
      premountFor={fps}
    >
      <Capa duracion={duracion} ultima={ultima} style={style}>
        {children}
      </Capa>
    </Sequence>
  );
};

const Capa: React.FC<
  Hijos & { readonly duracion: number; readonly ultima: boolean }
> = ({ duracion, ultima, children, style }) => {
  const frame = useCurrentFrame();
  const salida = DURACION.estandar;
  const opacity = ultima
    ? 1
    : interpolate(frame, [duracion - salida, duracion], [1, 0], FIJO);
  return (
    <AbsoluteFill
      style={{
        padding: relleno,
        justifyContent: "center",
        fontFamily: fuente,
        opacity,
        ...style,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** Etiqueta breve impresa en tinta de exclusión. Solo para nombrar ejes o grupos, no para anunciar secciones. */
export const Rotulo: React.FC<Aparece> = ({ children, inicio = 0, style }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        fontFamily: fuente,
        fontWeight: 700,
        fontSize: 42,
        color: color.exclusion,
        marginBottom: 32,
        ...entrada(frame, inicio),
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const Titular: React.FC<TextoProps> = ({
  children,
  inicio = 0,
  tamano = 96,
  tinta = color.tinta,
  ancho = 1560,
  style,
}) => {
  const frame = useCurrentFrame();
  return (
    <h2
      style={{
        fontFamily: fuente,
        fontWeight: 800,
        fontSize: tamano,
        lineHeight: 1.1,
        letterSpacing: "-0.01em",
        color: tinta,
        margin: 0,
        maxWidth: ancho,
        textWrap: "pretty",
        ...entrada(frame, inicio, DURACION.lenta),
        ...style,
      }}
    >
      {children}
    </h2>
  );
};

export const Texto: React.FC<TextoProps> = ({
  children,
  inicio = 0,
  tamano = 58,
  tinta = color.tinta,
  ancho = 1560,
  style,
}) => {
  const frame = useCurrentFrame();
  return (
    <p
      style={{
        fontFamily: fuente,
        fontWeight: 400,
        fontSize: tamano,
        lineHeight: 1.3,
        color: tinta,
        margin: "32px 0 0",
        maxWidth: ancho,
        textWrap: "pretty",
        ...entrada(frame, inicio, DURACION.lenta),
        ...style,
      }}
    >
      {children}
    </p>
  );
};

type TarjetaProps = Aparece & {
  readonly estado?: "normal" | "resaltada" | "apagada";
};

/** Bloque bajo una regla de exclusión. Resaltado: fondo rosado claro, como la fila bajo el cursor en el sitio. */
export const Tarjeta: React.FC<TarjetaProps> = ({
  children,
  inicio = 0,
  estado = "normal",
  style,
}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        flex: 1,
        borderTop: `3px solid ${color.exclusion}`,
        backgroundColor:
          estado === "resaltada" ? color.exclusionClara : "transparent",
        padding: "36px 36px 40px",
        opacity: estado === "apagada" ? 0.4 : 1,
        ...entrada(frame, inicio),
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Dato breve destacado: negro sobre rosado claro, sin bordes redondeados. */
export const Pastilla: React.FC<Aparece & { readonly tamano?: number }> = ({
  children,
  inicio = 0,
  tamano = 60,
  style,
}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        display: "inline-block",
        flexShrink: 0,
        whiteSpace: "nowrap",
        fontFamily: fuente,
        fontWeight: 700,
        fontSize: tamano,
        color: color.tinta,
        backgroundColor: color.exclusionClara,
        padding: `${Math.round(tamano * 0.2)}px ${Math.round(tamano * 0.4)}px`,
        ...entrada(frame, inicio),
        ...style,
      }}
    >
      {children}
    </div>
  );
};

type CifraProps = {
  readonly numero: string;
  readonly etiqueta: string;
  readonly inicio?: number;
};

/** Un número grande con su explicación. */
export const Cifra: React.FC<CifraProps> = ({ numero, etiqueta, inicio = 0 }) => (
  <Tarjeta inicio={inicio}>
    <div
      style={{
        fontFamily: fuente,
        fontWeight: 800,
        fontSize: 140,
        lineHeight: 1,
        letterSpacing: "-0.02em",
        color: color.tinta,
      }}
    >
      {numero}
    </div>
    <div
      style={{
        fontFamily: fuente,
        fontSize: 48,
        lineHeight: 1.25,
        color: color.gris,
        marginTop: 20,
      }}
    >
      {etiqueta}
    </div>
  </Tarjeta>
);

/** Aviso al pie cuando un gráfico es un esquema y no muestra datos. */
export const Nota: React.FC<Aparece> = ({
  children = "Esquema ilustrativo, no son datos del estudio.",
  inicio = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        left: margen.x,
        bottom: 60,
        fontFamily: fuente,
        fontSize: 32,
        color: color.gris,
        opacity: tramo(frame, inicio, inicio + DURACION.estandar),
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Fila de elementos. */
export const Fila: React.FC<
  Hijos & { readonly gap?: number; readonly alinear?: React.CSSProperties["alignItems"] }
> = ({ children, gap = 48, alinear = "stretch", style }) => (
  <div style={{ display: "flex", gap, alignItems: alinear, ...style }}>
    {children}
  </div>
);

/** Envuelve cualquier pieza para que se revele de izquierda a derecha. */
export const Aparecer: React.FC<Aparece> = ({ children, inicio = 0, style }) => {
  const frame = useCurrentFrame();
  return <div style={{ ...entrada(frame, inicio), ...style }}>{children}</div>;
};

/** Título dentro de un bloque. */
export const Encabezado: React.FC<Hijos & { readonly tamano?: number }> = ({
  children,
  tamano = 60,
  style,
}) => (
  <div
    style={{
      fontFamily: fuente,
      fontWeight: 700,
      fontSize: tamano,
      lineHeight: 1.12,
      color: color.tinta,
      ...style,
    }}
  >
    {children}
  </div>
);

/** Texto secundario dentro de un bloque. */
export const Detalle: React.FC<Hijos & { readonly tamano?: number }> = ({
  children,
  tamano = 46,
  style,
}) => (
  <div
    style={{
      fontFamily: fuente,
      fontSize: tamano,
      lineHeight: 1.3,
      color: color.gris,
      marginTop: 22,
      ...style,
    }}
  >
    {children}
  </div>
);
