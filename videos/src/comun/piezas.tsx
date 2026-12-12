import type React from "react";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { color, margen, mono, sans, serif } from "../theme";
import { entrada, FIJO, rebote, tramo } from "./animar";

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

/** Fondo de papel con la zona segura. */
export const Escena: React.FC<Hijos> = ({ children, style }) => (
  <AbsoluteFill
    style={{
      backgroundColor: color.papel,
      padding: relleno,
      justifyContent: "center",
      ...style,
    }}
  >
    {children}
  </AbsoluteFill>
);

type ParteProps = Hijos & {
  readonly nombre: string;
  readonly desde?: number;
  readonly duracion: number;
  /** La última parte de una escena no se desvanece: de eso se encarga la transición. */
  readonly ultima?: boolean;
};

/** Un tramo de una escena que entra y sale con un fundido. */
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
  const opacity = ultima
    ? tramo(frame, 0, 18)
    : interpolate(frame, [0, 18, duracion - 14, duracion], [0, 1, 1, 0], FIJO);
  return (
    <AbsoluteFill
      style={{ padding: relleno, justifyContent: "center", opacity, ...style }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const Rotulo: React.FC<Aparece> = ({ children, inicio = 0, style }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        fontFamily: mono,
        fontWeight: 500,
        fontSize: 40,
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        color: color.gris,
        marginBottom: 36,
        opacity: tramo(frame, inicio, inicio + 15),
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
  tamano = 112,
  tinta = color.tinta,
  ancho = 1580,
  style,
}) => {
  const frame = useCurrentFrame();
  return (
    <h2
      style={{
        fontFamily: serif,
        fontWeight: 500,
        fontSize: tamano,
        lineHeight: 1.08,
        letterSpacing: "-0.01em",
        color: tinta,
        margin: 0,
        maxWidth: ancho,
        ...entrada(frame, inicio, 22),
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
  tamano = 60,
  tinta = color.gris,
  ancho = 1580,
  style,
}) => {
  const frame = useCurrentFrame();
  return (
    <p
      style={{
        fontFamily: sans,
        fontSize: tamano,
        lineHeight: 1.25,
        color: tinta,
        margin: "30px 0 0",
        maxWidth: ancho,
        ...entrada(frame, inicio),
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

export const Tarjeta: React.FC<TarjetaProps> = ({
  children,
  inicio = 0,
  estado = "normal",
  style,
}) => {
  const frame = useCurrentFrame();
  const aparicion = entrada(frame, inicio);
  return (
    <div
      style={{
        flex: 1,
        backgroundColor: color.hoja,
        border:
          estado === "resaltada"
            ? `4px solid ${color.acento}`
            : `3px solid ${color.linea}`,
        borderRadius: 32,
        padding: 44,
        ...aparicion,
        opacity:
          (aparicion.opacity as number) * (estado === "apagada" ? 0.45 : 1),
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const Pastilla: React.FC<Aparece & { readonly tamano?: number }> = ({
  children,
  inicio = 0,
  tamano = 64,
  style,
}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        display: "inline-block",
        flexShrink: 0,
        whiteSpace: "nowrap",
        fontFamily: sans,
        fontWeight: 500,
        fontSize: tamano,
        color: color.acento,
        backgroundColor: color.acentoSuave,
        borderRadius: 999,
        padding: `${Math.round(tamano * 0.3)}px ${Math.round(tamano * 0.7)}px`,
        opacity: tramo(frame, inicio, inicio + 14),
        scale: tramo(frame, inicio, inicio + 14, 0.92, 1, rebote),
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

/** Un número grande con su explicación, en una tarjeta. */
export const Cifra: React.FC<CifraProps> = ({ numero, etiqueta, inicio = 0 }) => (
  <Tarjeta inicio={inicio}>
    <div
      style={{
        fontFamily: serif,
        fontWeight: 500,
        fontSize: 150,
        lineHeight: 1,
        color: color.acento,
      }}
    >
      {numero}
    </div>
    <div
      style={{
        fontFamily: sans,
        fontSize: 50,
        lineHeight: 1.22,
        color: color.tinta,
        marginTop: 22,
      }}
    >
      {etiqueta}
    </div>
  </Tarjeta>
);

/** Aviso al pie cuando un gráfico es un esquema y no muestra datos. */
export const Nota: React.FC<Aparece> = ({
  children = "Esquema ilustrativo",
  inicio = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        right: margen.x,
        bottom: 64,
        fontFamily: mono,
        fontWeight: 500,
        fontSize: 32,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        color: color.gris,
        opacity: 0.85 * tramo(frame, inicio, inicio + 15),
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

/** Envuelve cualquier pieza para que aparezca desde abajo. */
export const Aparecer: React.FC<Aparece> = ({ children, inicio = 0, style }) => {
  const frame = useCurrentFrame();
  return <div style={{ ...entrada(frame, inicio), ...style }}>{children}</div>;
};

/** Título dentro de una tarjeta. */
export const Encabezado: React.FC<Hijos & { readonly tamano?: number }> = ({
  children,
  tamano = 64,
  style,
}) => (
  <div
    style={{
      fontFamily: serif,
      fontWeight: 500,
      fontSize: tamano,
      lineHeight: 1.08,
      color: color.tinta,
      ...style,
    }}
  >
    {children}
  </div>
);

/** Texto secundario dentro de una tarjeta. */
export const Detalle: React.FC<Hijos & { readonly tamano?: number }> = ({
  children,
  tamano = 48,
  style,
}) => (
  <div
    style={{
      fontFamily: sans,
      fontSize: tamano,
      lineHeight: 1.25,
      color: color.gris,
      marginTop: 26,
      ...style,
    }}
  >
    {children}
  </div>
);
