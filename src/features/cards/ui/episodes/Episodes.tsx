import Grid from '@mui/material/Grid';
import { useGetEpisodesQuery } from '../../api/characterApi';
import Paper from '@mui/material/Paper';
import { EpisodeItem } from './EpisodeItem/EpisodeItem';
import Box from '@mui/material/Box';
import logoEpisode from '../../../../common/images/logoEpisode.png';
import { useSearchParams } from 'react-router';
import { SearchByName } from '../../../../common/components/SearchByName/SearchByName';
import { useState } from 'react';

export const Episodes = () => {
  const [searchParams, _setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');

  const page = Number(searchParams.get('page')) || 1;

  const { data: episodes } = useGetEpisodesQuery({
    page,
    search,
  });

  return (
    <>
      <Box display="flex" gap={5} flexDirection={'column'} marginTop={'50px'}>
        <div>
          <img src={logoEpisode} alt="logo" />
        </div>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <SearchByName
              value={search}
              setterName={setSearch}
              placeholder={'Filter by name or episode (ex. S01 or S01E02)'}
            />
          </Grid>

          {episodes?.results.map((episode) => (
            <Grid item xs={12} sm={6} md={3} key={episode.id}>
              <Paper sx={{ padding: 1, height: 160 }}>
                <EpisodeItem episode={episode} />
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>
    </>
  );
};
