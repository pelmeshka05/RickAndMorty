import Grid from '@mui/material/Grid';
import { Box, Pagination } from '@mui/material';
import { useGetCharactersQuery } from '../../api/characterApi';
import { CharacterItem } from './ChatacterItem/CharacterItem';
import { Gender, Species, Status } from '../../../../common/enums/enums';
import { useSearchParams } from 'react-router';
import logo from '../../../../common/images/logo.png';
import { SearchByName } from '../../../../common/components/SearchByName/SearchByName';
import { Filters } from '../../../../common/components/Filters/Filters';
import { ButtonWithoutButton } from '../../../../common/components/ButtonWithoutButton/ButtonWithoutButton';
import { PaginationButton } from '../../../../common/components/PaginationButton/PaginationButton';
import { ResetFiltersButton } from '../../../../common/components/ResetFiltersButton/ResetFiltersButton';

export const Characters = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const search = (searchParams.get('search') as string) || '';
  const species = (searchParams.get('species') as Species) || Species.All;
  const gender = (searchParams.get('gender') as Gender) || Gender.All;
  const status = (searchParams.get('status') as Status) || Status.All;
  const page = searchParams.get('page') || '1';
  const currentPage = Number(searchParams.get('page') || '1');

  const paramsString = searchParams.toString();

  const { data: characters } = useGetCharactersQuery({
    search,
    species,
    gender,
    status,
    page,
  });

  const normalize = (str: string) =>
    str
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zа-яё0-9]/gi, '')
      .toLowerCase();

  const filteredItems = characters?.results.filter((el) =>
    normalize(el.name).includes(normalize(search)),
  );

  return (
    <div style={{ position: 'relative' }}>
      <PaginationButton
        direction={'PREV'}
        hasPrevPage={Boolean(characters?.info.prev)}
      />

      <PaginationButton
        direction={'NEXT'}
        hasNextPage={Boolean(characters?.info.next)}
      />

      <Box
        display="flex"
        gap={5}
        flexDirection={'column'}
        marginTop={'50px'}
        paddingLeft="80px"
        paddingRight="80px"
      >
        <div>
          <img src={logo} alt="logo" />
        </div>

        <Grid
          container
          spacing={2}
          alignItems="center"
          direction="row"
          justifyContent="space-between"
        >
          <Grid item xs={12} sm={6} md={3}>
            <SearchByName placeholder="Filter by name..." />
          </Grid>

          <Filters
            label="Species"
            value={species}
            paramKey="species"
            setSearchParams={setSearchParams}
            options={Object.entries(Species).map(([key, value]) => ({
              label: key,
              value: value,
            }))}
          />

          <Filters
            label="Gender"
            value={gender}
            paramKey="gender"
            setSearchParams={setSearchParams}
            options={Object.entries(Gender).map(([key, value]) => ({
              label: key,
              value: value,
            }))}
          />

          <Filters
            label="Status"
            value={status}
            paramKey="status"
            setSearchParams={setSearchParams}
            options={Object.entries(Status).map(([key, value]) => ({
              label: key,
              value: value,
            }))}
          />

          <ResetFiltersButton />
        </Grid>
        <Grid container spacing={2} marginTop={2}>
          {filteredItems?.map((character) => (
            <Grid item xs={12} sm={6} md={3} key={character.id}>
              <ButtonWithoutButton
                url={`/character/${character.id}${paramsString ? `?${paramsString}` : ''}`}
              >
                <CharacterItem character={character} />
              </ButtonWithoutButton>
            </Grid>
          ))}
        </Grid>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <Pagination
            count={characters?.info.pages}
            page={currentPage}
            // onChange={(_event, value) => {
            //   const newParams = new URLSearchParams(searchParams);
            //   newParams.set('page', value.toString());
            //   setSearchParams(newParams); // безопасно: создаём новый объект
            // }}
            onChange={(_event, value) => {
              setSearchParams((prev) => {
                const newParams = new URLSearchParams(prev.toString());
                newParams.set('page', value.toString());
                return newParams;
              });
            }}
            size="large"
          />
        </div>
      </Box>
    </div>
  );
};
