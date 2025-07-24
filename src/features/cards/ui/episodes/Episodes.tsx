import Grid from '@mui/material/Grid';
import { useGetEpisodesQuery } from '../../api/characterApi';
import { EpisodeItem } from './EpisodeItem/EpisodeItem';
import Box from '@mui/material/Box';
import logoEpisode from '../../../../common/images/logoEpisode.png';
import { useSearchParams } from 'react-router';
import { SearchByName } from '../../../../common/components/SearchByName/SearchByName';
import { ButtonWithoutButton } from '../../../../common/components/ButtonWithoutButton/ButtonWithoutButton';
import { Pagination } from '@mui/material';

export const Episodes = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const page = Number(searchParams.get('page')) || 1;
  const search = (searchParams.get('search') as string) || '';
  const currentPage = Number(searchParams.get('page') || '1');

  const { data: episodes } = useGetEpisodesQuery({ page, search });

  const normalize = (str: string) =>
    str
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zа-яё0-9]/gi, '')
      .toLowerCase();

  const filteredItems = episodes?.results.filter((el) =>
    normalize(el.name).includes(normalize(search)),
  );

  return (
    <>
      <Box display="flex" gap={5} flexDirection={'column'} marginTop={'50px'}>
        <div>
          <img src={logoEpisode} alt="logo" />
        </div>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <SearchByName
              placeholder={'Filter by name or episode (ex. Rick or S01E02)'}
            />
          </Grid>

          {filteredItems?.map((episode) => (
            <Grid item xs={12} sm={6} md={3} key={episode.id}>
              <ButtonWithoutButton url={`/episode/${episode.id}`}>
                <EpisodeItem episode={episode} />
              </ButtonWithoutButton>
            </Grid>
          ))}
        </Grid>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <Pagination
            count={episodes?.info.pages}
            page={currentPage}
            onChange={(_event, value) => {
              searchParams.set('page', value.toString());
              setSearchParams(searchParams);
            }}
            size="large"
          />
        </div>
      </Box>
    </>
  );
};
