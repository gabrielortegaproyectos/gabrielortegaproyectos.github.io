import type React from "react";
import { Escena, Rotulo, Texto, Titular } from "./piezas";
import { color } from "../theme";

type PorQueImportaProps = {
  readonly primera: string;
  /** Segunda idea, en color de acento. */
  readonly segunda: string;
  readonly nota?: string;
  readonly tamano?: number;
};

// Penúltima escena de cada video.
export const PorQueImporta: React.FC<PorQueImportaProps> = ({
  primera,
  segunda,
  nota,
  tamano = 118,
}) => (
  <Escena>
    <Rotulo style={{ marginBottom: 40 }}>¿Por qué importa?</Rotulo>
    <Titular inicio={8} tamano={tamano}>
      {primera}
    </Titular>
    <Titular
      inicio={80}
      tamano={tamano}
      tinta={color.acento}
      style={{ marginTop: 24 }}
    >
      {segunda}
    </Titular>
    {nota ? (
      <Texto inicio={150} tamano={56}>
        {nota}
      </Texto>
    ) : null}
  </Escena>
);
