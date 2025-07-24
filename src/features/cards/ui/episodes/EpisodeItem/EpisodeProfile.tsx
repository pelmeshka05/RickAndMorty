import {
  useGetCharactersByIdQuery,
  useGetEpisodeQuery,
} from '../../../api/characterApi';
import { Character } from '../../../api/characterApi.types';
import styles from './EpisodeProfile.module.css'; // Импортируем CSS-модуль
import { useParams } from 'react-router-dom';
import { skipToken } from '@reduxjs/toolkit/query';
import { ButtonBack } from '../../../../../common/components/ButtonBack/ButtonBack';
import Grid from '@mui/material/Grid';
import { CharacterItem } from '../../characters/ChatacterItem/CharacterItem';
import { Typography } from '@mui/material';
import { ButtonWithoutButton } from '../../../../../common/components/ButtonWithoutButton/ButtonWithoutButton';

export const EpisodeProfile = () => {
  const params = useParams();
  const { data: episode } = useGetEpisodeQuery({ id: Number(params.id) });

  const isCharacterArray = (data: any): data is Character[] => {
    return (
      Array.isArray(data) &&
      data.every((item) => typeof item === 'object' && 'id' in item)
    );
  };

  const isCharacter = (data: any): data is Character => {
    return (
      typeof data === 'object' &&
      data !== null &&
      'id' in data &&
      'name' in data
    );
  };

  const characterIds = episode?.characters.map((el) =>
    Number(el.split('/').pop()),
  );

  const { data: characters } = useGetCharactersByIdQuery(
    characterIds ? { ids: characterIds } : skipToken,
  );

  return (
    <>
      {episode && (
        <div className={styles.episodePage}>
          <ButtonBack />

          <h1 className={styles.episodeName}>{episode.name}</h1>

          <div className={styles.episodeMeta}>
            <div>
              <strong>Episode</strong>
              <div>{episode.episode}</div>
            </div>
            <div>
              <strong>Date</strong>
              <div>{episode.air_date}</div>
            </div>
          </div>

          <h2 className={styles.castTitle}>Cast</h2>

          <div className={styles.castGrid}>
            {episode.characters.length === 0 && (
              <Typography align="center">No cast</Typography>
            )}
            <Grid container spacing={3}>
              {characterIds?.slice(0, 9).map((el) => {
                let matchedItem: Character | undefined;

                if (isCharacterArray(characters)) {
                  matchedItem = characters.find((ep) => ep.id === el);
                } else if (isCharacter(characters)) {
                  matchedItem = characters.id === el ? characters : undefined;
                }

                return (
                  matchedItem && (
                    <Grid
                      item
                      xs={12}
                      sm={characterIds.length === 1 ? 12 : 6}
                      md={characterIds.length === 1 ? 12 : 4}
                      key={matchedItem.id}
                    >
                      <ButtonWithoutButton url={`/character/${matchedItem.id}`}>
                        <CharacterItem character={matchedItem} />
                      </ButtonWithoutButton>
                    </Grid>
                  )
                );
              })}
            </Grid>
          </div>
        </div>
      )}
    </>
  );
};
