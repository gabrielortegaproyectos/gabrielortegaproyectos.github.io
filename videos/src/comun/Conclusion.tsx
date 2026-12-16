import type React from "react";
import { Escena, Texto, Titular } from "./piezas";

type ConclusionProps = {
  readonly frase: string;
  readonly complemento?: string;
  readonly tamano?: number;
};

// Penúltima escena de cada video: lo que se concluye, sin rótulo que lo anuncie.
export const Conclusion: React.FC<ConclusionProps> = ({
  frase,
  complemento,
  tamano = 96,
}) => (
  <Escena>
    <Titular inicio={6} tamano={tamano}>
      {frase}
    </Titular>
    {complemento ? (
      <Texto inicio={70} tamano={60}>
        {complemento}
      </Texto>
    ) : null}
  </Escena>
);
