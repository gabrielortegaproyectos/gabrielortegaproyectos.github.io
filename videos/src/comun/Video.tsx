import type React from "react";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { useVideoConfig } from "remotion";

export const FUNDIDO = 15;

export type EscenaDeVideo = {
  readonly id: string;
  readonly nombre: string;
  readonly duracion: number;
  readonly Componente: React.FC;
};

export type DefinicionVideo = {
  readonly id: string;
  readonly prefijo: string;
  readonly escenas: readonly EscenaDeVideo[];
  readonly duracion: number;
  readonly Componente: React.FC;
};

const Video: React.FC<{ readonly escenas: readonly EscenaDeVideo[] }> = ({
  escenas,
}) => {
  const { fps } = useVideoConfig();
  return (
    <TransitionSeries>
      {escenas.flatMap((escena, i) => [
        ...(i > 0
          ? [
              <TransitionSeries.Transition
                key={`fundido-${escena.id}`}
                presentation={fade()}
                timing={linearTiming({ durationInFrames: FUNDIDO })}
              />,
            ]
          : []),
        <TransitionSeries.Sequence
          key={escena.id}
          name={`${i + 1}. ${escena.nombre}`}
          durationInFrames={escena.duracion}
          premountFor={fps}
        >
          <escena.Componente />
        </TransitionSeries.Sequence>,
      ])}
    </TransitionSeries>
  );
};

/** Une las escenas con fundidos y calcula la duración total. */
export const definirVideo = (
  id: string,
  prefijo: string,
  escenas: readonly EscenaDeVideo[],
): DefinicionVideo => {
  const Componente: React.FC = () => <Video escenas={escenas} />;
  Componente.displayName = id;
  return {
    id,
    prefijo,
    escenas,
    duracion:
      escenas.reduce((total, e) => total + e.duracion, 0) -
      FUNDIDO * (escenas.length - 1),
    Componente,
  };
};
