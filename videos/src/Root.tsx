import { Fragment } from "react";
import { Composition, Folder } from "remotion";
import { anteLaDuda } from "./ante-la-duda";
import { columna } from "./columna";
import { dificultad } from "./dificultad";
import { distractores } from "./distractores";
import { manuales } from "./manuales";
import { pistas } from "./pistas";

// Un video por artículo. Cada escena se registra también por separado, para verla sola en el estudio.
const VIDEOS = [anteLaDuda, dificultad, manuales, columna, pistas, distractores];

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {VIDEOS.map((video) => (
        <Fragment key={video.id}>
          <Composition
            id={video.id}
            component={video.Componente}
            durationInFrames={video.duracion}
            fps={30}
            width={1920}
            height={1080}
          />
          <Folder name={`${video.prefijo}-escenas`}>
            {video.escenas.map((escena, i) => (
              <Composition
                key={escena.id}
                id={`${video.prefijo}-${i + 1}-${escena.id}`}
                component={escena.Componente}
                durationInFrames={escena.duracion}
                fps={30}
                width={1920}
                height={1080}
              />
            ))}
          </Folder>
        </Fragment>
      ))}
    </>
  );
};
