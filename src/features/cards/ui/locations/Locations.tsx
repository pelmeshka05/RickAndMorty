import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { SearchByName } from '../../../../common/components/SearchByName/SearchByName';
import Paper from '@mui/material/Paper';
import { LocationItem } from './LocationItem/LocationItem';
import logoLocation from '../../../../common/images/logoLocatios.png';
import { ChangeEvent, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useGetLocationsQuery } from '../../api/characterApi';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import { Dimension, LocationType } from '../../../../common/enums/enums';

export const Locations = () => {
  const [search, setSearch] = useState('');
  const [type, setType] = useState<LocationType | ''>('');
  const [dimension, setDimension] = useState<Dimension | ''>('');
  const [searchParams, _setSearchParams] = useSearchParams();

  const page = Number(searchParams.get('page')) || 1;

  const { data: locations } = useGetLocationsQuery({
    page,
    name: search,
    dimension,
    type,
  });

  const normalize = (str: string) =>
    str
      .toLowerCase()
      .replace(/[^\w]/gi, '')
      .trim();

  const filteredLocations = locations?.results.filter((location) =>
    normalize(location.name).includes(normalize(search)),
  );

  const handleFilterChange = <T extends string>(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    setter: React.Dispatch<React.SetStateAction<T>>,
  ) => {
    setter(e.target.value as T);
  };

  return (
    <>
      <Box display="flex" gap={5} flexDirection={'column'} marginTop={'50px'}>
        <div>
          <img src={logoLocation} alt="logo" />
        </div>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <SearchByName
              value={search}
              setterName={setSearch}
              placeholder={'Filter by name'}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              select
              label="Type"
              variant="outlined"
              SelectProps={{
                MenuProps: {
                  PaperProps: {
                    sx: {
                      maxHeight: 200,
                    },
                  },
                },
              }}
              value={type}
              onChange={(e) => handleFilterChange(e, setType)}
            >
              <MenuItem value={''}>All</MenuItem>
              {Object.values(LocationType).map((el) => (
                <MenuItem value={el}>{el}</MenuItem>
              ))}
            </TextField>
          </Grid>
          {/*  есть ли смысл мапить MenuItem? or TextField with MenuItem? Grid? Либо вынести их вообще в другую компоненту Filters? */}
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              select
              label="Dimension"
              SelectProps={{
                MenuProps: {
                  PaperProps: {
                    sx: {
                      maxHeight: 200,
                    },
                  },
                },
              }}
              variant="outlined"
              value={dimension}
              onChange={(e) => handleFilterChange(e, setDimension)}
            >
              <MenuItem value={''}>All</MenuItem>
              {Object.values(Dimension).map((el) => (
                <MenuItem value={el}>{el}</MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>
        <Grid container spacing={2}>
          {filteredLocations?.map((location) => (
            <Grid item xs={12} sm={6} md={3} key={location.id}>
              <Paper sx={{ padding: 1, height: 160 }}>
                <LocationItem location={location} />
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>
    </>
  );
};
