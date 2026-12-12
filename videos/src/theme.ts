import { loadFont as loadSerif } from "@remotion/google-fonts/Newsreader";
import { loadFont as loadSans } from "@remotion/google-fonts/IBMPlexSans";
import { loadFont as loadMono } from "@remotion/google-fonts/IBMPlexMono";

// Misma identidad que el sitio: papel cálido, tinta azul oscura y un acento naranja.
export const color = {
  papel: "#f5f2ea",
  hoja: "#fffdf8",
  tinta: "#1e2433",
  gris: "#5f6472",
  linea: "#d9d2c1",
  suave: "#cdc3ac",
  acento: "#c2410c",
  acentoSuave: "#f6e3d6",
} as const;

export const serif = loadSerif("normal", {
  weights: ["400", "500"],
  subsets: ["latin"],
}).fontFamily;

export const sans = loadSans("normal", {
  weights: ["400", "500"],
  subsets: ["latin"],
}).fontFamily;

export const mono = loadMono("normal", {
  weights: ["500"],
  subsets: ["latin"],
}).fontFamily;

// Zona segura para 1920×1080.
export const margen = { x: 150, y: 130 } as const;
