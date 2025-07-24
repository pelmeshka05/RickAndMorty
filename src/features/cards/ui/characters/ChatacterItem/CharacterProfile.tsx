import { useParams } from 'react-router-dom';
import {
  useGetCharacterQuery,
  useGetEpisodesByIdQuery,
} from '../../../api/characterApi';
import s from './CharacterProfile.module.css';
import { skipToken } from '@reduxjs/toolkit/query';
import { ButtonLink } from '../../../../../common/components/ButtonLink/ButtonLink';
import { ButtonBack } from '../../../../../common/components/ButtonBack/ButtonBack';
import Box from '@mui/material/Box';

export const CharacterProfile = () => {
  const params = useParams();
  const { data: character } = useGetCharacterQuery({ id: Number(params.id) });

  const episodeIds = character?.episode.map((url) =>
    Number(url.split('/').pop()),
  );

  const { data: episodes } = useGetEpisodesByIdQuery(
    episodeIds ? { ids: episodeIds } : skipToken,
  );
  
  

  const locationId = Number(character?.location.url.split('/').pop());
  const originId = Number(character?.origin.url.split('/').pop());

  return (
    <>
      {character && (
        <Box display="flex" gap={5} flexDirection={'column'} marginTop={'50px'}>
         
          <ButtonBack/>
          
          

          <div className={s.profileHeader}>
            <img
              className={s.profileImage}
              src={character.image}
              alt={character.name}
            />
            <h1 className={s.profileName}>{character.name}</h1>
          </div>

          <div className={s.profileGrid}>
            <div className={s.infoSection}>
              <h2>Informations</h2>
              <ul style={{ display: 'flex', flexDirection: 'column' }}>
                <li style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <div>
                    <strong>Gender: </strong> {character.gender}
                  </div>
                </li>
                <li
                  style={{ display: 'flex', justifyContent: 'space-between' }}
                >
                  <div>
                    <strong>Status:</strong> {character.status}
                  </div>
                </li>
                <li
                  style={{ display: 'flex', justifyContent: 'space-between' }}
                >
                  <div>
                    <strong>Specie:</strong> {character.species}
                  </div>
                </li>
                <li
                  style={{ display: 'flex', justifyContent: 'space-between' }}
                >
                  <div>
                    <strong>Origin:</strong> {character.origin.name}
                  </div>
                  <ButtonLink url={`/location/${originId}`} />
                </li>
                <li style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <div><strong>Type:</strong> {character.type || 'Unknown'}</div>
                </li>
                <li
                  style={{ display: 'flex', justifyContent: 'space-between' }}
                >
                  <div>
                    <strong>Location:</strong> {character.location.name}
                  </div>
                  <ButtonLink url={`/location/${locationId}`} />
                </li>
              </ul>
            </div>

            <div className={s.episodesSection}>
              <h2>Episodes</h2>
              <ul>
                {episodeIds?.slice(0, 10).map((ep, index) => {
                  let matchedItem = null;

                  if (Array.isArray(episodes)) {
                    matchedItem = episodes.find((el) => el.id === ep);
                  } else {
                    matchedItem = episodes;
                  }

                  return (
                    <li key={index} className={s.episodeItem}>
                      {matchedItem && (
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            padding: '0px 20px',
                            alignItems: 'center',
                          }}
                        >
                          <div style={{ textAlign: 'left' }}>
                            <div className={s.episodeCode}>
                              {matchedItem.episode}
                            </div>
                            <div className={s.episodeName}>
                              {matchedItem.name}
                            </div>
                            <div className={s.episodeDate}>
                              {matchedItem.air_date}
                            </div>
                          </div>
                          <div>
                            <ButtonLink url={`/episode/${matchedItem.id}`} />
                          </div>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </Box>
      )}
    </>
  );
};
