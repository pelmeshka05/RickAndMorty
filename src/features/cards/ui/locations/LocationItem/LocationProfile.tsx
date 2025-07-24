import { useParams } from 'react-router';
import {
  useGetCharactersByIdQuery,
  useGetLocationQuery,
} from '../../../api/characterApi';
import { Character } from '../../../api/characterApi.types';
import { skipToken } from '@reduxjs/toolkit/query';
import { ButtonBack } from '../../../../../common/components/ButtonBack/ButtonBack';
import { CharacterItem } from '../../characters/ChatacterItem/CharacterItem';
import { Container, Grid, Typography } from '@mui/material';
import { ButtonWithoutButton } from '../../../../../common/components/ButtonWithoutButton/ButtonWithoutButton';

export const LocationProfile = () => {
  const params = useParams();
  const { data: location } = useGetLocationQuery({ id: Number(params.id) });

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

  const characterIds = location?.residents.map((el) =>
    Number(el.split('/').pop()),
  );

  const { data: characters } = useGetCharactersByIdQuery(
    characterIds ? { ids: characterIds } : skipToken,
  );

  return (
    location && (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <ButtonBack />

        <Typography variant="h4" align="center" gutterBottom>
          {location.name}
        </Typography>

        <Grid container spacing={4} justifyContent="center" sx={{ mb: 3 }}>
          <Grid item>
            <Typography variant="subtitle1">
              <strong>Type:</strong> {location.type}
            </Typography>
          </Grid>
          <Grid item>
            <Typography variant="subtitle1">
              <strong>Dimension:</strong> {location.dimension}
            </Typography>
          </Grid>
        </Grid>

        <Typography variant="h5" align="center" gutterBottom>
          Residents
        </Typography>

        {location.residents.length === 0 ? (
          <Typography align="center">No residents</Typography>
        ) : (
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
        )}
      </Container>
    )
  );
};
