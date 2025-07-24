import { SearchByName } from '../../../../common/components/SearchByName/SearchByName';
import { LocationItem } from './LocationItem/LocationItem';
import logoLocation from '../../../../common/images/logoLocatios.png';
import { useSearchParams } from 'react-router-dom';
import { useGetLocationsQuery } from '../../api/characterApi';
import { Dimension, LocationType } from '../../../../common/enums/enums';
import { Grid, Box, Pagination } from '@mui/material';
import { Filters } from '../../../../common/components/Filters/Filters';
import { ButtonWithoutButton } from '../../../../common/components/ButtonWithoutButton/ButtonWithoutButton';
import { ResetFiltersButton } from '../../../../common/components/ResetFiltersButton/ResetFiltersButton';
import { PaginationButton } from '../../../../common/components/PaginationButton/PaginationButton';

export const Locations = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const dimension =
    (searchParams.get('dimension') as Dimension) || Dimension.All;
  const type = (searchParams.get('type') as LocationType) || LocationType.All;
  const page = Number(searchParams.get('page')) || 1;
  const currentPage = Number(searchParams.get('page') || '1');
  const search = (searchParams.get('search') as string) || '';

  const { data: locations } = useGetLocationsQuery({
    page,
    name: search,
    dimension,
    type,
  });

  const normalize = (str: string) =>
    str
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zа-яё0-9]/gi, '')
      .toLowerCase();

  const filteredLocations = locations?.results.filter((location) =>
    normalize(location.name).includes(normalize(search)),
  );

  return (
    <div style={{ position: 'relative' }}>
      <PaginationButton
        direction={'PREV'}
        hasPrevPage={Boolean(locations?.info.prev)}
      />

      <PaginationButton
        direction={'NEXT'}
        hasNextPage={Boolean(locations?.info.next)}
      />
      <Box display="flex" gap={5} flexDirection={'column'} marginTop={'50px'} paddingLeft="80px"
        paddingRight="80px">
        <div>
          <img src={logoLocation} alt="logo" />
        </div>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={6}>
            <SearchByName placeholder={'Filter by name'} />
          </Grid>
          <Filters
            label="Type"
            value={type}
            paramKey="type"
            setSearchParams={setSearchParams}
            options={Object.entries(LocationType).map(([key, value]) => ({
              label: key,
              value: value,
            }))}
          />

          <Filters
            label="Dimension"
            value={dimension}
            paramKey="dimension"
            setSearchParams={setSearchParams}
            options={Object.entries(Dimension).map(([key, value]) => ({
              label: key,
              value: value,
            }))}
          />
          <ResetFiltersButton />
        </Grid>
        <Grid container spacing={2}>
          {filteredLocations?.map((location) => (
            <Grid item xs={12} sm={6} md={3} key={location.id}>
              <ButtonWithoutButton url={`/location/${location.id}`}>
                <LocationItem location={location} />
              </ButtonWithoutButton>
            </Grid>
          ))}
        </Grid>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <Pagination
            count={locations?.info.pages}
            page={currentPage}
            onChange={(_event, value) => {
              searchParams.set('page', value.toString());
              setSearchParams(searchParams);
            }}
            size="large"
          />
        </div>
      </Box>
    </div>
  );
};
