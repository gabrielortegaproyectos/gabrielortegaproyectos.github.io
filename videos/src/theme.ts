import { loadFont } from "@remotion/google-fonts/AtkinsonHyperlegibleNext";

// Dirección «hoja de respuestas», la misma del sitio.
// Rosado de exclusión para lo impreso (reglas, contornos, ejes), grafito para lo que marca una persona,
// negro para el texto y gris claro para los datos que no se destacan.
export const color = {
  papel: "#ffffff",
  hoja: "#ffffff",
  tinta: "#000000",
  gris: "#5d5d64",
  exclusion: "#e0566c",
  exclusionClara: "#fbe5e9",
  grafito: "#3a3a3f",
  /** Bordes y reglas: tinta de exclusión. */
  linea: "#e0566c",
  /** Datos o texto de relleno que no se destacan. */
  suave: "#d4d4d9",
  /** Lo destacado se marca con grafito, como en la hoja. */
  acento: "#3a3a3f",
  acentoSuave: "#fbe5e9",
} as const;

const atkinson = loadFont("normal", {
  weights: ["400", "700", "800"],
  subsets: ["latin", "latin-ext"],
}).fontFamily;

// Una sola familia en todo el video.
export const fuente = atkinson;
export const serif = atkinson;
export const sans = atkinson;
export const mono = atkinson;

// Zona segura para 1920×1080. El margen izquierdo deja espacio a las marcas de sincronismo.
export const margen = { x: 170, y: 140 } as const;
