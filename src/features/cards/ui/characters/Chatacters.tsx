import Grid from '@mui/material/Grid';
import { TextField, MenuItem, Box } from '@mui/material';
import { useGetCharactersQuery } from '../../api/characterApi';
import { CharacterItem } from './ChatacterItem/CharacterItem';
import Paper from '@mui/material/Paper';
import { ChangeEvent, useState } from 'react';
import { Gender, Species, Status } from '../../../../common/enums/enums';
import { useSearchParams } from 'react-router';
import logo from '../../../../common/images/logo.png';
import { SearchByName } from '../../../../common/components/SearchByName/SearchByName';

export const Characters = () => {
  const [search, setSearch] = useState<string>('');
  const [species, setSpecies] = useState<Species>(Species.All);
  const [gender, setGender] = useState<Gender>(Gender.All);
  const [status, setStatus] = useState<Status>(Status.All);
  const [searchParams, _setSearchParams] = useSearchParams();

  const page = Number(searchParams.get('page')) || 1;

  const { data: characters } = useGetCharactersQuery({
    search,
    species,
    gender,
    status,
    page,
  });

  const handleFilterChange = <T extends string>(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    setter: React.Dispatch<React.SetStateAction<T>>,
  ) => {
    setter(e.target.value as T);
  };

  const normalize = (str: string) =>
    str
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zа-яё0-9]/gi, '')
      .toLowerCase();
  
  const filteredItems = characters?.results.filter((el) =>
    normalize(el.name).includes(normalize(search))
  );

  return (
    <>
      <Box display="flex" gap={5} flexDirection={'column'} marginTop={'50px'}>
        <div>
          <img src={logo} alt="logo" />
        </div>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={3}>
            <SearchByName
              value={search}
              setterName={setSearch}
              placeholder={'Filter by name...'}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              select
              label="Species"
              variant="outlined"
              value={species}
              onChange={(e) => handleFilterChange(e, setSpecies)}
            >
              <MenuItem value={Species.All}>All</MenuItem>
              <MenuItem value={Species.Human}>Human</MenuItem>
              <MenuItem value={Species.Alien}>Alien</MenuItem>
            </TextField>
          </Grid>
          {/*  есть ли смысл мапить MenuItem? or TextField with MenuItem? Grid? Либо вынести их вообще в другую компоненту Filters? */}
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              select
              label="Gender"
              variant="outlined"
              value={gender}
              onChange={(e) => handleFilterChange(e, setGender)}
            >
              <MenuItem value={Gender.All}>All</MenuItem>
              <MenuItem value={Gender.Male}>Male</MenuItem>
              <MenuItem value={Gender.Female}>Female</MenuItem>
              <MenuItem value={Gender.Genderless}>Genderless</MenuItem>
              <MenuItem value={Gender.Unknown}>Unknown</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              select
              label="Status"
              variant="outlined"
              value={status}
              onChange={(e) => handleFilterChange(e, setStatus)}
            >
              <MenuItem value={Status.All}>All</MenuItem>
              <MenuItem value={Status.Alive}>Alive</MenuItem>
              <MenuItem value={Status.Dead}>Dead</MenuItem>
              <MenuItem value={Status.Unknown}>Unknown</MenuItem>
            </TextField>
          </Grid>

          {filteredItems?.map((character) => (
            <Grid item xs={12} sm={6} md={3} key={character.id}>
              <Paper sx={{ padding: 2 }}>
                <CharacterItem character={character} />
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>
    </>
  );
};
